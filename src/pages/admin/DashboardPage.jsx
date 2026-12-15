import { useState, useEffect } from "react";
import { Users, Wallet, UserPlus, Eye, TrendingUp, Calendar } from "lucide-react";

export default function DashboardPage() {
  const [stats, setStats] = useState({
    consumers: 0,
    accounts: 0,
    agents: 0,
    loading: true,
    error: null
  });

  const recentActivities = [
    { id: 1, type: "consumer", name: "Rahul Sharma", action: "Added new consumer", time: "2 min ago" },
    { id: 2, type: "account", name: "Savings Account", action: "New account opened", time: "15 min ago" },
    { id: 3, type: "consumer", name: "Priya Patel", action: "Added new consumer", time: "1 hour ago" },
  ];

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setStats(prev => ({ ...prev, loading: true }));
        const token = localStorage.getItem("glbpay_admin_token");
        const res = await fetch("https://glbpay-master.onrender.com/api/home/total-consumer-accounts", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        if (res.ok) {
          setStats({
            consumers: data.consumer || 0,
            accounts: data.accounts || 0,
            agents: data.agents || 0,
            loading: false,
            error: null
          });
        } else {
          setStats(prev => ({ ...prev, loading: false, error: data.msg || "Failed" }));
        }
      } catch (error) {
        setStats(prev => ({ ...prev, loading: false, error: "Network error" }));
      }
    };
    fetchStats();
  }, []);

  const today = new Date();
  const dateStr = today.toLocaleDateString('en-IN', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
  });

  return (
    <div className="flex flex-col gap-6 animate-fade-up">

      {/* Welcome */}
      <div className="bg-gradient-card border border-blue-500/10 rounded-[18px] p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-white">Dashboard</h1>
            <p className="text-sm text-slate-400 mt-0.5">Overview & quick actions</p>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-500 bg-white/5 px-3 py-1.5 rounded-lg border border-blue-500/10">
            <Calendar size={14} className="text-blue-400" />
            <span>{dateStr}</span>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">

        {/* Total Consumers */}
        <div className="bg-gradient-card border border-blue-500/10 rounded-[18px] p-5 hover:border-blue-400/30 transition-all group">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Total Consumers</p>
              {stats.loading ? (
                <div className="h-9 w-16 bg-white/5 rounded-lg animate-pulse mt-1" />
              ) : (
                <p className="text-3xl font-bold text-white mt-1">{stats.consumers}</p>
              )}
              <p className="text-[10px] text-emerald-400 flex items-center gap-1 mt-1">
                <TrendingUp size={12} /> Active consumers
              </p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-blue-500/15 border border-blue-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Users size={22} className="text-blue-400" />
            </div>
          </div>
          <div className="flex items-center gap-3 mt-4 pt-3 border-t border-blue-500/10">
            <a href="#add-consumer" className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1 transition-colors"
              onClick={(e) => { e.preventDefault(); window.dispatchEvent(new CustomEvent('navigate', { detail: 'add-consumer' })); }}>
              <UserPlus size={12} /> Add Consumer
            </a>
            <span className="w-px h-3 bg-blue-500/10" />
            <a href="#consumers" className="text-xs text-slate-400 hover:text-white flex items-center gap-1 transition-colors"
              onClick={(e) => { e.preventDefault(); window.dispatchEvent(new CustomEvent('navigate', { detail: 'consumers' })); }}>
              <Eye size={12} /> View All
            </a>
          </div>
        </div>

        {/* Total Accounts */}
        <div className="bg-gradient-card border border-blue-500/10 rounded-[18px] p-5 hover:border-emerald-400/30 transition-all group">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Total Accounts</p>
              {stats.loading ? (
                <div className="h-9 w-16 bg-white/5 rounded-lg animate-pulse mt-1" />
              ) : (
                <p className="text-3xl font-bold text-white mt-1">{stats.accounts}</p>
              )}
              <p className="text-[10px] text-emerald-400 flex items-center gap-1 mt-1">
                <TrendingUp size={12} /> Active accounts
              </p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-emerald-500/15 border border-emerald-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Wallet size={22} className="text-emerald-400" />
            </div>
          </div>
          <div className="flex items-center gap-3 mt-4 pt-3 border-t border-blue-500/10">
            <a href="#savings-account" className="text-xs text-emerald-400 hover:text-emerald-300 flex items-center gap-1 transition-colors"
              onClick={(e) => { e.preventDefault(); window.dispatchEvent(new CustomEvent('navigate', { detail: 'savings-account' })); }}>
              <UserPlus size={12} /> Open Account
            </a>
            <span className="w-px h-3 bg-blue-500/10" />
            <a href="#view-accounts" className="text-xs text-slate-400 hover:text-white flex items-center gap-1 transition-colors"
              onClick={(e) => { e.preventDefault(); window.dispatchEvent(new CustomEvent('navigate', { detail: 'view-accounts' })); }}>
              <Eye size={12} /> View All
            </a>
          </div>
        </div>

        {/* Total Agents */}
        <div className="bg-gradient-card border border-blue-500/10 rounded-[18px] p-5 hover:border-purple-400/30 transition-all group">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Total Agents</p>
              {stats.loading ? (
                <div className="h-9 w-16 bg-white/5 rounded-lg animate-pulse mt-1" />
              ) : (
                <p className="text-3xl font-bold text-white mt-1">{stats.agents}</p>
              )}
              <p className="text-[10px] text-purple-400 flex items-center gap-1 mt-1">
                <TrendingUp size={12} /> Active agents
              </p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-purple-500/15 border border-purple-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Users size={22} className="text-purple-400" />
            </div>
          </div>
          <div className="flex items-center gap-3 mt-4 pt-3 border-t border-blue-500/10">
            <a href="#agent-management" className="text-xs text-purple-400 hover:text-purple-300 flex items-center gap-1 transition-colors"
              onClick={(e) => { e.preventDefault(); window.dispatchEvent(new CustomEvent('navigate', { detail: 'agent-management' })); }}>
              <UserPlus size={12} /> Add Agent
            </a>
            <span className="w-px h-3 bg-blue-500/10" />
            <a href="#agent-management" className="text-xs text-slate-400 hover:text-white flex items-center gap-1 transition-colors"
              onClick={(e) => { e.preventDefault(); window.dispatchEvent(new CustomEvent('navigate', { detail: 'agent-management' })); }}>
              <Eye size={12} /> View All
            </a>
          </div>
        </div>

      </div>

      {/* Recent Activity */}
      <div className="bg-gradient-card border border-blue-500/10 rounded-[18px] p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-white">Recent Activity</h3>
          <span className="text-[10px] text-slate-500">Last 3 activities</span>
        </div>
        <div className="space-y-3">
          {recentActivities.map((activity) => (
            <div key={activity.id} className="flex items-center gap-3 p-2.5 rounded-xl bg-white/3 border border-blue-500/5 hover:bg-white/5 transition-all">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                activity.type === "consumer" ? "bg-blue-500/15 text-blue-400" : "bg-emerald-500/15 text-emerald-400"
              }`}>
                {activity.type === "consumer" ? <Users size={14} /> : <Wallet size={14} />}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-white font-medium">{activity.name}</p>
                <p className="text-xs text-slate-500">{activity.action}</p>
              </div>
              <span className="text-[10px] text-slate-600 whitespace-nowrap">{activity.time}</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}