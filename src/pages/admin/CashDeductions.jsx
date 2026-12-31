import { useState } from "react";
import { BanknoteArrowDown, CheckCircle2, Search, ShieldCheck } from "lucide-react";

const endpoint = "https://glbpay-master.onrender.com/api/home/admin/cash-deductions/";
const currency = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" });
const money = paise => currency.format(paise / 100);
const panel = "fin-surface rounded-2xl border border-teal-200/15 p-5 sm:p-6 space-y-5";
const field = "block w-full rounded-xl border border-cyan-200/20 px-4 py-3 mt-2 focus:outline-none focus:ring-2 focus:ring-teal-300/60";
const action = "fin-ocean flex items-center justify-center gap-2 rounded-xl px-5 py-3 font-semibold text-white disabled:opacity-50";

function Details({ rows }) {
  return <dl className="space-y-3">
    {rows.map(([label, value]) => (
      <div key={label} className="flex flex-wrap justify-between gap-2">
        <dt className="text-slate-400">{label}</dt>
        <dd className="font-semibold tabular-nums break-words max-w-full">{value}</dd>
      </div>
    ))}
  </dl>;
}

export default function CashDeductions({ token }) {
  const [number, setNumber] = useState("");
  const [matches, setMatches] = useState([]);
  const [info, setInfo] = useState(null);
  const [value, setValue] = useState("");
  const [reason, setReason] = useState("");
  const [review, setReview] = useState(false);
  const [receipt, setReceipt] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [uncertain, setUncertain] = useState(false);
  const amount = /^\d{1,13}(\.\d{1,2})?$/.test(value) ? Math.round(Number(value) * 100) : 0;

  function reset() {
    setMatches([]);
    setInfo(null);
    setValue("");
    setReason("");
    setReview(false);
    setReceipt(null);
    setError("");
    setUncertain(false);
  }

  async function submit(event, selection) {
    event.preventDefault();
    if (busy) return;
    setError("");
    if (info && !review) {
      if (!amount || amount > info.available) return setError("Enter a positive amount within the available balance.");
      if (reason.trim().length < 3) return setError("Enter a reason or voucher number.");
      setReview(true);
      return;
    }
    const account = info?.account ?? selection?.account ?? Number(number);
    if (!info && !/^\d{1,16}$/.test(number)) return setError("Enter the account or mobile number in digits.");
    if (!Number.isSafeInteger(account) || account < 1) return setError("Check the account or mobile number.");
    const body = info ? { account, amount, reason: reason.trim(), approved: true, source: info.source,
      reference: info.reference, balance: info.balance, member: info.member, holder: info.holder }
      : selection ? { account, source: selection.source } : { query: number };
    setBusy(true);
    try {
      const res = await fetch(endpoint + (info ? "approve" : "lookup"), {
        method: "POST", headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
        body: JSON.stringify(body), signal: AbortSignal.timeout(20000),
      });
      if (res.status === 401) return setError("Session expired. Please sign in again.");
      if (res.status === 403) return setError("Only the designated payment admin can deduct cash.");
      const result = await res.json();
      if (res.status === 400) return setError(result.msg);
      if (!res.ok) throw new Error();
      if (info) setReceipt(result);
      else if (result.matches) setMatches(result.matches);
      else {
        setInfo(result);
        setMatches([]);
      }
    } catch {
      if (info) setUncertain(true);
      setError(info ? "Confirmation unavailable. Retry this reference or check history before making another deduction."
        : "Account lookup unavailable. Check your connection or payment admin setup.");
    } finally {
      setBusy(false);
    }
  }

  if (receipt) return (
    <section className={panel + " max-w-xl mx-auto text-sm text-white"} role="status">
      <CheckCircle2 className="text-teal-300" size={36} />
      <h2 className="text-2xl font-bold">{money(receipt.amount)} deducted</h2>
      <Details rows={[["Account holder", receipt.holder], ["Account", receipt.account],
        ["Previous balance", money(receipt.before)], ["Balance after deduction", money(receipt.after)],
        ["Reason", receipt.reason], ["Reference", receipt._id], ["Date", new Date(receipt.createdAt).toLocaleString("en-IN")]]} />
      <button className={action} onClick={() => { reset(); setNumber(""); }}>Done</button>
    </section>
  );

  return (
    <div className="grid xl:grid-cols-2 items-start gap-6 max-w-5xl mx-auto text-white text-sm">
      <form onSubmit={submit} className={panel}>
        <div className="flex gap-3 items-center">
          <span className="p-3 rounded-xl bg-teal-300/10 text-teal-200"><BanknoteArrowDown /></span>
          <div>
            <h2 className="text-xl font-bold">{review ? "Review cash withdrawal" : "Deduct Amount"}</h2>
            <p className="text-slate-300 mt-1">Record cash paid to a savings account holder.</p>
          </div>
        </div>
        {!info ? (
          <>
            <label className="block">Savings account or mobile number
              <input required disabled={busy} inputMode="numeric" autoComplete="off" placeholder="Enter account or mobile number"
                className={field} value={number} onChange={e => {
                  setNumber(e.target.value.replace(/[+\s()-]/g, ""));
                  setMatches([]);
                  setError("");
                }} />
            </label>
            {matches.length > 0 && (
              <fieldset className="space-y-2" disabled={busy}>
                <legend className="mb-2 text-teal-200">Select a savings account</legend>
                {matches.map(row => (
                  <button key={row.source} type="button" onClick={event => submit(event, row)}
                    className="block w-full text-left border border-teal-200/20 rounded-xl p-4 hover:bg-teal-400/10">
                    <span className="block font-semibold">{row.holder}</span>
                    <span className="text-slate-300">{row.account} · {row.branch}</span>
                  </button>
                ))}
              </fieldset>
            )}
          </>
        ) : (
          <>
            <div className="bg-cyan-950/30 rounded-xl p-4 border border-cyan-100/10">
              <Details rows={[["Account holder", info.holder], ["Account", info.account],
                ["Mobile number", info.phone], ["Membership ID", info.member], ["Branch", info.branch]]} />
            </div>
            {review ? (
              <>
                <Details rows={[["Balance", money(info.balance)], ["Cash to deduct", money(amount)],
                  ["New balance", money(info.balance - amount)], ["Reason", reason.trim()]]} />
                <p className="rounded-xl bg-amber-400/10 text-amber-100 p-4">Approve only after handing over {money(amount)} in cash. This posts a debit immediately.</p>
                {uncertain && <p className="break-all">Reference {info.reference}</p>}
              </>
            ) : (
              <>
                <label className="block">Cash amount (₹)
                  <input required inputMode="decimal" className={field} placeholder="0.00" value={value}
                    onChange={e => setValue(e.target.value)} />
                </label>
                <label className="block">Reason or voucher number
                  <input required minLength={3} maxLength={160} className={field} value={reason}
                    placeholder="e.g. Counter payment, voucher 1024" onChange={e => setReason(e.target.value)} />
                </label>
              </>
            )}
          </>
        )}
        {error && <p role="alert" className="text-rose-200">{error}</p>}
        <div className="flex gap-3 flex-wrap">
          <button disabled={busy} className={action}>
            {info ? <ShieldCheck size={18} /> : <Search size={18} />}
            {busy ? "Checking…" : uncertain ? "Retry confirmation" : review ? "Approve & deduct " + money(amount) : info ? "Review deduction" : "Find account"}
          </button>
          {info && review && !uncertain && <button type="button" disabled={busy} onClick={() => { setReview(false); setError(""); }}>Edit</button>}
          {info && <button className="text-teal-200" type="button" disabled={busy} onClick={reset}>Change account</button>}
        </div>
      </form>
      <aside className={panel}>
        <h3 className="text-lg font-semibold">Available for withdrawal</h3>
        {!info ? <p className="text-slate-300 leading-relaxed">Find an account to verify the holder, available funds and recent cash withdrawals. Reserved payments are excluded from the available amount.</p> : (
          <>
            <p className="text-3xl font-bold text-teal-200 tabular-nums">{money(info.available)}</p>
            <Details rows={[["Account balance", money(info.balance)], ["Reserved payments", money(info.held)]]} />
            <h3 className="border-t border-white/10 pt-5 font-semibold">Recent cash withdrawals</h3>
            {!info.recent.length && <p className="text-slate-400">No cash withdrawals recorded.</p>}
            {info.recent.map(row => (
              <div key={row._id} className="space-y-1 break-words">
                <div className="flex justify-between gap-3 flex-wrap">
                  <span>{new Date(row.createdAt).toLocaleString("en-IN")}</span>
                  <strong className="text-amber-100">−{money(row.amount)}</strong>
                </div>
                <p className="text-slate-300">{row.reason}</p>
                <p className="text-xs text-slate-400">Ref {row._id}</p>
              </div>
            ))}
          </>
        )}
      </aside>
    </div>
  );
}
