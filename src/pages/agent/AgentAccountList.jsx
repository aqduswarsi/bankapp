import { useState, useEffect } from "react";
import {
  Search, Eye, Wallet, User, Phone, CreditCard,
  Calendar, AlertCircle, X, CheckCircle, Building2,
  UserCheck, Percent
} from "lucide-react";

export default function AgentAccountList({ agent }) {
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedAccount, setSelectedAccount] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchAccounts();
  }, []);

  const fetchAccounts = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("glbpay_agent_token");

      // ✅ AGENT ACCOUNT API — Sirf is agent ke accounts
      const res = await fetch("https://glbpay-master.onrender.com/api/home/agent-accounts", {
        headers: { Authorization: `Bearer ${token}` },
      });

      const result = await res.json();
      console.log("📋 Agent Accounts:", result);

      const list = Array.isArray(result.data) ? result.data : [];
      setAccounts(list);
    } catch (err) {
      console.error("Account fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  const filtered = accounts.filter(
    (a) =>
      a.saving_number?.toString().includes(search) ||
      a.membership_id?.toString().includes(search) ||
      a.account_holder?.toLowerCase().includes(search.toLowerCase()) ||
      a.phone?.includes(search)
  );

  const fmt = (n) => n?.toLocaleString("en-IN") || "—";

  return (
    <div className="flex flex-col gap-5">
      {/* Header */}
      <div className="bg-gradient-to-br from-emerald-900/15 to-transparent border border-emerald-500/15 rounded-[18px] p-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Wallet size={20} className="text-emerald-400" /> Account List
            </h2>
            <p className="text-sm text-slate-400 mt-0.5">Accounts linked to your agent code</p>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-semibold">
            <CheckCircle size={14} /> {accounts.length} Accounts
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
        <input
          type="text"
          placeholder="Search by name, account no, phone..."
          className="w-full bg-[#06120a] border border-emerald-500/15 rounded-xl px-4 py-3 pl-11 text-sm text-white placeholder-slate-600 outline-none focus:border-emerald-400 transition-all"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Table */}
      <div className="bg-[#06120a] border border-emerald-500/10 rounded-[18px] overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-8 h-8 border-2 border-emerald-400 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16 text-slate-500">
            <Wallet size={32} className="mx-auto mb-3 text-slate-700" />
            <p className="font-medium">No accounts found</p>
            <p className="text-sm mt-1 text-slate-600">
              {search ? "Try a different search" : "No accounts linked to your agent code yet"}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-emerald-500/10">
                  <th className="text-left px-4 py-3.5 text-xs text-slate-500 font-semibold uppercase tracking-wider">#</th>
                  <th className="text-left px-4 py-3.5 text-xs text-slate-500 font-semibold uppercase tracking-wider">Account Holder</th>
                  <th className="text-left px-4 py-3.5 text-xs text-slate-500 font-semibold uppercase tracking-wider hidden sm:table-cell">Saving No.</th>
                  <th className="text-left px-4 py-3.5 text-xs text-slate-500 font-semibold uppercase tracking-wider hidden md:table-cell">Phone</th>
                  <th className="text-left px-4 py-3.5 text-xs text-slate-500 font-semibold uppercase tracking-wider hidden lg:table-cell">Branch</th>
                  <th className="text-left px-4 py-3.5 text-xs text-slate-500 font-semibold uppercase tracking-wider">Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((acc, i) => (
                  <tr key={acc._id || i}
                    className="border-b border-emerald-500/5 hover:bg-emerald-500/4 transition-all">
                    <td className="px-4 py-3.5 text-slate-500 text-xs">{i + 1}</td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-emerald-500/15 border border-emerald-500/20 flex items-center justify-center flex-shrink-0 text-emerald-400 font-bold text-xs">
                          {acc.account_holder?.[0]?.toUpperCase() || "?"}
                        </div>
                        <div>
                          <p className="font-semibold text-white text-sm">{acc.account_holder || "—"}</p>
                          <p className="text-[10px] text-slate-500">ID: {acc.membership_id || "—"}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-slate-300 hidden sm:table-cell font-mono text-xs">
                      {acc.saving_number || "—"}
                    </td>
                    <td className="px-4 py-3.5 text-slate-400 hidden md:table-cell text-xs">
                      {acc.phone || "—"}
                    </td>
                    <td className="px-4 py-3.5 hidden lg:table-cell">
                      <span className="text-slate-400 text-xs">{acc.branch || "—"}</span>
                    </td>
                    <td className="px-4 py-3.5">
                      <button
                        onClick={() => { setSelectedAccount(acc); setShowModal(true); }}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold hover:bg-emerald-500/20 transition-all">
                        <Eye size={13} /> View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Detail Modal */}
      {showModal && selectedAccount && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4" onClick={() => setShowModal(false)}>
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
          <div className="relative bg-[#060e10] border border-emerald-500/20 rounded-[24px] w-full max-w-lg shadow-[0_32px_100px_rgba(0,0,0,0.9)] overflow-hidden max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}>
            <div className="bg-gradient-to-b from-emerald-900/20 to-transparent border-b border-emerald-500/10 px-6 py-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center font-bold text-emerald-400 text-lg">
                  {selectedAccount.account_holder?.[0]?.toUpperCase() || "?"}
                </div>
                <div>
                  <h3 className="font-bold text-white">{selectedAccount.account_holder}</h3>
                  <p className="text-xs text-emerald-400">Saving A/C #{selectedAccount.saving_number}</p>
                </div>
              </div>
              <button onClick={() => setShowModal(false)}
                className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:text-white transition-all">
                <X size={16} />
              </button>
            </div>
            <div className="p-6 grid grid-cols-2 gap-3">
              {[
                { icon: User, label: "Account Holder", value: selectedAccount.account_holder },
                { icon: CreditCard, label: "Membership ID", value: selectedAccount.membership_id },
                { icon: Phone, label: "Phone", value: selectedAccount.phone },
                { icon: Wallet, label: "Saving Number", value: selectedAccount.saving_number },
                { icon: Percent, label: "Interest Rate", value: selectedAccount.interest ? `${selectedAccount.interest}%` : "—" },
                { icon: Calendar, label: "Open Date", value: selectedAccount.opening_date ? new Date(selectedAccount.opening_date).toLocaleDateString("en-IN") : "—" },
                { icon: Building2, label: "Branch", value: selectedAccount.branch || "—" },
                { icon: UserCheck, label: "Nominee", value: selectedAccount.nominee_name || "—" },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="p-3 bg-white/3 border border-emerald-500/8 rounded-xl">
                  <p className="text-[10px] text-slate-500 uppercase tracking-wider flex items-center gap-1 mb-1">
                    <Icon size={10} className="text-emerald-400" /> {label}
                  </p>
                  <p className="text-sm font-semibold text-white">{value || "—"}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}