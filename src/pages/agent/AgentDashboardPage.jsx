import { useState, useEffect } from "react";
import { Wallet, RefreshCw, Calendar, TrendingUp, UserCog, Eye } from "lucide-react";

export default function AgentDashboardPage({ agent }) {
  const [stats, setStats] = useState({ accounts: 0, renewals: 0, totalDeposit: 0 });
  const [loading, setLoading] = useState(true);

  const today = new Date();
  const dateStr = today.toLocaleDateString("en-IN", {
    weekday: "long", day: "numeric", month: "long", year: "numeric",
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem("glbpay_agent_token");

        // ✅ AGENT DASHBOARD API — Sirf is agent ke data
        const res = await fetch("https://glbpay-master.onrender.com/api/home/agent-dashboard", {
          headers: { Authorization: `Bearer ${token}` },
        });

        const result = await res.json();
        console.log("📊 Agent Dashboard:", result);

        if (result.data) {
          setStats({
            accounts: result.data.totalAccounts || 0,
            renewals: result.data.totalRenewals || 0,
            totalDeposit: result.data.totalDeposit || 0,
          });
        }
      } catch (err) {
        console.error("Stats fetch error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, [agent]);

  return (
    <div className="flex flex-col gap-6">
      {/* Welcome Card */}
      <div className="bg-gradient-to-br from-emerald-900/20 to-transparent border border-emerald-500/15 rounded-[18px] p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-white">
              Welcome, <span className="text-emerald-400">{agent?.name || "Agent"}</span> 👋
            </h1>
            <p className="text-sm text-slate-400 mt-0.5">Agent Portal — Overview & quick stats</p>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-500 bg-white/5 px-3 py-1.5 rounded-lg border border-emerald-500/10">
            <Calendar size={14} className="text-emerald-400" />
            <span>{dateStr}</span>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* My Accounts */}
        <div className="bg-[#06120a] border border-emerald-500/10 rounded-[18px] p-5 hover:border-emerald-400/30 transition-all group">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">My Accounts</p>
              {loading ? (
                <div className="h-9 w-16 bg-white/5 rounded-lg animate-pulse mt-1" />
              ) : (
                <p className="text-3xl font-bold text-white mt-1">{stats.accounts}</p>
              )}
              <p className="text-[10px] text-emerald-400 flex items-center gap-1 mt-1">
                <TrendingUp size={12} /> Linked to your agent code
              </p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-emerald-500/15 border border-emerald-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Wallet size={22} className="text-emerald-400" />
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-emerald-500/10">
            <button
              className="text-xs text-emerald-400 hover:text-emerald-300 flex items-center gap-1 transition-colors"
              onClick={() => window.dispatchEvent(new CustomEvent("agent-navigate", { detail: "account-list" }))}>
              <Eye size={12} /> View All Accounts
            </button>
          </div>
        </div>

        {/* My Renewals */}
        <div className="bg-[#06120a] border border-emerald-500/10 rounded-[18px] p-5 hover:border-blue-400/30 transition-all group">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">My Renewals</p>
              {loading ? (
                <div className="h-9 w-16 bg-white/5 rounded-lg animate-pulse mt-1" />
              ) : (
                <p className="text-3xl font-bold text-white mt-1">{stats.renewals}</p>
              )}
              <p className="text-[10px] text-blue-400 flex items-center gap-1 mt-1">
                <TrendingUp size={12} /> Linked to your agent code
              </p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-blue-500/15 border border-blue-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
              <RefreshCw size={22} className="text-blue-400" />
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-emerald-500/10">
            <button
              className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1 transition-colors"
              onClick={() => window.dispatchEvent(new CustomEvent("agent-navigate", { detail: "renewal-list" }))}>
              <Eye size={12} /> View All Renewals
            </button>
          </div>
        </div>

        {/* Total Deposit */}
        <div className="bg-[#06120a] border border-emerald-500/10 rounded-[18px] p-5 hover:border-purple-400/30 transition-all group">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Total Deposit</p>
              {loading ? (
                <div className="h-9 w-24 bg-white/5 rounded-lg animate-pulse mt-1" />
              ) : (
                <p className="text-3xl font-bold text-white mt-1">
                  ₹{stats.totalDeposit.toLocaleString()}
                </p>
              )}
              <p className="text-[10px] text-purple-400 flex items-center gap-1 mt-1">
                <TrendingUp size={12} /> Total renewal deposits
              </p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-purple-500/15 border border-purple-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
              <TrendingUp size={22} className="text-purple-400" />
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-emerald-500/10">
            <button
              className="text-xs text-purple-400 hover:text-purple-300 flex items-center gap-1 transition-colors"
              onClick={() => window.dispatchEvent(new CustomEvent("agent-navigate", { detail: "renewal-list" }))}>
              <Eye size={12} /> View Details
            </button>
          </div>
        </div>
      </div>

      {/* Agent Info Card */}
      <div className="bg-[#06120a] border border-emerald-500/10 rounded-[18px] p-5">
        <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
          <UserCog size={16} className="text-emerald-400" /> Agent Information
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            { label: "Name", value: agent?.name || "—" },
            { label: "Phone", value: agent?.phone || "—" },
            { label: "Agent Code", value: agent?.agentcode || agent?.phone || "—" },
            { label: "Role", value: "Field Agent" },
          ].map(({ label, value }) => (
            <div key={label} className="flex flex-col gap-0.5 p-3 bg-white/3 border border-emerald-500/8 rounded-xl">
              <p className="text-[10px] text-slate-500 uppercase tracking-wider">{label}</p>
              <p className="text-sm font-semibold text-white">{value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}