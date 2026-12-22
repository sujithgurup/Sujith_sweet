// Menu API + SQLite database for Radha Sweets & Bakery.
//   npm run server   -> http://localhost:3001
// Public:  GET /api/menu
// Admin:   POST /api/login, PUT/DELETE /api/items/:id, PUT/DELETE /api/overrides/:id,
//          POST /api/import   (all need "Authorization: Bearer <token>")
// If ./dist exists (after `npm run build`) the same server also serves the site.
import express from "express";
import { DatabaseSync } from "node:sqlite";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const dataDir = path.join(root, "data");
fs.mkdirSync(dataDir, { recursive: true });

const PORT = Number(process.env.PORT) || 3001;
const PASSWORD = process.env.ADMIN_PASSWORD || "admin123";
if (!process.env.ADMIN_PASSWORD) {
  console.warn("[server] ADMIN_PASSWORD not set — using the default 'admin123'. Set it before going live.");
}

// Signing secret: env var, else generated once and kept in data/secret.
const secretFile = path.join(dataDir, "secret");
const SECRET =
  process.env.ADMIN_SECRET ||
  (fs.existsSync(secretFile)
    ? fs.readFileSync(secretFile, "utf8")
    : (() => {
        const s = crypto.randomBytes(32).toString("hex");
        fs.writeFileSync(secretFile, s);
        return s;
      })());

// ---- database ----------------------------------------------------------------
const db = new DatabaseSync(path.join(dataDir, "menu.db"));
db.exec(`
  CREATE TABLE IF NOT EXISTS items     (id TEXT PRIMARY KEY, json TEXT NOT NULL);
  CREATE TABLE IF NOT EXISTS overrides (id TEXT PRIMARY KEY, json TEXT NOT NULL);
  CREATE TABLE IF NOT EXISTS audit (
    id      INTEGER PRIMARY KEY AUTOINCREMENT,
    ts      INTEGER NOT NULL,
    action  TEXT NOT NULL,
    label   TEXT,
    summary TEXT,
    ip      TEXT
  );
`);

// ---- audit log -----------------------------------------------------------------
const insertAudit = db.prepare("INSERT INTO audit (ts, action, label, summary, ip) VALUES (?, ?, ?, ?, ?)");
const MAX_AUDIT_ROWS = 10000;

function audit(req, action, label = null, summary = null) {
  try {
    insertAudit.run(Date.now(), action, label && String(label).slice(0, 120), summary && String(summary).slice(0, 500), req.ip ?? null);
    db.prepare("DELETE FROM audit WHERE id <= (SELECT MAX(id) FROM audit) - ?").run(MAX_AUDIT_ROWS);
  } catch (e) {
    console.error("audit write failed", e); // never block the real action
  }
}

const rupees = (n) => (n === undefined || n === null ? "original price" : `₹${n}`);
const cleanLabel = (v, fallback) => (typeof v === "string" && v.trim() ? v.trim().slice(0, 100) : fallback);

const q = {
  items: () => db.prepare("SELECT id, json FROM items").all().map((r) => ({ ...JSON.parse(r.json), id: r.id })),
  overrides: () => {
    const out = {};
    for (const r of db.prepare("SELECT id, json FROM overrides").all()) out[r.id] = JSON.parse(r.json);
    return out;
  },
  putItem: db.prepare("INSERT INTO items (id, json) VALUES (?, ?) ON CONFLICT(id) DO UPDATE SET json = excluded.json"),
  delItem: db.prepare("DELETE FROM items WHERE id = ?"),
  putOv: db.prepare("INSERT INTO overrides (id, json) VALUES (?, ?) ON CONFLICT(id) DO UPDATE SET json = excluded.json"),
  delOv: db.prepare("DELETE FROM overrides WHERE id = ?"),
};

function inTransaction(fn) {
  db.exec("BEGIN");
  try {
    fn();
    db.exec("COMMIT");
  } catch (e) {
    db.exec("ROLLBACK");
    throw e;
  }
}

// ---- validation --------------------------------------------------------------
const UNITS = ["kg", "piece", "glass"];
const isStr = (v, max) => typeof v === "string" && v.length <= max;

function cleanItem(raw, id) {
  if (!raw || typeof raw !== "object") return null;
  const name = typeof raw.name === "string" ? raw.name.trim() : "";
  const price = Number(raw.price);
  if (!name || name.length > 100) return null;
  if (!(price > 0) || !Number.isFinite(price)) return null;
  if (!UNITS.includes(raw.unit)) return null;
  if (!isStr(raw.categoryId, 60) || !raw.categoryId) return null;
  if (!isStr(raw.description ?? "", 600)) return null;
  const item = {
    id,
    categoryId: raw.categoryId,
    name,
    description: raw.description ?? "",
    unit: raw.unit,
    price,
  };
  if (raw.image !== undefined && raw.image !== null && raw.image !== "") {
    if (typeof raw.image !== "string" || !raw.image.startsWith("data:image/") || raw.image.length > 2_000_000) return null;
    item.image = raw.image;
  }
  return item;
}

function cleanOverride(raw) {
  if (!raw || typeof raw !== "object") return null;
  const o = {};
  if (raw.price !== undefined) {
    const p = Number(raw.price);
    if (!(p > 0) || !Number.isFinite(p)) return null;
    o.price = p;
  }
  if (raw.soldOut !== undefined) o.soldOut = !!raw.soldOut;
  if (raw.hidden !== undefined) o.hidden = !!raw.hidden;
  return o;
}

const validId = (id) => typeof id === "string" && /^[\w-]{1,80}$/.test(id);

// ---- auth --------------------------------------------------------------------
const sign = (payload) => crypto.createHmac("sha256", SECRET).update(payload).digest("hex");

function makeToken() {
  const exp = String(Date.now() + 12 * 60 * 60 * 1000);
  return `${exp}.${sign(exp)}`;
}

function validToken(token) {
  if (typeof token !== "string") return false;
  const [exp, sig] = token.split(".");
  if (!exp || !sig || Number(exp) < Date.now()) return false;
  const expected = sign(exp);
  return sig.length === expected.length && crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected));
}

function requireAdmin(req, res, next) {
  const token = (req.headers.authorization || "").replace(/^Bearer /, "");
  if (!validToken(token)) return res.status(401).json({ error: "Not signed in" });
  next();
}

// Basic brute-force guard: 8 failed logins per IP per 15 minutes.
const fails = new Map();
function tooManyFails(ip) {
  const f = fails.get(ip);
  return f && f.until > Date.now() && f.count >= 8;
}
function noteFail(ip) {
  const f = fails.get(ip);
  if (!f || f.until < Date.now()) fails.set(ip, { count: 1, until: Date.now() + 15 * 60 * 1000 });
  else f.count++;
}

// ---- app ---------------------------------------------------------------------
const app = express();
app.use(express.json({ limit: "20mb" }));

app.get("/api/menu", (_req, res) => {
  res.set("Cache-Control", "no-store");
  res.json({ items: q.items(), overrides: q.overrides() });
});

app.post("/api/login", (req, res) => {
  const ip = req.ip;
  if (tooManyFails(ip)) return res.status(429).json({ error: "Too many attempts. Try again later." });
  const given = Buffer.from(String(req.body?.password ?? ""));
  const want = Buffer.from(PASSWORD);
  const ok = given.length === want.length && crypto.timingSafeEqual(given, want);
  if (!ok) {
    noteFail(ip);
    audit(req, "login_failed", null, "Incorrect password");
    return res.status(401).json({ error: "Incorrect password" });
  }
  fails.delete(ip);
  audit(req, "login", null, "Signed in to admin");
  res.json({ token: makeToken() });
});

app.put("/api/items/:id", requireAdmin, (req, res) => {
  if (!validId(req.params.id)) return res.status(400).json({ error: "Bad id" });
  const item = cleanItem(req.body, req.params.id);
  if (!item) return res.status(400).json({ error: "Invalid item" });
  const prevRow = db.prepare("SELECT json FROM items WHERE id = ?").get(item.id);
  q.putItem.run(item.id, JSON.stringify(item));
  if (!prevRow) {
    audit(req, "item_add", item.name, `Added to ${item.categoryId} at ₹${item.price}/${item.unit}`);
  } else {
    const prev = JSON.parse(prevRow.json);
    const changes = [];
    if (prev.name !== item.name) changes.push(`name "${prev.name}" → "${item.name}"`);
    if (prev.price !== item.price) changes.push(`price ₹${prev.price} → ₹${item.price}`);
    if (prev.unit !== item.unit) changes.push(`unit ${prev.unit} → ${item.unit}`);
    if (prev.categoryId !== item.categoryId) changes.push(`category ${prev.categoryId} → ${item.categoryId}`);
    if (prev.description !== item.description) changes.push("description changed");
    if (prev.image !== item.image) changes.push(item.image ? "photo changed" : "photo removed");
    if (changes.length) audit(req, "item_edit", item.name, changes.join("; "));
  }
  res.json(item);
});

app.delete("/api/items/:id", requireAdmin, (req, res) => {
  const prevRow = db.prepare("SELECT json FROM items WHERE id = ?").get(req.params.id);
  if (prevRow) audit(req, "item_delete", JSON.parse(prevRow.json).name, "Deleted from the menu");
  inTransaction(() => {
    q.delItem.run(req.params.id);
    q.delOv.run(req.params.id);
  });
  res.json({ ok: true });
});

app.put("/api/overrides/:id", requireAdmin, (req, res) => {
  if (!validId(req.params.id)) return res.status(400).json({ error: "Bad id" });
  const o = cleanOverride(req.body);
  if (!o) return res.status(400).json({ error: "Invalid override" });
  const prevRow = db.prepare("SELECT json FROM overrides WHERE id = ?").get(req.params.id);
  const prev = prevRow ? JSON.parse(prevRow.json) : {};
  q.putOv.run(req.params.id, JSON.stringify(o));
  const label = cleanLabel(req.query.label, req.params.id);
  const base = Number(req.query.base);
  if (o.price !== prev.price) {
    const from = prev.price ?? (Number.isFinite(base) && req.query.base ? base : undefined);
    audit(req, "price_change", label, `Price ${rupees(from)} → ${rupees(o.price)}`);
  }
  if (!!o.soldOut !== !!prev.soldOut) audit(req, o.soldOut ? "sold_out" : "back_in_stock", label, o.soldOut ? "Marked sold out" : "Marked back in stock");
  if (!!o.hidden !== !!prev.hidden) audit(req, o.hidden ? "hidden" : "shown", label, o.hidden ? "Hidden from the site" : "Shown on the site");
  res.json(o);
});

app.delete("/api/overrides/:id", requireAdmin, (req, res) => {
  const had = db.prepare("SELECT 1 FROM overrides WHERE id = ?").get(req.params.id);
  q.delOv.run(req.params.id);
  if (had) audit(req, "override_reset", cleanLabel(req.query.label, req.params.id), "Reset price / sold-out / hidden to original");
  res.json({ ok: true });
});

// Replace the whole menu from a backup file.
app.post("/api/import", requireAdmin, (req, res) => {
  const { items, overrides } = req.body ?? {};
  if (!Array.isArray(items) || !overrides || typeof overrides !== "object") {
    return res.status(400).json({ error: "Not a valid backup" });
  }
  const cleanItems = items.map((i) => (validId(i?.id) ? cleanItem(i, i.id) : null));
  const cleanOvs = Object.entries(overrides).map(([id, o]) => [id, validId(id) ? cleanOverride(o) : null]);
  if (cleanItems.includes(null) || cleanOvs.some(([, o]) => o === null)) {
    return res.status(400).json({ error: "Backup contains invalid entries" });
  }
  inTransaction(() => {
    db.exec("DELETE FROM items; DELETE FROM overrides;");
    cleanItems.forEach((i) => q.putItem.run(i.id, JSON.stringify(i)));
    cleanOvs.forEach(([id, o]) => q.putOv.run(id, JSON.stringify(o)));
  });
  audit(req, "import", null, `Restored a backup: ${cleanItems.length} added item(s), ${cleanOvs.length} change(s)`);
  res.json({ ok: true });
});

// Audit log, newest first. ?limit=1..500 (default 200), ?action=<name>, ?before=<id> to page.
app.get("/api/audit", requireAdmin, (req, res) => {
  const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 200, 1), 500);
  const where = [];
  const args = [];
  if (typeof req.query.action === "string" && req.query.action) {
    where.push("action = ?");
    args.push(req.query.action);
  }
  const before = parseInt(req.query.before, 10);
  if (before > 0) {
    where.push("id < ?");
    args.push(before);
  }
  const rows = db
    .prepare(`SELECT id, ts, action, label, summary, ip FROM audit ${where.length ? "WHERE " + where.join(" AND ") : ""} ORDER BY id DESC LIMIT ?`)
    .all(...args, limit);
  res.json({ rows });
});

app.use("/api", (_req, res) => res.status(404).json({ error: "Not found" }));

// Serve the built site when present (single-server deployment).
const dist = path.join(root, "dist");
if (fs.existsSync(path.join(dist, "index.html"))) {
  app.use(express.static(dist));
  app.get("*", (_req, res) => res.sendFile(path.join(dist, "index.html")));
}

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.status === 413 ? "Upload too large" : "Server error" });
});

app.listen(PORT, () => console.log(`[server] http://localhost:${PORT}  (db: data/menu.db)`));
