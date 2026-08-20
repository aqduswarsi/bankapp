import { Menu, UserCog, Bell, ChevronDown } from "lucide-react";

const titles = {
  dashboard:    { title: "Dashboard",    sub: "Overview & quick stats" },
  "account-list": { title: "Account List", sub: "Accounts linked to your agent code" },
  "renewal-list": { title: "Renewal List", sub: "Renewals linked to your agent code" },
};

export default function AgentTopBar({ active, agent, collapsed, mobileOpen, setMobileOpen }) {
  const { title, sub } = titles[active] || titles.dashboard;

  return (
    <header className={`fixed top-0 right-0 z-40 h-[70px] flex items-center gap-3 sm:gap-5 px-4 sm:px-6 transition-all duration-300
      bg-[#04080f]/90 backdrop-blur-xl border-b border-emerald-500/10
      ${collapsed ? "md:left-[72px]" : "md:left-[260px]"} left-0`}>

      <button
        className="md:hidden p-2 rounded-xl bg-white/4 border border-emerald-500/15 text-slate-400 hover:text-white hover:border-emerald-400 transition-all flex-shrink-0"
        onClick={() => setMobileOpen(!mobileOpen)}>
        <Menu size={18} />
      </button>

      <div className="flex-shrink-0">
        <h1 className="font-display font-bold text-[16px] sm:text-[19px] text-white leading-none">{title}</h1>
        <p className="text-xs text-slate-500 mt-0.5 hidden sm:block">{sub}</p>
      </div>

      <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0 ml-auto">
        <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-semibold">
          <UserCog size={11} /> Agent
        </div>
        <button className="relative w-8 sm:w-9 h-8 sm:h-9 rounded-xl bg-white/4 border border-emerald-500/15 flex items-center justify-center text-slate-400 hover:text-white hover:border-emerald-400 transition-all">
          <Bell size={16} />
        </button>
        <div className="flex items-center gap-2 px-2 sm:pr-3.5 py-1.5 rounded-full bg-white/4 border border-emerald-500/15 hover:border-emerald-400 cursor-pointer transition-all">
          <div className="w-7 sm:w-8 h-7 sm:h-8 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center font-bold text-xs text-white">
            <UserCog size={14} />
          </div>
          <div className="hidden sm:block">
            <p className="text-xs font-semibold text-white leading-none capitalize">{agent?.name || "Agent"}</p>
            <p className="text-[10px] text-emerald-400 mt-0.5">Agent</p>
          </div>
          <ChevronDown size={12} className="text-slate-500 hidden sm:block" />
        </div>
      </div>
    </header>
  );
}
