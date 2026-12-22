import { useEffect, useRef, useState, type FormEvent } from "react";
import { onAuthStateChanged, signInWithEmailAndPassword, signOut, type User } from "firebase/auth";
import { ArrowLeft, Download, Eye, EyeOff, ImagePlus, LogOut, Pencil, Search, Trash2, Upload } from "lucide-react";
import { orderMenu, unitLabel, type OrderUnit } from "../data/orderMenu";
import { auth, isFirebaseConfigured } from "../firebase";
import {
  adminLogin,
  adminLogout,
  auditAvailable,
  fetchAudit,
  type AuditRow,
  type OverrideMeta,
  exportBackup,
  importBackup,
  removeItem,
  saveOverride,
  upsertItem,
  useAdminSignedIn,
  useCustomItems,
  useOverrides,
  type ItemOverride,
} from "../data/customItems";

// Sign-in: Firebase email + password when Firebase is configured, otherwise the
// project server's admin password (ADMIN_PASSWORD, checked on the server).

function resizeImage(file: File, max = 800): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const scale = Math.min(1, max / Math.max(img.width, img.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      canvas.getContext("2d")!.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL("image/jpeg", 0.8));
    };
    img.onerror = () => reject(new Error("Could not read image"));
    img.src = url;
  });
}

const field =
  "w-full rounded-lg border border-maroon/25 bg-white px-3 py-2 font-body text-sm text-brew focus:border-maroon focus:outline-none";
const btnPrimary =
  "rounded-full bg-saffron px-6 py-2.5 font-body text-sm font-semibold text-maroon-dark hover:bg-saffron-dark";
const btnGhost =
  "inline-flex items-center gap-2 rounded-full border border-maroon/25 px-4 py-2 font-body text-xs font-semibold text-maroon hover:bg-maroon/10";

function Login({ onOk }: { onOk: () => void }) {
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [error, setError] = useState("");
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (isFirebaseConfigured) {
      try {
        await signInWithEmailAndPassword(auth!, email.trim(), pw);
      } catch {
        setError("Incorrect email or password.");
      }
      return; // onAuthStateChanged takes over
    }
    try {
      await adminLogin(pw);
      onOk();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    }
  };
  return (
    <div className="flex min-h-screen items-center justify-center bg-beige px-5">
      <form onSubmit={submit} className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-md">
        <h1 className="font-display text-3xl font-semibold text-brew">Admin Login</h1>
        {isFirebaseConfigured && (
          <input
            type="email"
            value={email}
            onChange={(e) => { setEmail(e.target.value); setError(""); }}
            placeholder="Email"
            autoFocus
            className={`${field} mt-4`}
          />
        )}
        <input
          type="password"
          value={pw}
          onChange={(e) => { setPw(e.target.value); setError(""); }}
          placeholder="Password"
          autoFocus={!isFirebaseConfigured}
          className={`${field} mt-3`}
        />
        {error && <p className="mt-2 font-body text-xs text-red-600">{error}</p>}
        <button className={`${btnPrimary} mt-4 w-full`}>Log in</button>
        <a href="#/" className="mt-3 block text-center font-body text-xs text-maroon">← Back to site</a>
      </form>
    </div>
  );
}

function PriceEditor({ current, unit, onSave }: { current: number; unit: string; onSave: (v: number) => void }) {
  const [val, setVal] = useState(String(current));
  const n = Number(val);
  const changed = n > 0 && n !== current;
  return (
    <div className="flex items-center gap-1 font-body text-xs text-brew/70">
      ₹
      <input
        type="number" min="0" step="any" value={val}
        onChange={(e) => setVal(e.target.value)}
        onKeyDown={(e) => { if (e.key === "Enter" && changed) onSave(n); }}
        className={`${field} w-20 py-1`}
      />
      /{unit}
      <button
        type="button"
        disabled={!changed}
        onClick={() => onSave(n)}
        className={`ml-1 rounded-full px-3 py-1 text-xs font-semibold ${
          changed ? "bg-saffron text-maroon-dark hover:bg-saffron-dark" : "cursor-not-allowed bg-gray-200 text-gray-500"
        }`}
      >
        {changed ? "Save" : "Saved"}
      </button>
    </div>
  );
}

const ACTION_LABELS: Record<string, { text: string; cls: string }> = {
  login: { text: "Login", cls: "bg-blue-100 text-blue-800" },
  login_failed: { text: "Failed login", cls: "bg-red-100 text-red-800" },
  item_add: { text: "Item added", cls: "bg-green-100 text-green-800" },
  item_edit: { text: "Item edited", cls: "bg-amber-100 text-amber-800" },
  item_delete: { text: "Item deleted", cls: "bg-red-100 text-red-800" },
  price_change: { text: "Price change", cls: "bg-amber-100 text-amber-800" },
  sold_out: { text: "Sold out", cls: "bg-orange-100 text-orange-800" },
  back_in_stock: { text: "Back in stock", cls: "bg-green-100 text-green-800" },
  hidden: { text: "Hidden", cls: "bg-gray-200 text-gray-700" },
  shown: { text: "Shown", cls: "bg-gray-200 text-gray-700" },
  override_reset: { text: "Reset", cls: "bg-gray-200 text-gray-700" },
  import: { text: "Restore", cls: "bg-purple-100 text-purple-800" },
};

function AuditTab() {
  const [rows, setRows] = useState<AuditRow[]>([]);
  const [action, setAction] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [more, setMore] = useState(false);

  const load = async (append = false) => {
    setLoading(true);
    setError("");
    try {
      const last = append ? rows[rows.length - 1]?.id : undefined;
      const got = await fetchAudit(action, last);
      setRows(append ? [...rows, ...got] : got);
      setMore(got.length === 100);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load the audit log.");
    }
    setLoading(false);
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [action]);

  if (!auditAvailable) {
    return (
      <p className="mt-6 rounded-xl bg-white p-4 font-body text-sm text-brew/70">
        The audit log is recorded by the project server, so it isn't available when the site uses Firebase.
      </p>
    );
  }

  return (
    <div className="mt-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-2xl font-semibold text-brew">Audit log</h2>
        <div className="flex gap-2">
          <select className={`${field} w-auto`} value={action} onChange={(e) => setAction(e.target.value)} aria-label="Filter by action">
            <option value="">All actions</option>
            {Object.entries(ACTION_LABELS).map(([k, v]) => <option key={k} value={k}>{v.text}</option>)}
          </select>
          <button onClick={() => load()} className={btnGhost}>Refresh</button>
        </div>
      </div>

      {error && <p className="mt-3 rounded-lg bg-red-50 px-3 py-2 font-body text-xs text-red-700">{error}</p>}

      <div className="mt-3 overflow-x-auto rounded-2xl bg-white shadow-sm">
        <table className="w-full min-w-[40rem] text-left font-body text-xs">
          <thead className="border-b border-maroon/10 text-brew/60">
            <tr>
              <th className="px-3 py-2 font-semibold">When</th>
              <th className="px-3 py-2 font-semibold">Action</th>
              <th className="px-3 py-2 font-semibold">Item</th>
              <th className="px-3 py-2 font-semibold">Details</th>
              <th className="px-3 py-2 font-semibold">IP</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 && !loading && (
              <tr><td colSpan={5} className="px-3 py-6 text-center text-brew/60">No activity recorded yet.</td></tr>
            )}
            {rows.map((r) => {
              const a = ACTION_LABELS[r.action] ?? { text: r.action, cls: "bg-gray-200 text-gray-700" };
              return (
                <tr key={r.id} className="border-b border-maroon/5 align-top last:border-0">
                  <td className="whitespace-nowrap px-3 py-2 text-brew/70">{new Date(r.ts).toLocaleString()}</td>
                  <td className="px-3 py-2"><span className={`whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] font-semibold ${a.cls}`}>{a.text}</span></td>
                  <td className="px-3 py-2 font-semibold text-brew">{r.label ?? "—"}</td>
                  <td className="px-3 py-2 text-brew/80">{r.summary ?? "—"}</td>
                  <td className="whitespace-nowrap px-3 py-2 text-brew/50">{r.ip?.replace("::ffff:", "") ?? "—"}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {loading && <p className="px-3 py-3 text-center text-brew/60">Loading…</p>}
      </div>
      {more && !loading && (
        <button onClick={() => load(true)} className={`${btnGhost} mt-3`}>Load older entries</button>
      )}
    </div>
  );
}

export default function AdminPage() {
  const localAuthed = useAdminSignedIn();
  // undefined = Firebase still checking who is signed in
  const [fbUser, setFbUser] = useState<User | null | undefined>(isFirebaseConfigured ? undefined : null);
  useEffect(() => (auth ? onAuthStateChanged(auth, setFbUser) : undefined), []);
  const authed = isFirebaseConfigured ? !!fbUser : localAuthed;
  const [busy, setBusy] = useState(false);
  const [tab, setTab] = useState<"menu" | "audit">("menu");
  const items = useCustomItems();
  const overrides = useOverrides();

  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [categoryId, setCategoryId] = useState(orderMenu[0].id);
  const [unit, setUnit] = useState<OrderUnit>("kg");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState<string | undefined>();
  const [msg, setMsg] = useState("");
  const [query, setQuery] = useState("");
  const [filterCat, setFilterCat] = useState("all");
  const formRef = useRef<HTMLFormElement>(null);

  if (isFirebaseConfigured && fbUser === undefined) {
    return <div className="flex min-h-screen items-center justify-center bg-beige font-body text-sm text-brew/60">Loading…</div>;
  }
  if (!authed) return <Login onOk={() => {}} />;

  const resetForm = () => {
    setEditingId(null); setName(""); setDescription(""); setPrice(""); setImage(undefined);
  };

  const onFile = async (file?: File) => {
    if (!file) return;
    try { setImage(await resizeImage(file)); } catch { setMsg("Could not read that image."); }
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const p = Number(price);
    if (!name.trim() || !(p > 0)) { setMsg("Enter a name and a price above 0."); return; }
    const data = {
      categoryId,
      name: name.trim(),
      description: description.trim() || "Freshly made at Radha Sweets & Bakery.",
      unit,
      price: p,
      image,
    };
    setBusy(true);
    try {
      await upsertItem({ id: editingId ?? `custom-${Date.now()}`, ...data });
    } catch (err) {
      console.error(err);
      setMsg(err instanceof Error ? err.message : "Could not save.");
      setBusy(false);
      return;
    }
    setBusy(false);
    setMsg(editingId ? `Updated "${data.name}".` : `Added "${data.name}" to the menu.`);
    resetForm();
  };

  const startEdit = (id: string) => {
    const i = items.find((x) => x.id === id);
    if (!i) return;
    setEditingId(i.id); setName(i.name); setDescription(i.description);
    setCategoryId(i.categoryId); setUnit(i.unit); setPrice(String(i.price)); setImage(i.image);
    setMsg("");
    formRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const guarded = async (fn: () => Promise<unknown>) => {
    try { await fn(); } catch (err) {
      console.error(err);
      setMsg(err instanceof Error ? err.message : "Could not save.");
    }
  };

  const remove = (id: string, label: string) => {
    if (!window.confirm(`Delete "${label}"?`)) return;
    if (editingId === id) resetForm();
    guarded(() => removeItem(id));
  };

  const setOverride = (id: string, patch: ItemOverride, meta?: OverrideMeta) =>
    guarded(() => saveOverride(id, patch, overrides[id], meta));

  const resetOverride = (id: string, meta?: OverrideMeta) => guarded(() => saveOverride(id, null, {}, meta));

  const download = async () => {
    const url = URL.createObjectURL(new Blob([await exportBackup()], { type: "application/json" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `radha-menu-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 10000);
  };

  const restore = async (file?: File) => {
    if (!file) return;
    try {
      await importBackup(await file.text());
      setMsg("Backup restored.");
    } catch {
      setMsg("That file is not a valid backup.");
    }
  };

  // Every item on the menu: built-in + added, for the management table.
  const customIds = new Set(items.map((i) => i.id));
  const rows = orderMenu
    .flatMap((cat) =>
      [...cat.items, ...items.filter((c) => c.categoryId === cat.id)].map((item) => ({ item, cat }))
    )
    .filter(({ item, cat }) => (filterCat === "all" || cat.id === filterCat) &&
      item.name.toLowerCase().includes(query.trim().toLowerCase()));

  const stats = {
    total: orderMenu.reduce((n, c) => n + c.items.length, 0) + items.length,
    added: items.length,
    soldOut: Object.values(overrides).filter((o) => o.soldOut).length,
    hidden: Object.values(overrides).filter((o) => o.hidden).length,
  };

  return (
    <div className="min-h-screen bg-beige px-5 py-8">
      <div className="mx-auto max-w-4xl">
        <div className="flex items-center justify-between">
          <a href="#/" className="inline-flex items-center gap-1.5 font-body text-sm text-maroon">
            <ArrowLeft size={16} /> View site
          </a>
          <button
            onClick={() => { adminLogout(); if (auth) signOut(auth); }}
            className="inline-flex items-center gap-1.5 font-body text-sm text-maroon"
          >
            <LogOut size={16} /> Log out
          </button>
        </div>
        <h1 className="mt-4 font-display text-4xl font-semibold text-brew">Admin</h1>

        <div role="tablist" className="mt-4 flex gap-1 border-b border-maroon/15">
          {([["menu", "Menu"], ["audit", "Audit log"]] as const).map(([k, label]) => (
            <button
              key={k}
              role="tab"
              aria-selected={tab === k}
              onClick={() => setTab(k)}
              className={`-mb-px border-b-2 px-4 py-2 font-body text-sm font-semibold ${
                tab === k ? "border-saffron text-brew" : "border-transparent text-brew/50 hover:text-brew"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {tab === "audit" ? <AuditTab /> : (
        <>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {([["Menu items", stats.total], ["Added by you", stats.added], ["Sold out", stats.soldOut], ["Hidden", stats.hidden]] as const).map(
            ([label, n]) => (
              <div key={label} className="rounded-xl bg-white p-3 text-center shadow-sm">
                <p className="font-display text-2xl font-semibold text-maroon">{n}</p>
                <p className="font-body text-xs text-brew/60">{label}</p>
              </div>
            )
          )}
        </div>

        <form ref={formRef} onSubmit={submit} className="mt-6 grid gap-4 rounded-2xl bg-white p-5 shadow-md sm:grid-cols-2">
          <h2 className="font-display text-2xl font-semibold text-brew sm:col-span-2">
            {editingId ? "Edit snack" : "Add a snack"}
          </h2>
          <label className="font-body text-xs font-semibold text-brew">
            Name
            <input className={`${field} mt-1`} value={name} onChange={(e) => setName(e.target.value)} />
          </label>
          <label className="font-body text-xs font-semibold text-brew">
            Category
            <select className={`${field} mt-1`} value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
              {orderMenu.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
            </select>
          </label>
          <label className="font-body text-xs font-semibold text-brew">
            Sold by
            <select className={`${field} mt-1`} value={unit} onChange={(e) => setUnit(e.target.value as OrderUnit)}>
              <option value="kg">Per kg</option>
              <option value="piece">Per piece</option>
              <option value="glass">Per glass</option>
            </select>
          </label>
          <label className="font-body text-xs font-semibold text-brew">
            Price (₹ per {unitLabel[unit]})
            <input type="number" min="0" step="any" className={`${field} mt-1`} value={price} onChange={(e) => setPrice(e.target.value)} />
          </label>
          <label className="font-body text-xs font-semibold text-brew sm:col-span-2">
            Description
            <textarea rows={2} className={`${field} mt-1`} value={description} onChange={(e) => setDescription(e.target.value)} />
          </label>
          <div className="sm:col-span-2">
            <label className={`${btnGhost} cursor-pointer`}>
              <ImagePlus size={16} /> {image ? "Change photo" : "Upload photo"}
              <input type="file" accept="image/*" className="hidden" onChange={(e) => onFile(e.target.files?.[0])} />
            </label>
            {image && (
              <div className="mt-3 flex items-end gap-3">
                <img src={image} alt="Preview" className="h-28 w-28 rounded-lg object-cover" />
                <button type="button" onClick={() => setImage(undefined)} className="font-body text-xs text-red-600">Remove photo</button>
              </div>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
            <button disabled={busy} className={`${btnPrimary} disabled:opacity-60`}>{busy ? "Saving…" : editingId ? "Save changes" : "Add to menu"}</button>
            {editingId && <button type="button" onClick={resetForm} className={btnGhost}>Cancel edit</button>}
            {msg && <span className="font-body text-xs text-brew/70">{msg}</span>}
          </div>
        </form>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-2xl font-semibold text-brew">Manage menu</h2>
          <div className="flex gap-2">
            <button onClick={download} className={btnGhost}><Download size={14} /> Backup</button>
            <label className={`${btnGhost} cursor-pointer`}>
              <Upload size={14} /> Restore
              <input type="file" accept="application/json" className="hidden" onChange={(e) => { restore(e.target.files?.[0]); e.target.value = ""; }} />
            </label>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap gap-3">
          <div className="relative min-w-[12rem] flex-1">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-brew/40" />
            <input className={`${field} pl-9`} placeholder="Search items" value={query} onChange={(e) => setQuery(e.target.value)} />
          </div>
          <select className={`${field} w-auto`} value={filterCat} onChange={(e) => setFilterCat(e.target.value)}>
            <option value="all">All categories</option>
            {orderMenu.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
          </select>
        </div>

        {msg && <p className="mt-3 rounded-lg bg-green-50 px-3 py-2 font-body text-xs text-green-800">{msg}</p>}

        <ul className="mt-3 space-y-2">
          {rows.length === 0 && <li className="font-body text-sm text-brew/60">No items match.</li>}
          {rows.map(({ item, cat }) => {
            const o = overrides[item.id] ?? {};
            const isCustom = customIds.has(item.id);
            return (
              <li key={item.id} className={`flex flex-wrap items-center gap-3 rounded-xl bg-white p-3 shadow-sm ${o.hidden ? "opacity-60" : ""}`}>
                {item.image ? (
                  <img src={item.image} alt="" className="h-12 w-12 rounded-lg object-cover" />
                ) : (
                  <div className="h-12 w-12 rounded-lg bg-beige" />
                )}
                <div className="min-w-0 flex-1 basis-40">
                  <p className="truncate font-body text-sm font-semibold text-brew">
                    {item.name}
                    {isCustom && <span className="ml-2 rounded-full bg-gold/30 px-2 py-0.5 text-[10px] text-maroon-dark">Added</span>}
                    {o.soldOut && <span className="ml-2 rounded-full bg-red-100 px-2 py-0.5 text-[10px] text-red-700">Sold out</span>}
                  </p>
                  <p className="font-body text-xs text-brew/60">{cat.label}</p>
                </div>
                <PriceEditor
                  key={`${item.id}-${o.price ?? item.price}`}
                  current={o.price ?? item.price}
                  unit={unitLabel[item.unit]}
                  onSave={(v) => { setOverride(item.id, { price: v }, { label: item.name, base: item.price }); setMsg(`Saved price for "${item.name}": ₹${v}.`); }}
                />
                <label className="flex items-center gap-1.5 font-body text-xs text-brew/70">
                  <input type="checkbox" checked={!!o.soldOut} onChange={(e) => setOverride(item.id, { soldOut: e.target.checked }, { label: item.name, base: item.price })} />
                  Sold out
                </label>
                <button
                  onClick={() => setOverride(item.id, { hidden: !o.hidden }, { label: item.name, base: item.price })}
                  aria-label={o.hidden ? `Show ${item.name}` : `Hide ${item.name}`}
                  title={o.hidden ? "Hidden — click to show" : "Visible — click to hide"}
                  className="rounded-full p-2 text-maroon hover:bg-maroon/10"
                >
                  {o.hidden ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
                {isCustom ? (
                  <>
                    <button onClick={() => startEdit(item.id)} aria-label={`Edit ${item.name}`} className="rounded-full p-2 text-maroon hover:bg-maroon/10">
                      <Pencil size={16} />
                    </button>
                    <button onClick={() => remove(item.id, item.name)} aria-label={`Delete ${item.name}`} className="rounded-full p-2 text-red-600 hover:bg-red-50">
                      <Trash2 size={16} />
                    </button>
                  </>
                ) : (
                  o.price !== undefined || o.soldOut || o.hidden ? (
                    <button onClick={() => resetOverride(item.id, { label: item.name })} className="font-body text-xs text-maroon underline">Reset</button>
                  ) : null
                )}
              </li>
            );
          })}
        </ul>
        </>
        )}
      </div>
    </div>
  );
}
