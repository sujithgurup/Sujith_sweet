import { useEffect, useState } from "react";
import {
  collection, deleteDoc, doc, onSnapshot, setDoc, writeBatch, getDocs,
} from "firebase/firestore";
import { db, isFirebaseConfigured } from "../firebase";
import { orderMenu, type OrderCategory, type OrderItem } from "./orderMenu";

// Admin data. Backends, in order of preference:
//   1. Firebase Firestore, if VITE_FIREBASE_* keys are set.
//   2. The project's own server + SQLite database (server/index.mjs, /api/*).
//      If the server can't be reached, reads fall back to public/menu-data.json
//      so a static copy of the site still shows the last published menu.
export interface CustomMenuItem extends OrderItem {
  categoryId: string;
}

// Per-item changes the admin can make to ANY item (built-in or added).
export interface ItemOverride {
  price?: number;
  soldOut?: boolean;
  hidden?: boolean;
}
export type Overrides = Record<string, ItemOverride>;

export interface BackupData {
  items: CustomMenuItem[];
  overrides: Overrides;
}

// Firestore rejects `undefined` field values.
const clean = <T,>(v: T): T => JSON.parse(JSON.stringify(v));

// ---- own-server backend: shared store + polling --------------------------------

const EVENT = "radha-menu-changed";
const AUTH_EVENT = "radha-auth-changed";
const TOKEN_KEY = "radha-admin-token";
const POLL_MS = 15000;

let state: BackupData = { items: [], overrides: {} };
let loadedFromServer = false;

const validBackup = (d: unknown): d is BackupData =>
  !!d && Array.isArray((d as BackupData).items) &&
  typeof (d as BackupData).overrides === "object" && !!(d as BackupData).overrides;

async function refresh(): Promise<void> {
  try {
    const r = await fetch("/api/menu", { cache: "no-store" });
    const d: unknown = r.ok && (r.headers.get("content-type") ?? "").includes("json") ? await r.json() : null;
    if (!validBackup(d)) throw new Error("no api");
    state = d;
    loadedFromServer = true;
  } catch {
    if (loadedFromServer) return; // transient failure: keep what we have
    try {
      const r = await fetch(`${import.meta.env.BASE_URL}menu-data.json?v=${Date.now()}`, { cache: "no-store" });
      const d: unknown = r.ok ? await r.json() : null;
      if (validBackup(d)) state = d;
    } catch {
      /* nothing published yet */
    }
  }
  window.dispatchEvent(new Event(EVENT));
}

if (!isFirebaseConfigured) {
  refresh();
  window.setInterval(refresh, POLL_MS);
  window.addEventListener("focus", refresh);
}

export const getAdminToken = () => sessionStorage.getItem(TOKEN_KEY);

export async function adminLogin(password: string): Promise<void> {
  const r = await fetch("/api/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ password }),
  });
  const d = await r.json().catch(() => ({}));
  if (!r.ok || !d.token) throw new Error(d.error || "Login failed");
  sessionStorage.setItem(TOKEN_KEY, d.token);
  window.dispatchEvent(new Event(AUTH_EVENT));
}

export function adminLogout(): void {
  sessionStorage.removeItem(TOKEN_KEY);
  window.dispatchEvent(new Event(AUTH_EVENT));
}

export function useAdminSignedIn(): boolean {
  const [v, setV] = useState(() => !!getAdminToken());
  useEffect(() => {
    const on = () => setV(!!getAdminToken());
    window.addEventListener(AUTH_EVENT, on);
    return () => window.removeEventListener(AUTH_EVENT, on);
  }, []);
  return v;
}

async function api(path: string, method: string, body?: unknown): Promise<void> {
  const r = await fetch(path, {
    method,
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${getAdminToken() ?? ""}` },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  if (r.status === 401) {
    adminLogout();
    throw new Error("Session expired — please sign in again.");
  }
  if (!r.ok) {
    const d = await r.json().catch(() => ({}));
    throw new Error(d.error || `Request failed (${r.status})`);
  }
  await refresh();
}

// ---- reads -------------------------------------------------------------------

function useServerState<T>(select: (s: BackupData) => T): T {
  const [value, setValue] = useState(() => select(state));
  useEffect(() => {
    const sync = () => setValue(select(state));
    sync();
    window.addEventListener(EVENT, sync);
    return () => window.removeEventListener(EVENT, sync);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return value;
}

function useCollection<T extends { id?: string }>(name: string): T[] {
  const [rows, setRows] = useState<T[]>([]);
  useEffect(
    () =>
      onSnapshot(
        collection(db!, name),
        (snap) => setRows(snap.docs.map((d) => ({ ...(d.data() as T), id: d.id }))),
        (err) => console.error(`Firestore read failed (${name})`, err)
      ),
    [name]
  );
  return rows;
}

// isFirebaseConfigured is a build-time constant, so hook order is stable.
/* eslint-disable react-hooks/rules-of-hooks */
export function useCustomItems(): CustomMenuItem[] {
  return isFirebaseConfigured ? useCollection<CustomMenuItem>("items") : useServerState((s) => s.items);
}

export function useOverrides(): Overrides {
  if (isFirebaseConfigured) {
    const rows = useCollection<ItemOverride & { id: string }>("overrides");
    const out: Overrides = {};
    rows.forEach(({ id, ...o }) => { out[id] = o; });
    return out;
  }
  return useServerState((s) => s.overrides);
}
/* eslint-enable react-hooks/rules-of-hooks */

// ---- writes (async: they hit the network) --------------------------------------

export async function upsertItem(item: CustomMenuItem): Promise<void> {
  if (db) return void (await setDoc(doc(db, "items", item.id), clean(item)));
  await api(`/api/items/${encodeURIComponent(item.id)}`, "PUT", item);
}

export async function removeItem(id: string): Promise<void> {
  if (db) {
    await deleteDoc(doc(db, "items", id));
    await deleteDoc(doc(db, "overrides", id));
    return;
  }
  await api(`/api/items/${encodeURIComponent(id)}`, "DELETE");
}

// Pass null to clear every override for the item.
// `meta` only labels the entry in the server's audit log.
export interface OverrideMeta {
  label?: string; // item name
  base?: number; // the item's original price
}
const metaQuery = (m?: OverrideMeta) => {
  const q = new URLSearchParams();
  if (m?.label) q.set("label", m.label);
  if (m?.base !== undefined) q.set("base", String(m.base));
  const str = q.toString();
  return str ? `?${str}` : "";
};

export async function saveOverride(
  id: string,
  patch: ItemOverride | null,
  current: ItemOverride = {},
  meta?: OverrideMeta
): Promise<void> {
  if (db) {
    if (patch === null) await deleteDoc(doc(db, "overrides", id));
    else await setDoc(doc(db, "overrides", id), clean({ ...current, ...patch }));
    return;
  }
  const url = `/api/overrides/${encodeURIComponent(id)}${metaQuery(meta)}`;
  if (patch === null) await api(url, "DELETE");
  else await api(url, "PUT", { ...current, ...patch });
}

// ---- merged public menu ------------------------------------------------------

export function applyOverride<T extends OrderItem>(item: T, o?: ItemOverride): T {
  return o ? { ...item, price: o.price ?? item.price, soldOut: o.soldOut ?? false } : item;
}

// Built-in + added items, with prices / sold-out applied and hidden removed.
export function mergeMenu(custom: CustomMenuItem[], overrides: Overrides): OrderCategory[] {
  return orderMenu.map((cat) => ({
    ...cat,
    items: [...cat.items, ...custom.filter((c) => c.categoryId === cat.id)]
      .filter((i) => !overrides[i.id]?.hidden)
      .map((i) => applyOverride(i, overrides[i.id])),
  }));
}

// ---- backup / restore --------------------------------------------------------

export async function exportBackup(): Promise<string> {
  let data: BackupData;
  if (db) {
    const [i, o] = await Promise.all([getDocs(collection(db, "items")), getDocs(collection(db, "overrides"))]);
    const overrides: Overrides = {};
    o.docs.forEach((d) => { overrides[d.id] = d.data() as ItemOverride; });
    data = { items: i.docs.map((d) => ({ ...(d.data() as CustomMenuItem), id: d.id })), overrides };
  } else {
    await refresh();
    data = state;
  }
  return JSON.stringify(data, null, 2);
}

export async function importBackup(text: string): Promise<void> {
  const data = JSON.parse(text) as Partial<BackupData>;
  if (!validBackup(data)) throw new Error("Not a valid backup file");
  if (db) {
    const batch = writeBatch(db);
    data.items.forEach((it) => batch.set(doc(db!, "items", it.id), clean(it)));
    Object.entries(data.overrides).forEach(([id, o]) => batch.set(doc(db!, "overrides", id), clean(o)));
    await batch.commit();
    return;
  }
  await api("/api/import", "POST", data);
}

// ---- audit log (own-server backend only) -----------------------------------------

export interface AuditRow {
  id: number;
  ts: number;
  action: string;
  label: string | null;
  summary: string | null;
  ip: string | null;
}

export const auditAvailable = !isFirebaseConfigured;

export async function fetchAudit(action = "", before?: number): Promise<AuditRow[]> {
  const q = new URLSearchParams({ limit: "100" });
  if (action) q.set("action", action);
  if (before) q.set("before", String(before));
  const r = await fetch(`/api/audit?${q}`, { headers: { Authorization: `Bearer ${getAdminToken() ?? ""}` } });
  if (r.status === 401) {
    adminLogout();
    throw new Error("Session expired — please sign in again.");
  }
  if (!r.ok) throw new Error("Could not load the audit log.");
  return ((await r.json()) as { rows: AuditRow[] }).rows;
}
