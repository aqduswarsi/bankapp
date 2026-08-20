import { Menu, User, Bell, ChevronDown } from "lucide-react";

const titles = {
  dashboard:    { title: "Dashboard",    sub: "Overview & account balances" },
  accounts:     { title: "My Accounts",  sub: "View all your bank accounts" },
  transactions: { title: "Transactions", sub: "Transaction history & statements" },
  profile:      { title: "My Profile",   sub: "Your personal details & info" },
};

export default function ConsumerTopBar({ active, consumer, collapsed, mobileOpen, setMobileOpen }) {
  const { title, sub } = titles[active] || titles.dashboard;

  return (
    <header className={`fixed top-0 right-0 z-40 h-[70px] flex items-center gap-3 sm:gap-5 px-4 sm:px-6 transition-all duration-300
      bg-[#04080f]/90 backdrop-blur-xl border-b border-[#E63946]/15
      ${collapsed ? "md:left-[72px]" : "md:left-[260px]"} left-0`}>

      <button
        className="md:hidden p-2 rounded-xl bg-white/4 border border-[#E63946]/20 text-slate-400 hover:text-white hover:border-[#E63946] transition-all flex-shrink-0"
        onClick={() => setMobileOpen(!mobileOpen)}>
        <Menu size={18} />
      </button>

      <div className="flex-shrink-0">
        <h1 className="font-display font-bold text-[16px] sm:text-[19px] text-white leading-none">{title}</h1>
        <p className="text-xs text-slate-400 mt-0.5 hidden sm:block">{sub}</p>
      </div>

      <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0 ml-auto">
        <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#E63946]/15 border border-[#E63946]/30 text-[#E63946] text-xs font-semibold">
          <User size={11} /> Consumer
        </div>
        <button className="relative w-8 sm:w-9 h-8 sm:h-9 rounded-xl bg-white/4 border border-[#E63946]/20 flex items-center justify-center text-slate-400 hover:text-white hover:border-[#E63946] transition-all">
          <Bell size={16} />
        </button>
        <div className="flex items-center gap-2 px-2 sm:pr-3.5 py-1.5 rounded-full bg-white/4 border border-[#E63946]/20 hover:border-[#E63946] cursor-pointer transition-all">
          <div className="w-7 sm:w-8 h-7 sm:h-8 rounded-full bg-gradient-to-br from-[#E63946] to-[#C1121F] flex items-center justify-center font-bold text-xs text-white shadow-[0_0_10px_rgba(230,57,70,0.3)]">
            {consumer?.name?.[0]?.toUpperCase() || "C"}
          </div>
          <div className="hidden sm:block">
            <p className="text-xs font-semibold text-white leading-none capitalize">{consumer?.name || "Consumer"}</p>
            <p className="text-[10px] text-[#E63946] mt-0.5 font-medium">Consumer</p>
          </div>
          <ChevronDown size={12} className="text-slate-500 hidden sm:block" />
        </div>
      </div>
    </header>
  );
}
