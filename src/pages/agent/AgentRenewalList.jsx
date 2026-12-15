import { useState, useEffect } from "react";
import {
  Search, Eye, RefreshCw, Calendar, Wallet,
  CheckCircle, X, CreditCard, User, ChevronDown, ChevronUp
} from "lucide-react";

export default function AgentRenewalList({ agent }) {
  const [renewals, setRenewals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [expandedId, setExpandedId] = useState(null);

  useEffect(() => {
    fetchRenewals();
  }, []);

  const fetchRenewals = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("glbpay_agent_token");

      // ✅ AGENT RENEWAL API — Sirf is agent ki renewals
      const res = await fetch("https://glbpay-master.onrender.com/api/home/agent-renewals", {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await res.json();
      console.log("📋 Agent Renewals:", data);

      const list = Array.isArray(data.data) ? data.data : [];
      setRenewals(list);
    } catch (err) {
      console.error("Renewal fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  const filtered = renewals.filter(
    (r) =>
      r.accountno?.toString().includes(search) ||
      r.holdername?.toLowerCase().includes(search.toLowerCase()) ||
      r.phone?.includes(search)
  );

  const fmt = (n) => n?.toLocaleString("en-IN") || "—";
  const totalDeposit = filtered.reduce((s, r) => s + (r.deposit_amount || 0), 0);

  return (
    <div className="flex flex-col gap-5">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-900/15 to-transparent border border-blue-500/15 rounded-[18px] p-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <RefreshCw size={20} className="text-blue-400" /> Renewal List
            </h2>
            <p className="text-sm text-slate-400 mt-0.5">Renewals linked to your agent code</p>
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-semibold">
              <CheckCircle size={14} /> {renewals.length} Renewals
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-semibold">
              <Wallet size={14} /> ₹{fmt(totalDeposit)}
            </div>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
        <input
          type="text"
          placeholder="Search by account holder, account no, phone..."
          className="w-full bg-[#06120a] border border-blue-500/15 rounded-xl px-4 py-3 pl-11 text-sm text-white placeholder-slate-600 outline-none focus:border-blue-400 transition-all"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* List */}
      <div className="bg-[#06120a] border border-blue-500/10 rounded-[18px] overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-8 h-8 border-2 border-blue-400 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16 text-slate-500">
            <RefreshCw size={32} className="mx-auto mb-3 text-slate-700" />
            <p className="font-medium">No renewals found</p>
            <p className="text-sm mt-1 text-slate-600">
              {search ? "Try a different search" : "No renewals linked to your agent code yet"}
            </p>
          </div>
        ) : (
          <div className="divide-y divide-blue-500/5">
            {filtered.map((r, i) => (
              <div key={r._id || i} className="transition-all">
                {/* Row */}
                <div
                  className="flex items-center gap-3 px-4 py-4 hover:bg-blue-500/4 cursor-pointer"
                  onClick={() => setExpandedId(expandedId === r._id ? null : r._id)}>
                  {/* Index */}
                  <span className="text-slate-600 text-xs w-6 flex-shrink-0">{i + 1}</span>

                  {/* Avatar */}
                  <div className="w-9 h-9 rounded-full bg-blue-500/15 border border-blue-500/20 flex items-center justify-center text-blue-400 font-bold text-xs flex-shrink-0">
                    {r.holdername?.[0]?.toUpperCase() || "?"}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-white text-sm truncate">{r.holdername || "—"}</p>
                    <p className="text-[11px] text-slate-500">A/C: {r.accountno || "—"}</p>
                  </div>

                  {/* Amount */}
                  <div className="hidden sm:block text-right flex-shrink-0">
                    <p className={`font-bold text-sm ${r.deposit_amount < 0 ? "text-red-400" : "text-emerald-400"}`}>
                      ₹{fmt(r.deposit_amount)}
                    </p>
                    <p className="text-[10px] text-slate-500">{r.deposit_by || "—"}</p>
                  </div>

                  {/* Date */}
                  <div className="hidden md:block text-right flex-shrink-0 ml-4">
                    <p className="text-xs text-slate-400">
                      {r.createdAt ? new Date(r.createdAt).toLocaleDateString("en-IN") : "—"}
                    </p>
                  </div>

                  {/* Expand icon */}
                  <div className="text-slate-500 flex-shrink-0 ml-2">
                    {expandedId === r._id ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </div>
                </div>

                {/* Expanded Details */}
                {expandedId === r._id && (
                  <div className="px-4 pb-4 grid grid-cols-2 sm:grid-cols-3 gap-2 bg-blue-500/3">
                    {[
                      { label: "Account Holder", value: r.holdername },
                      { label: "Account Number", value: r.accountno },
                      { label: "Phone", value: r.phone },
                      { label: "Branch", value: r.branch },
                      { label: "Deposit Amount", value: `₹${fmt(r.deposit_amount)}` },
                      { label: "Deposit By", value: r.deposit_by },
                      { label: "Date", value: r.createdAt ? new Date(r.createdAt).toLocaleDateString("en-IN") : "—" },
                    ].map(({ label, value }) => (
                      <div key={label} className="p-2.5 bg-white/3 border border-blue-500/8 rounded-xl">
                        <p className="text-[9px] text-slate-600 uppercase tracking-wider mb-0.5">{label}</p>
                        <p className="text-xs font-semibold text-white">{value || "—"}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}