import { Search, Shield, Bell, ChevronDown, Menu } from "lucide-react";

const titles = {
  "upi-notifications": { title: "UPI Notifications", sub: "Payment Requests" },
  "bank-notifications": { title: "Bank Transfer Notifications", sub: "Payment Requests" },
  dashboard: { title: "Dashboard", sub: "Overview & quick actions" },
  consumers: { title: "All Consumers", sub: "Manage registered consumers" },
  "add-consumer": { title: "Add Consumer", sub: "Register a new consumer" },
};

export default function AdminTopBar({ active, admin, collapsed, mobileOpen, setMobileOpen }) {
  const { title, sub } = titles[active] || titles.dashboard;

  return (
    <header className={`fixed top-0 right-0 z-40 h-[70px] flex items-center gap-3 sm:gap-5 px-4 sm:px-6 transition-all duration-300
      bg-[#04080f]/90 backdrop-blur-xl border-b border-blue-500/10
      ${collapsed ? "md:left-[72px]" : "md:left-[260px]"} left-0`}>

      <button
        className="md:hidden p-2 rounded-xl bg-white/4 border border-blue-500/15 text-slate-400 hover:text-white hover:border-blue-400 transition-all flex-shrink-0"
        onClick={() => setMobileOpen(!mobileOpen)}>
        <Menu size={18} />
      </button>

      <div className="flex-shrink-0">
        <h1 className="font-display font-bold text-[16px] sm:text-[19px] text-white leading-none">{title}</h1>
        <p className="text-xs text-slate-500 mt-0.5 hidden sm:block">{sub}</p>
      </div>

      <div className="hidden sm:flex flex-1 max-w-[360px] mx-auto">
        <div className="relative w-full">
          <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
          <input type="text" placeholder="Search consumers..."
            className="w-full bg-white/4 border border-blue-500/15 rounded-full py-2 pl-9 pr-12 text-sm text-white placeholder-slate-600 outline-none focus:border-blue-400 focus:bg-blue-500/5 transition-all" />
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0 ml-auto">
        <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs font-semibold">
          <Shield size={11} /> Admin
        </div>
        <button className="relative w-8 sm:w-9 h-8 sm:h-9 rounded-xl bg-white/4 border border-blue-500/15 flex items-center justify-center text-slate-400 hover:text-white hover:border-blue-400 transition-all">
          <Bell size={16} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500 border-2 border-[#04080f]" />
        </button>
        <div className="flex items-center gap-2 px-2 sm:pr-3.5 py-1.5 rounded-full bg-white/4 border border-blue-500/15 hover:border-blue-400 cursor-pointer transition-all">
          <div className="w-7 sm:w-8 h-7 sm:h-8 rounded-full bg-gradient-brand flex items-center justify-center font-bold text-xs text-white">
            {admin?.username?.[0]?.toUpperCase()}
          </div>
          <div className="hidden sm:block">
            <p className="text-xs font-semibold text-white leading-none capitalize">{admin?.username}</p>
            <p className="text-[10px] text-blue-400 mt-0.5">Super Admin</p>
          </div>
          <ChevronDown size={12} className="text-slate-500 hidden sm:block" />
        </div>
      </div>
    </header>
  );
}