import { brandName, brandFirst, brandLast } from '../../brand';
import {
  LogOut, ChevronLeft, LayoutDashboard, Wallet, RefreshCw, UserCog
} from "lucide-react";
import logoImg from "../../assets/logo.png";

const navItems = [
  { id: "dashboard",    label: "Dashboard",    icon: LayoutDashboard },
  { id: "account-list", label: "Account List", icon: Wallet },
  { id: "renewal-list", label: "Renewal List", icon: RefreshCw },
];

export default function AgentSidebar({
  active, setActive, agent, onLogout,
  collapsed, setCollapsed, mobileOpen, setMobileOpen
}) {
  const content = (
    <aside className={`flex flex-col h-full transition-all duration-300
      bg-gradient-to-b from-[#041208] via-[#061a10] to-[#04100a] border-r border-emerald-500/10
      ${collapsed ? "w-[72px]" : "w-[260px]"}`}>

      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-emerald-500/10 min-h-[72px] relative group">
        {collapsed ? (
          <img src={logoImg} alt={brandName} className="w-10 h-10 rounded-xl object-contain flex-shrink-0" />
        ) : (
          <div className="flex items-center gap-2.5">
            <img src={logoImg} alt={brandName} className="w-10 h-10 rounded-xl object-contain flex-shrink-0" />
            <div className="overflow-hidden">
              <p className="font-display font-extrabold text-white text-[16px] leading-none whitespace-nowrap">
                {brandFirst} <span className="text-emerald-400">{brandLast}</span>
              </p>
              <p className="text-[8px] font-bold tracking-[2px] text-slate-600 mt-0.5">AGENT PANEL</p>
            </div>
          </div>
        )}
        <button onClick={() => setCollapsed(!collapsed)}
          className="hidden md:flex absolute -right-px top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-[#0a2010] border border-emerald-500/20 items-center justify-center text-slate-500 hover:bg-emerald-500 hover:text-white transition-all opacity-0 group-hover:opacity-100">
          <ChevronLeft size={12} className={`transition-transform duration-300 ${collapsed ? "rotate-180" : ""}`} />
        </button>
      </div>

      {/* Agent Profile */}
      {!collapsed && (
        <div className="mx-3 mt-3 px-3 py-3 rounded-xl bg-emerald-500/6 border border-emerald-500/12 flex items-center gap-2.5 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-emerald-500 to-emerald-700" />
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center font-bold text-sm text-white flex-shrink-0">
            <UserCog size={18} />
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-semibold text-white capitalize truncate">{agent?.name || "Agent"}</p>
            <p className="text-[10px] text-slate-500 truncate">{agent?.phone || ""}</p>
          </div>
          <div className="w-2 h-2 rounded-full bg-emerald-400 flex-shrink-0"
            style={{ boxShadow: "0 0 6px #10b981", animation: "pulse 2s ease-in-out infinite" }} />
        </div>
      )}

      <nav className="flex-1 px-2.5 pt-4 flex flex-col gap-0.5 overflow-y-auto">
        {!collapsed && <p className="text-[9px] font-extrabold tracking-[1.8px] text-slate-600 px-3 pb-2">MAIN MENU</p>}

        {navItems.map(({ id, label, icon: Icon }) => (
          <button key={id} onClick={() => { setActive(id); setMobileOpen(false); }}
            title={collapsed ? label : ""}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13.5px] font-medium transition-all w-full text-left whitespace-nowrap overflow-hidden
              ${active === id
                ? "bg-emerald-500/14 text-emerald-300 border border-emerald-500/20"
                : "text-slate-400 hover:bg-emerald-500/8 hover:text-white"}`}>
            <span className="flex-shrink-0 w-5 flex items-center"><Icon size={18} /></span>
            {!collapsed && <span className="flex-1">{label}</span>}
            {active === id && !collapsed && (
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0"
                style={{ boxShadow: "0 0 6px #10b981" }} />
            )}
          </button>
        ))}
      </nav>

      {/* Logout */}
      <div className="px-2.5 py-3 border-t border-emerald-500/10">
        <button onClick={onLogout} title={collapsed ? "Logout" : ""}
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13.5px] font-medium text-red-400/70 hover:bg-red-500/8 hover:text-red-400 transition-all w-full">
          <LogOut size={18} className="flex-shrink-0" />
          {!collapsed && "Logout"}
        </button>
      </div>
    </aside>
  );

  return (
    <>
      <div className={`hidden md:flex fixed left-0 top-0 h-screen z-50 transition-all duration-300 ${collapsed ? "w-[72px]" : "w-[260px]"}`}>
        {content}
      </div>
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <div className="relative flex h-full w-[260px]">{content}</div>
        </div>
      )}
    </>
  );
}
