import { brandName } from '../../brand';
import { useEffect, useRef, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { BellRing, Clock3, Check, X } from "lucide-react";

const endpoint = "https://glbpay-master.onrender.com/api/home/admin/payment-requests";
const money = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" });

function ring(ctx) {
  if (ctx?.state !== "running") return;
  for (let i = 0; i < 4; i++) {
    const start = ctx.currentTime + i * 0.65;
    const tone = ctx.createOscillator();
    const volume = ctx.createGain();
    tone.frequency.value = i % 2 ? 988 : 784;
    volume.gain.setValueAtTime(0.001, start);
    volume.gain.exponentialRampToValueAtTime(0.12, start + 0.025);
    volume.gain.exponentialRampToValueAtTime(0.001, start + 0.45);
    tone.connect(volume).connect(ctx.destination);
    tone.start(start);
    tone.stop(start + 0.46);
  }
}

function Request({ item, now, decide, disabled }) {
  if (item.bank) {
    const { beneficiary, name, branch, ifsc, note } = item.bank;
    return (
      <article className="rounded-2xl border border-teal-200/25 fin-surface p-5">
        <strong className="text-2xl">{money.format(item.paise / 100)}</strong>
        <p className="text-sm text-slate-300">{new Date(item.createdAt).toLocaleString()}</p>
        <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-2 my-4 text-sm">
          {Object.entries({ Sender: item.holder, [brandName]: item.account, Phone: item.phone,
            Beneficiary: beneficiary, Account: item.to, IFSC: ifsc, Bank: name, Branch: branch,
            Remark: note || "—", Reference: item._id }).map(([label, value]) =>
            <div key={label} className="contents"><dt className="text-slate-400">{label}</dt>
              <dd className="select-all break-all font-semibold"><bdi>{value}</bdi></dd></div>)}
        </dl>
        <p className="text-sm text-amber-100">Verify the account, IFSC and beneficiary in the company bank app. Approve only after payment succeeds. Reject only if unpaid.</p>
        <div className="grid grid-cols-2 gap-3 mt-4">
          <button disabled={disabled} onClick={() => decide(item, "approve")}
            className="rounded-xl bg-emerald-400 text-emerald-950 py-3 font-bold disabled:opacity-40">Approve</button>
          <button disabled={disabled} onClick={() => decide(item, "reject")}
            className="rounded-xl border border-rose-400/40 text-rose-300 py-3 font-bold disabled:opacity-40">Reject</button>
        </div>
      </article>
    );
  }
  const seconds = Math.max(0, Math.ceil((Date.parse(item.expiresAt) - now) / 1000));
  const uri = "upi://pay?" + new URLSearchParams({
    pa: item.to, am: (item.paise / 100).toFixed(2), cu: "INR"
  });
  return (
    <article className="rounded-2xl border border-cyan-300/20 fin-surface p-5 shadow-2xl">
      <div className="flex items-center justify-between gap-3">
        <strong className="text-2xl">{money.format(item.paise / 100)}</strong>
        <span className={`flex gap-2 items-center tabular-nums font-bold ${seconds <= 15 ? "text-rose-300" : "text-amber-300"}`}>
          <Clock3 size={17}/>{seconds}s
        </span>
      </div>
      <p className="mt-2 text-sm text-slate-300 break-words">From {item.holder} · •••• {String(item.account).slice(-4)}</p>
      <div className="my-4 flex items-center gap-4">
        {!!seconds && !disabled && <QRCodeSVG value={uri} size={124} marginSize={4} className="shrink-0 rounded-lg" />}
        <div className="min-w-0">
          <p className="text-xs text-slate-400">Recipient UPI ID</p>
          <p className="select-all break-all text-base font-semibold text-sky-200">{item.to}</p>
          {item.qrName && <p className="text-xs text-slate-300 break-words mt-1">QR label · <bdi>{item.qrName}</bdi></p>}
          <p className="mt-2 text-xs text-slate-400">Request …{item._id.slice(-8)}</p>
        </div>
      </div>
      <p className="text-sm text-amber-100">Verify the recipient in your bank app. Approve only after the transfer succeeds. Reject only if unpaid.</p>
      <p className="mt-2 text-xs text-slate-300">At 0s the {brandName} hold ends. Never resend an uncertain payment.</p>
      <div className="grid grid-cols-2 gap-3 mt-4">
        <button disabled={disabled || !seconds} onClick={() => decide(item, "approve")}
          className="flex items-center justify-center gap-2 rounded-xl bg-emerald-400 text-emerald-950 py-3 font-bold disabled:opacity-40"><Check size={18}/>Approve</button>
        <button disabled={disabled || !seconds} onClick={() => decide(item, "reject")}
          className="flex items-center justify-center gap-2 rounded-xl bg-rose-400/10 text-rose-300 border border-rose-400/40 py-3 font-bold disabled:opacity-40"><X size={18}/>Reject</button>
      </div>
    </article>
  );
}

export default function PaymentRequests({ token, page, onCounts, navigate }) {
  const [queue, setQueue] = useState({ pending: [], recent: [] });
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [now, setNow] = useState(0);
  const [busy, setBusy] = useState(false);
  const [revision, refresh] = useState(0);
  const [sound, setSound] = useState(false);
  const audio = useRef(null);
  const seen = useRef(new Set());
  const offset = useRef(0);
  const lock = useRef(false);

  useEffect(() => {
    function unlock() {
      if (!window.AudioContext) return;
      try {
        audio.current ??= new AudioContext();
        audio.current.resume().then(() => setSound(audio.current?.state === "running")).catch(() => {});
      } catch { /* Visual alerts remain active. */ }
    }
    window.addEventListener("pointerdown", unlock);
    window.addEventListener("keydown", unlock);
    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
      audio.current?.close();
      audio.current = null;
    };
  }, []);

  useEffect(() => {
    if (!token || busy) return;
    let stopped = false;
    let timer;
    let controller;
    async function poll() {
      controller = new AbortController();
      const abort = setTimeout(() => controller.abort(), 5500);
      let wait = 1800;
      try {
        const response = await fetch(endpoint, { headers: { Authorization: "Bearer " + token },
          signal: controller.signal, cache: "no-store" });
        if (!response.ok) {
          if ([401, 403, 503].includes(response.status)) wait = 30000;
          throw new Error([401, 403].includes(response.status)
            ? "Sign in again with the designated payment admin account." : "Payment queue unavailable.");
        }
        const data = await response.json();
        if (stopped) return;
        offset.current = data.now - Date.now();
        setNow(data.now);
        setQueue(data);
        setError("");
        const all = [...data.pending, ...(data.bankPending || [])];
        if (all.some(row => !seen.current.has(row._id))) ring(audio.current);
        seen.current = new Set(all.map(row => row._id));
      } catch (err) {
        if (!stopped) setError(err.message || "Cannot refresh requests.");
      } finally {
        clearTimeout(abort);
        if (!stopped) timer = setTimeout(poll, wait);
      }
    }
    poll();
    return () => {
      stopped = true;
      clearTimeout(timer);
      controller?.abort();
    };
  }, [token, revision, busy]);

  const banks = queue.bankPending || [];
  const bank = page === "bank";
  const pending = bank ? banks : queue.pending;
  const other = bank ? queue.pending : banks;
  const count = page ? pending.length : queue.pending.length + banks.length;
  const recent = bank ? queue.bankRecent || [] : queue.recent;
  const groups = [
    { id: "upi", label: "UPI Notifications", rows: queue.pending },
    { id: "bank", label: "Bank Transfer Notifications", rows: banks },
  ];
  useEffect(() => {
    onCounts({ upi: queue.pending.length, bank: banks.length });
  }, [onCounts, queue.pending.length, banks.length]);

  useEffect(() => {
    if (!queue.pending.length) return;
    const timer = setInterval(() => setNow(Date.now() + offset.current), 300);
    return () => clearInterval(timer);
  }, [queue.pending.length]);

  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(""), 6000);
    return () => clearTimeout(timer);
  }, [notice]);

  async function decide(item, action) {
    if (lock.current || (!item.bank && Date.parse(item.expiresAt) <= Date.now() + offset.current)) return;
    if (item.bank && !window.confirm(action === "approve"
      ? "Confirm payment of " + money.format(item.paise / 100) + " to " + item.to + ` succeeded and debit ${brandName}?`
      : "Confirm no payment was made and release the hold?")) return;
    lock.current = true;
    setBusy(true);
    try {
      const response = await fetch(endpoint + "/" + item._id + "/" + action, {
        method: "POST", headers: { Authorization: "Bearer " + token }, signal: AbortSignal.timeout(7000)
      });
      if (!response.ok) throw new Error();
      const result = await response.json();
      setNotice(result.status === "approved" ? `Approved · ${brandName} debit posted` : "Rejected · Hold released");
      const key = item.bank ? "bankPending" : "pending";
      setQueue(old => ({ ...old, [key]: old[key].filter(x => x._id !== item._id) }));
    } catch {
      setError("Decision not confirmed. Check the request history before taking further action.");
      setNotice("Check request history. Do not pay twice.");
    } finally {
      lock.current = false;
      setBusy(false);
      refresh(n => n + 1);
    }
  }

  if (!page && !count && !notice) return null;
  return (
    <section aria-label="Payment requests" className={page ? "space-y-5" :
      "fixed z-[100] right-3 top-20 w-[calc(100%-1.5rem)] max-w-md max-h-[calc(100dvh-6rem)] overflow-auto rounded-2xl fin-dialog border border-teal-200/20 shadow-2xl"}>
      {notice && <p role="status" className="fin-surface p-3 text-sm rounded-xl">{notice}</p>}
      {(page || count > 0) && <div className="fin-surface rounded-2xl border border-cyan-300/15 flex items-center gap-3 p-4">
        <BellRing size={20} className="text-amber-300"/>
        <h2 className="text-lg font-semibold">Pending requests · {count}</h2>
      </div>}
      {(page || count > 0) && !sound && <p className="text-xs px-3 text-slate-300">Tap anywhere on the dashboard to enable sound.</p>}
      {page && other.length > 0 && (
        <div role="status" className="fixed bottom-4 right-4 z-30">
          <button onClick={() => { navigate(bank ? "upi-notifications" : "bank-notifications"); window.scrollTo(0, 0); }}
            className="flex items-center gap-2 rounded-xl border border-teal-200/25 fin-surface px-4 py-3 text-sm font-semibold text-sky-200 shadow-xl">
            <BellRing size={17} className="text-amber-300" />
            {bank ? "UPI Notifications" : "Bank Transfer Notifications"} · {other.length} →
          </button>
        </div>
      )}
      {error && <p role="alert" className="p-3 text-rose-300">{error}</p>}
      <style>{'@keyframes glbPulse{50%{box-shadow:inset 0 0 0 4px #fbbf24}} @media(prefers-reduced-motion:no-preference){.glb-pulse{animation:glbPulse .65s ease-in-out 4}}'}</style>
      {groups.map(({ id, label, rows }) => rows.length > 0 && (!page || page === id) && (
        <div key={id}>
          {!page && <h3 className="px-3 pt-3 text-sm font-semibold text-sky-200">{label} · {rows.length}</h3>}
          <div className={page ? "grid grid-cols-1 xl:grid-cols-2 gap-4" : "space-y-3"}>
            {rows.map(item => <div key={item._id} className="glb-pulse rounded-2xl p-1">
              <Request item={item} now={now} decide={decide} disabled={busy || !!error} />
            </div>)}
          </div>
        </div>
      ))}
      {page && <>
        {!pending.length && !error && <p className="fin-surface rounded-2xl border border-cyan-300/15 text-slate-300 p-6">Waiting for new payments…</p>}
        <h2 className="font-semibold text-lg">Recent decisions</h2>
        <div className="divide-y divide-slate-700 rounded-2xl fin-surface border border-cyan-300/15 px-4">
          {!recent.length && !error && <p className="py-5 text-sm text-slate-400">No recent decisions.</p>}
          {recent.map(row => <div key={row._id} className="flex flex-wrap justify-between items-center gap-3 py-4 text-sm">
            <div className="min-w-0"><p className="break-all">{row.bank && row.bank.beneficiary + " · "}{row.to}</p>
              <p className="text-xs text-slate-400">{row.holder} · …{row._id.slice(-8)} · {new Date(row.createdAt).toLocaleString()}</p></div>
            <strong>{money.format(row.paise / 100)}</strong>
            <span className={row.status === "approved" ? "text-emerald-300" : "text-amber-300"}>{row.status}</span>
          </div>)}
        </div>
      </>}
    </section>
  );
}
