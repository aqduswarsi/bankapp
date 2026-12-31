import { brandName, brandFirst, brandLast } from '../../brand';
import { useState } from "react";
import {
  LogOut, ChevronLeft, ChevronDown, LayoutDashboard, Users, UserPlus,
  Wallet, Eye, Banknote, BanknoteArrowDown, UserCog, UserCheck, RefreshCw, Calendar,
  FileText, List, ArrowRightLeft, QrCode, Landmark
} from "lucide-react";
import logoImg from "../../assets/logo.png";

const adminNav = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
];

const paymentNav = [
  { id: "upi-notifications", label: "UPI Notifications", icon: QrCode, key: "upi" },
  { id: "bank-notifications", label: "Bank Transfer Notifications", icon: Landmark, key: "bank" },
];

const consumerChildren = [
  { id: "add-consumer", label: "Add Consumer", icon: UserPlus },
  { id: "consumers", label: "All Consumers", icon: Users },
];

const accountChildren = [
  { id: "savings-account", label: "Open Account", icon: Banknote },
  { id: "view-accounts", label: "View Accounts", icon: Eye },
];

// ✅ RENEWAL MANAGEMENT
const renewalChildren = [
  { id: "renewal-savings", label: "Renewal Account", icon: RefreshCw },
  { id: "renewal-saving-list", label: "Renewal Account List", icon: List },
];

// ✅ TRANSACTIONS (Dono links ek saath)
const transactionChildren = [
  { id: "transactions", label: "Transactions", icon: ArrowRightLeft },
  { id: "upi-transactions", label: "UPI Transactions", icon: ArrowRightLeft },
];

const userChildren = [
  { id: "agents", label: "Agent Management", icon: UserCog },
];

export default function AdminSidebar({ 
  counts,
  active, 
  setActive, 
  admin, 
  onLogout, 
  collapsed, 
  setCollapsed, 
  mobileOpen, 
  setMobileOpen 
}) {
  const [consumerOpen, setConsumerOpen] = useState(true);
  const [accountOpen, setAccountOpen] = useState(true);
  const [renewalOpen, setRenewalOpen] = useState(true);
  const [transactionOpen, setTransactionOpen] = useState(true); // ✅ NAYA
  const [userOpen, setUserOpen] = useState(true);

  const isConsumerActive = consumerChildren.some((c) => c.id === active);
  const isAccountActive = accountChildren.some((c) => c.id === active);
  const isRenewalActive = renewalChildren.some((c) => c.id === active);
  const isTransactionActive = transactionChildren.some((c) => c.id === active); // ✅ NAYA
  const isUserActive = userChildren.some((c) => c.id === active);

  const content = (
    <aside className={`flex flex-col h-full transition-all duration-300
      bg-gradient-to-b from-[#061b25] via-[#07151d] to-[#050c10] border-r border-cyan-300/10
      ${collapsed ? "w-[72px]" : "w-[260px]"}`}>

      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-cyan-300/10 min-h-[72px] relative group">
        {collapsed ? (
          <img src={logoImg} alt={brandName} className="w-10 h-10 rounded-xl object-contain flex-shrink-0" />
        ) : (
          <div className="flex items-center gap-2.5">
            <img src={logoImg} alt={brandName} className="w-10 h-10 rounded-xl object-contain flex-shrink-0" />
            <div className="overflow-hidden">
              <p className="font-display font-extrabold text-white text-[16px] leading-none whitespace-nowrap">
                {brandFirst} <span className="gradient-text">{brandLast}</span>
              </p>
              <p className="text-[8px] font-bold tracking-[2px] text-slate-400 mt-0.5">ADMIN PANEL</p>
            </div>
          </div>
        )}
        <button onClick={() => setCollapsed(!collapsed)}
          className="hidden md:flex absolute -right-px top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-[#103443] border border-cyan-300/20 items-center justify-center text-slate-400 hover:bg-teal-700 hover:text-white transition-all opacity-0 group-hover:opacity-100">
          <ChevronLeft size={12} className={`transition-transform duration-300 ${collapsed ? "rotate-180" : ""}`} />
        </button>
      </div>

      {/* Admin Profile */}
      {!collapsed && (
        <div className="mx-3 mt-3 px-3 py-3 rounded-xl bg-cyan-300/[0.06] border border-cyan-300/15 flex items-center gap-2.5 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-px fin-ocean" />
          <div className="w-10 h-10 rounded-full fin-ocean flex items-center justify-center font-bold text-sm text-white flex-shrink-0">
            {admin?.username?.[0]?.toUpperCase()}
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-semibold text-white capitalize truncate">{admin?.username}</p>
            <p className="text-[10px] text-slate-400 truncate">Super Admin</p>
          </div>
          <div className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_6px_#00e5a0] flex-shrink-0"
            style={{ animation: "pulse-dot 2s ease-in-out infinite" }} />
        </div>
      )}

      <nav className="flex-1 px-2.5 py-4 flex flex-col gap-1.5 overflow-y-auto [&>*]:shrink-0">
        {!collapsed && <p className="text-[9px] font-extrabold tracking-[1.8px] text-teal-200/75 px-3 pb-2">MAIN</p>}

        {/* Dashboard */}
        {adminNav.map(({ id, label, icon: Icon }) => (
          <button key={id} onClick={() => { setActive(id); setMobileOpen(false); }}
            title={collapsed ? label : ""}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13.5px] font-medium transition-all w-full text-left whitespace-nowrap overflow-hidden
              ${active === id ? "bg-teal-400/15 text-teal-200 border border-cyan-300/20" : "text-slate-400 hover:bg-teal-300/[0.08] hover:text-white"}`}>
            <span className="flex-shrink-0 w-5 flex items-center"><Icon size={18} /></span>
            {!collapsed && <span className="flex-1">{label}</span>}
            {active === id && !collapsed && (
              <span className="w-1.5 h-1.5 rounded-full bg-teal-300 shadow-[0_0_6px_#00dabc] flex-shrink-0" />
            )}
          </button>
        ))}

        {!collapsed && <p className="text-[9px] font-extrabold tracking-[1.8px] text-teal-200/75 px-3 pb-2 mt-4">PAYMENT REQUESTS</p>}
        {paymentNav.map(({ id, label, icon: Icon, key }) => (
          <button key={id} onClick={() => { setActive(id); setMobileOpen(false); }}
            title={label} aria-label={label + ", " + counts[key] + " pending"}
            aria-current={active === id ? "page" : undefined}
            className={`relative flex shrink-0 items-center gap-2.5 px-3 py-2.5 rounded-xl text-[13px] font-medium transition-all w-full text-left
              ${active === id ? "bg-teal-400/15 text-teal-200 ring-1 ring-inset ring-teal-300/20" : "text-slate-400 hover:bg-teal-300/[0.08] hover:text-white"}`}>
            <Icon size={18} className="shrink-0" />
            {!collapsed && <span className="flex-1 leading-tight">{label}</span>}
            {(!collapsed || counts[key] > 0) && (
              <span className={`shrink-0 rounded-full px-1.5 text-center min-w-5 text-[11px] font-bold tabular-nums leading-5
                ${collapsed ? "absolute -top-0.5 right-0" : ""}
                ${counts[key] ? "bg-teal-300 text-slate-950" : "bg-slate-800 text-slate-400"}`}>
                {counts[key]}
              </span>
            )}
          </button>
        ))}

        <div className="mt-3 border-y border-cyan-300/10 py-4">
          {!collapsed && <p className="text-[9px] font-extrabold tracking-[1.8px] text-teal-200/75 px-3 pb-2">CASH MANAGEMENT</p>}
          <button onClick={() => { setActive("cash-deductions"); setMobileOpen(false); }}
            title="Deduct Amount" aria-label="Deduct Amount"
            aria-current={active === "cash-deductions" ? "page" : undefined}
            className={`flex items-center gap-3 px-3 py-3 rounded-xl text-[13px] font-medium w-full text-left
              ${active === "cash-deductions" ? "bg-teal-400/15 text-teal-200 ring-1 ring-inset ring-teal-300/20" : "text-slate-400 hover:bg-teal-300/[0.08] hover:text-white"}`}>
            <BanknoteArrowDown size={18} className="shrink-0" />
            {!collapsed && <span>Deduct Amount</span>}
          </button>
        </div>

        {/* ── CONSUMER MANAGEMENT ── */}
        {!collapsed && <p className="text-[9px] font-extrabold tracking-[1.8px] text-teal-200/75 px-3 pb-2 mt-4">CONSUMER MANAGEMENT</p>}

        <button onClick={() => setConsumerOpen(!consumerOpen)}
          title={collapsed ? "Consumer" : ""}
          className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13.5px] font-medium transition-all w-full text-left whitespace-nowrap overflow-hidden
            ${isConsumerActive ? "bg-teal-400/15 text-teal-200 border border-cyan-300/20" : "text-slate-400 hover:bg-teal-300/[0.08] hover:text-white"}`}>
          <span className="flex-shrink-0 w-5 flex items-center"><Users size={18} /></span>
          {!collapsed && <span className="flex-1">Consumer</span>}
          {!collapsed && (
            <ChevronDown size={14} className={`transition-transform duration-200 ${consumerOpen ? "rotate-180" : ""}`} />
          )}
        </button>

        {!collapsed && consumerOpen && (
          <div className="flex flex-col gap-1.5 ml-3 pl-3 border-l border-cyan-300/10">
            {consumerChildren.map(({ id, label, icon: Icon }) => (
              <button key={id} onClick={() => { setActive(id); setMobileOpen(false); }}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] font-medium transition-all w-full text-left
                  ${active === id ? "bg-teal-400/15 text-teal-200" : "text-slate-400 hover:bg-teal-300/[0.08] hover:text-white"}`}>
                <Icon size={15} className="flex-shrink-0" />
                <span className="flex-1">{label}</span>
              </button>
            ))}
          </div>
        )}

        {/* ── ACCOUNT MANAGEMENT ── */}
        {!collapsed && <p className="text-[9px] font-extrabold tracking-[1.8px] text-teal-200/75 px-3 pb-2 mt-4">ACCOUNT MANAGEMENT</p>}

        <button onClick={() => setAccountOpen(!accountOpen)}
          title={collapsed ? "Accounts" : ""}
          className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13.5px] font-medium transition-all w-full text-left whitespace-nowrap overflow-hidden
            ${isAccountActive ? "bg-teal-400/15 text-teal-200 border border-cyan-300/20" : "text-slate-400 hover:bg-teal-300/[0.08] hover:text-white"}`}>
          <span className="flex-shrink-0 w-5 flex items-center"><Wallet size={18} /></span>
          {!collapsed && <span className="flex-1">Accounts</span>}
          {!collapsed && (
            <ChevronDown size={14} className={`transition-transform duration-200 ${accountOpen ? "rotate-180" : ""}`} />
          )}
        </button>

        {!collapsed && accountOpen && (
          <div className="flex flex-col gap-1.5 ml-3 pl-3 border-l border-cyan-300/10">
            {accountChildren.map(({ id, label, icon: Icon }) => (
              <button key={id} onClick={() => { setActive(id); setMobileOpen(false); }}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] font-medium transition-all w-full text-left
                  ${active === id ? "bg-teal-400/15 text-teal-200" : "text-slate-400 hover:bg-teal-300/[0.08] hover:text-white"}`}>
                <Icon size={15} className="flex-shrink-0" />
                <span className="flex-1">{label}</span>
              </button>
            ))}
          </div>
        )}

        {/* ── RENUWAL DEPOSIT ── */}
        {!collapsed && <p className="text-[9px] font-extrabold tracking-[1.8px] text-teal-200/75 px-3 pb-2 mt-4">RENUWAL DEPOSIT</p>}

        <button onClick={() => setRenewalOpen(!renewalOpen)}
          title={collapsed ? "Renewal" : ""}
          className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13.5px] font-medium transition-all w-full text-left whitespace-nowrap overflow-hidden
            ${isRenewalActive ? "bg-teal-400/15 text-teal-200 border border-cyan-300/20" : "text-slate-400 hover:bg-teal-300/[0.08] hover:text-white"}`}>
          <span className="flex-shrink-0 w-5 flex items-center"><RefreshCw size={18} /></span>
          {!collapsed && <span className="flex-1">Renewal</span>}
          {!collapsed && (
            <ChevronDown size={14} className={`transition-transform duration-200 ${renewalOpen ? "rotate-180" : ""}`} />
          )}
        </button>

        {!collapsed && renewalOpen && (
          <div className="flex flex-col gap-1.5 ml-3 pl-3 border-l border-cyan-300/10">
            {renewalChildren.map(({ id, label, icon: Icon }) => (
              <button key={id} onClick={() => { setActive(id); setMobileOpen(false); }}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] font-medium transition-all w-full text-left
                  ${active === id ? "bg-teal-400/15 text-teal-200" : "text-slate-400 hover:bg-teal-300/[0.08] hover:text-white"}`}>
                <Icon size={15} className="flex-shrink-0" />
                <span className="flex-1">{label}</span>
              </button>
            ))}
          </div>
        )}

        {/* ── TRANSACTIONS ── ✅ DONO EK SAATH */}
        {!collapsed && <p className="text-[9px] font-extrabold tracking-[1.8px] text-teal-200/75 px-3 pb-2 mt-4">TRANSACTIONS</p>}

        <button onClick={() => setTransactionOpen(!transactionOpen)}
          title={collapsed ? "Transactions" : ""}
          className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13.5px] font-medium transition-all w-full text-left whitespace-nowrap overflow-hidden
            ${isTransactionActive ? "bg-teal-400/15 text-teal-200 border border-cyan-300/20" : "text-slate-400 hover:bg-teal-300/[0.08] hover:text-white"}`}>
          <span className="flex-shrink-0 w-5 flex items-center"><ArrowRightLeft size={18} /></span>
          {!collapsed && <span className="flex-1">Transactions</span>}
          {!collapsed && (
            <ChevronDown size={14} className={`transition-transform duration-200 ${transactionOpen ? "rotate-180" : ""}`} />
          )}
        </button>

        {!collapsed && transactionOpen && (
          <div className="flex flex-col gap-1.5 ml-3 pl-3 border-l border-cyan-300/10">
            {transactionChildren.map(({ id, label, icon: Icon }) => (
              <button key={id} onClick={() => { setActive(id); setMobileOpen(false); }}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] font-medium transition-all w-full text-left
                  ${active === id ? "bg-teal-400/15 text-teal-200" : "text-slate-400 hover:bg-teal-300/[0.08] hover:text-white"}`}>
                <Icon size={15} className="flex-shrink-0" />
                <span className="flex-1">{label}</span>
              </button>
            ))}
          </div>
        )}

        {/* ── USER MANAGEMENT ── */}
        {!collapsed && <p className="text-[9px] font-extrabold tracking-[1.8px] text-teal-200/75 px-3 pb-2 mt-4">USER MANAGEMENT</p>}

        <button onClick={() => setUserOpen(!userOpen)}
          title={collapsed ? "Users" : ""}
          className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13.5px] font-medium transition-all w-full text-left whitespace-nowrap overflow-hidden
            ${isUserActive ? "bg-teal-400/15 text-teal-200 border border-cyan-300/20" : "text-slate-400 hover:bg-teal-300/[0.08] hover:text-white"}`}>
          <span className="flex-shrink-0 w-5 flex items-center"><UserCheck size={18} /></span>
          {!collapsed && <span className="flex-1">Users</span>}
          {!collapsed && (
            <ChevronDown size={14} className={`transition-transform duration-200 ${userOpen ? "rotate-180" : ""}`} />
          )}
        </button>

        {!collapsed && userOpen && (
          <div className="flex flex-col gap-1.5 ml-3 pl-3 border-l border-cyan-300/10">
            {userChildren.map(({ id, label, icon: Icon }) => (
              <button key={id} onClick={() => { setActive(id); setMobileOpen(false); }}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] font-medium transition-all w-full text-left
                  ${active === id ? "bg-teal-400/15 text-teal-200" : "text-slate-400 hover:bg-teal-300/[0.08] hover:text-white"}`}>
                <Icon size={15} className="flex-shrink-0" />
                <span className="flex-1">{label}</span>
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Logout */}
      <div className="px-2.5 py-3 border-t border-cyan-300/10">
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