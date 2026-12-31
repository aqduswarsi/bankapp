import { brandName, brandFirst, brandLast } from '../brand';
import { useState } from 'react';
import {
  LayoutDashboard, Wallet, CreditCard, ArrowLeftRight,
  PiggyBank, BarChart3, Settings, LogOut, ChevronLeft,
  Bell, Search, ChevronDown, TrendingUp, TrendingDown,
  ArrowDownLeft, ArrowUpRight, Send, Download, Plus,
  RefreshCw, Eye, EyeOff, Shield, Zap, CheckCircle,
  FileText, Menu, Lock, User
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar
} from 'recharts';

// ── DATA ─────────────────────────────────────────
const spendData = [
  { m:'Jan', income:42000, expense:28000 },
  { m:'Feb', income:51000, expense:32000 },
  { m:'Mar', income:48000, expense:26000 },
  { m:'Apr', income:62000, expense:39000 },
  { m:'May', income:56000, expense:31000 },
  { m:'Jun', income:71000, expense:42000 },
];
const pieData = [
  { name:'Shopping', value:35, color:'#2979ff' },
  { name:'Food',     value:25, color:'#00e5a0' },
  { name:'Transport',value:20, color:'#ffb74d' },
  { name:'Bills',    value:20, color:'#ff4c6a' },
];
const txns = [
  { id:1, name:'Salary Credit',      cat:'Income',        amt:52000,  date:'Today, 9:00 AM',   icon:'💼', cr:true  },
  { id:2, name:'Swiggy',             cat:'Food',          amt:450,    date:'Today, 1:30 PM',   icon:'🍔', cr:false },
  { id:3, name:'Amazon',             cat:'Shopping',      amt:2499,   date:'Yesterday',         icon:'📦', cr:false },
  { id:4, name:'HDFC Bank Transfer', cat:'Transfer',      amt:8000,   date:'Jun 22',            icon:'💸', cr:true  },
  { id:5, name:'Netflix',            cat:'Entertainment', amt:499,    date:'Jun 21',            icon:'🎬', cr:false },
  { id:6, name:'Electricity Bill',   cat:'Utility',       amt:1200,   date:'Jun 20',            icon:'⚡', cr:false },
];
const navItems = [
  { id:'dashboard',    label:'Dashboard',   icon:LayoutDashboard },
  { id:'accounts',     label:'Accounts',    icon:Wallet          },
  { id:'cards',        label:'My Cards',    icon:CreditCard      },
  { id:'transfers',    label:'Transfer',    icon:ArrowLeftRight  },
  { id:'savings',      label:'Savings',     icon:PiggyBank       },
  { id:'analytics',    label:'Analytics',   icon:BarChart3       },
  { id:'settings',     label:'Settings',    icon:Settings        },
];

const fmt = n => `₹${n.toLocaleString('en-IN')}`;

const ChartTip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-[#0e1c32] border border-blue-500/20 rounded-xl px-4 py-3 text-xs text-white shadow-xl">
      <p className="text-slate-500 font-bold mb-1.5">{label}</p>
      {payload.map((e,i) => <p key={i} style={{color:e.color}}>{e.name==='income'?'Income':'Expense'}: {fmt(e.value)}</p>)}
    </div>
  );
};

// ── SIDEBAR ───────────────────────────────────────
function Sidebar({ active, setActive, collapsed, setCollapsed, user, onLogout, mobileOpen, setMobileOpen }) {
  const sidebarContent = (
    <aside className={`flex flex-col h-full transition-all duration-300
      bg-gradient-to-b from-[#060e1c] via-[#08122a] to-[#050d1a] border-r border-blue-500/10
      ${collapsed ? 'w-[72px]' : 'w-[260px]'}`}>

      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-blue-500/10 min-h-[72px] relative group">
        <div className="w-11 h-11 rounded-xl bg-gradient-brand flex items-center justify-center font-display font-black text-white text-xl flex-shrink-0 shadow-blue animate-glow">G</div>
        {!collapsed && (
          <div className="overflow-hidden">
            <p className="font-display font-extrabold text-white text-[18px] leading-none whitespace-nowrap">
              {brandFirst} <span className="gradient-text">{brandLast}</span>
            </p>
            <p className="text-[8px] font-bold tracking-[2px] text-slate-600 mt-0.5">DIGITAL BANKING</p>
          </div>
        )}
        <button onClick={() => setCollapsed(!collapsed)}
          className="hidden md:flex absolute -right-px top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-[#122040] border border-blue-500/20 items-center justify-center text-slate-500 hover:bg-blue-500 hover:text-white transition-all opacity-0 group-hover:opacity-100">
          <ChevronLeft size={12} className={`transition-transform duration-300 ${collapsed?'rotate-180':''}`}/>
        </button>
      </div>

      {/* User */}
      {!collapsed && (
        <div className="mx-3 mt-3 px-3 py-3 rounded-xl bg-blue-500/6 border border-blue-500/12 flex items-center gap-2.5 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-brand"/>
          <div className="w-10 h-10 rounded-full bg-gradient-brand flex items-center justify-center font-bold text-sm text-white flex-shrink-0">
            {user?.name?.split(' ').map(n=>n[0]).join('')}
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-semibold text-white truncate">{user?.name}</p>
            <p className="text-[10px] text-slate-500 font-mono truncate">{user?.accountNo}</p>
          </div>
          <div className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_6px_#00e5a0] flex-shrink-0" style={{animation:'pulse-dot 2s ease-in-out infinite'}}/>
        </div>
      )}

      {/* Nav */}
      <nav className="flex-1 px-2.5 pt-4 flex flex-col gap-0.5 overflow-y-auto">
        {!collapsed && <p className="text-[9px] font-extrabold tracking-[1.8px] text-slate-600 px-3 pb-2">MAIN MENU</p>}
        {navItems.map(({ id, label, icon: Icon }) => (
          <button key={id} onClick={() => { setActive(id); setMobileOpen(false); }} title={collapsed?label:''}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13.5px] font-medium transition-all w-full text-left whitespace-nowrap overflow-hidden
              ${active===id
                ? 'bg-blue-500/14 text-blue-300 border border-blue-500/20'
                : 'text-slate-400 hover:bg-blue-500/8 hover:text-white'
              }`}>
            <span className="flex-shrink-0 w-5 flex items-center"><Icon size={18}/></span>
            {!collapsed && <span className="flex-1">{label}</span>}
            {active===id && !collapsed && <span className="w-1.5 h-1.5 rounded-full bg-blue-400 shadow-[0_0_6px_#2979ff] flex-shrink-0"/>}
          </button>
        ))}
      </nav>

      {/* Logout */}
      <div className="px-2.5 py-3 border-t border-blue-500/10">
        <button onClick={onLogout} title={collapsed?'Logout':''}
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13.5px] font-medium text-red-400/70 hover:bg-red-500/8 hover:text-red-400 transition-all w-full">
          <LogOut size={18} className="flex-shrink-0"/>
          {!collapsed && 'Logout'}
        </button>
      </div>
    </aside>
  );

  return (
    <>
      {/* Desktop fixed sidebar */}
      <div className={`hidden md:flex fixed left-0 top-0 h-screen z-50 transition-all duration-300 ${collapsed ? 'w-[72px]' : 'w-[260px]'}`}>
        {sidebarContent}
      </div>
      {/* Mobile slide-over */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <div className="relative flex h-full w-[260px]">{sidebarContent}</div>
        </div>
      )}
    </>
  );
}

// ── TOPBAR ────────────────────────────────────────
const pageMeta = {
  dashboard:    { title:'Dashboard',         sub:'Welcome back! 👋' },
  accounts:     { title:'Accounts',          sub:'Manage your bank accounts' },
  cards:        { title:'My Cards',          sub:'View and manage your cards' },
  transfers:    { title:'Fund Transfer',     sub:'Send money via IMPS/NEFT/RTGS' },
  savings:      { title:'Savings Goals',     sub:'Track your savings goals' },
  analytics:    { title:'Analytics',         sub:'Your financial insights' },
  settings:     { title:'Settings',          sub:'Account preferences' },
  'open-account':{ title:'Open Account',    sub:'Apply for a new account' },
};

function TopBar({ active, user, collapsed, setCollapsed, mobileOpen, setMobileOpen }) {
  const { title, sub } = pageMeta[active] || pageMeta.dashboard;
  return (
    <header className={`fixed top-0 right-0 z-40 h-[70px] flex items-center gap-3 sm:gap-5 px-4 sm:px-6 transition-all duration-300
      bg-[#04080f]/90 backdrop-blur-xl border-b border-blue-500/10
      ${collapsed ? 'md:left-[72px]' : 'md:left-[260px]'} left-0`}>

      {/* Mobile hamburger */}
      <button className="md:hidden p-2 rounded-lg bg-white/4 border border-blue-500/15 text-slate-400 hover:text-white transition-colors flex-shrink-0"
        onClick={() => setMobileOpen(!mobileOpen)}>
        <Menu size={18}/>
      </button>

      <div className="flex-shrink-0">
        <h1 className="font-display font-bold text-[16px] sm:text-[19px] text-white leading-none">{title}</h1>
        <p className="text-xs text-slate-500 mt-0.5 hidden sm:block">{sub}</p>
      </div>

      <div className="hidden sm:flex flex-1 max-w-[360px] mx-auto">
        <div className="relative w-full">
          <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none"/>
          <input type="text" placeholder="Search transactions, accounts..." className="w-full bg-white/4 border border-blue-500/15 rounded-full py-2 pl-9 pr-12 text-sm text-white placeholder-slate-600 outline-none focus:border-blue-400 focus:bg-blue-500/5 transition-all"/>
          <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[10px] text-slate-600 bg-white/5 px-1.5 py-0.5 rounded border border-white/10">⌘K</span>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0 ml-auto">
        <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
          <Shield size={12}/> Secure
        </div>
        <button className="relative w-8 sm:w-9 h-8 sm:h-9 rounded-xl bg-white/4 border border-blue-500/15 flex items-center justify-center text-slate-400 hover:text-white hover:border-blue-400 transition-all">
          <Bell size={16}/>
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500 border-2 border-[#04080f]"/>
        </button>
        <div className="flex items-center gap-2 px-2 py-1.5 rounded-full bg-white/4 border border-blue-500/15 hover:border-blue-400 cursor-pointer transition-all">
          <div className="w-7 sm:w-8 h-7 sm:h-8 rounded-full bg-gradient-brand flex items-center justify-center font-bold text-xs text-white">
            {user?.name?.split(' ').map(n=>n[0]).join('')}
          </div>
          <div className="hidden sm:block">
            <p className="text-xs font-semibold text-white leading-none">{user?.name?.split(' ')[0]}</p>
            <p className="text-[10px] text-blue-400 mt-0.5">Premium</p>
          </div>
          <ChevronDown size={12} className="text-slate-500 hidden sm:block"/>
        </div>
      </div>
    </header>
  );
}

// ── DASHBOARD ─────────────────────────────────────
function DashboardPage() {
  const [showBal, setShowBal] = useState(true);

  return (
    <div className="flex flex-col gap-6 animate-fade-up">

      {/* Stat Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
        {/* Main balance card */}
        <div className="xl:col-span-1 bg-gradient-main rounded-[18px] border border-white/10 p-6 shadow-blue animate-glow flex flex-col gap-4">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-white/65 mb-1.5">Total Balance</p>
              <div className="flex items-center gap-2.5">
                <p className="font-display font-black text-3xl text-white">{showBal ? '₹2,45,638' : '₹ ••••••'}</p>
                <button onClick={() => setShowBal(!showBal)} className="w-7 h-7 rounded-lg bg-white/15 flex items-center justify-center text-white hover:bg-white/25 transition-all">
                  {showBal ? <Eye size={14}/> : <EyeOff size={14}/>}
                </button>
              </div>
            </div>
            <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center"><Wallet size={20} className="text-white"/></div>
          </div>
          <div className="flex items-center gap-2 text-xs text-white/60">
            <TrendingUp size={13}/> <span className="text-emerald-400 font-bold">+8.2%</span> vs last month
          </div>
          <div className="pt-3 border-t border-white/10 flex justify-between items-center text-xs text-white/45 font-mono">
            <span>{brandName} •••• 4821</span><Shield size={12}/>
          </div>
        </div>

        {/* Small stat cards */}
        {[
          { label:'Monthly Income',  val:'₹71,200', icon:ArrowDownLeft, ic:'text-emerald-400', ibg:'bg-emerald-500/10', change:'+12.5%', up:true },
          { label:'Monthly Expense', val:'₹42,184', icon:ArrowUpRight,  ic:'text-red-400',     ibg:'bg-red-500/10',     change:'-3.1%', up:false },
          { label:'Savings Month',   val:'₹29,016', icon:Zap,           ic:'text-amber-400',   ibg:'bg-amber-500/10',   change:'+18%',  up:true },
        ].map(({ label, val, icon:Icon, ic, ibg, change, up }) => (
          <div key={label} className="bg-gradient-card border border-blue-500/12 rounded-[18px] p-6 hover:-translate-y-1 hover:border-blue-400/30 hover:shadow-glow transition-all flex flex-col gap-4">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-xs text-slate-500 mb-1.5">{label}</p>
                <p className="font-display font-bold text-2xl text-white">{val}</p>
              </div>
              <div className={`w-11 h-11 rounded-xl ${ibg} flex items-center justify-center`}><Icon size={20} className={ic}/></div>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              {up ? <TrendingUp size={12} className="text-emerald-400"/> : <TrendingDown size={12} className="text-red-400"/>}
              <span className={`font-bold ${up?'text-emerald-400':'text-red-400'}`}>{change}</span> vs last month
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label:'Send Money', icon:Send,       color:'text-blue-400',   bg:'bg-blue-500/15   border-blue-500/25'   },
          { label:'Add Money',  icon:Download,   color:'text-emerald-400',bg:'bg-emerald-500/15 border-emerald-500/25'},
          { label:'Pay Bills',  icon:Plus,       color:'text-amber-400',  bg:'bg-amber-500/15   border-amber-500/25'  },
          { label:'Recharge',   icon:RefreshCw,  color:'text-purple-400', bg:'bg-purple-500/15  border-purple-500/25' },
        ].map(({ label, icon:Icon, color, bg }) => (
          <button key={label} className="flex flex-col items-center gap-3 py-5 bg-gradient-card border border-blue-500/10 rounded-[16px] hover:-translate-y-1.5 hover:border-blue-400/30 hover:shadow-glow transition-all text-slate-400 hover:text-white">
            <div className={`w-12 h-12 rounded-xl ${bg} border flex items-center justify-center`}><Icon size={20} className={color}/></div>
            <span className="text-sm font-medium">{label}</span>
          </button>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <div className="xl:col-span-2 bg-gradient-card border border-blue-500/10 rounded-[18px] p-6">
          <div className="flex justify-between items-center mb-5">
            <div>
              <h3 className="font-semibold text-white text-base">Cash Flow</h3>
              <p className="text-xs text-slate-500 mt-0.5">Income vs Expenses — 2024</p>
            </div>
            <div className="flex gap-4 text-xs text-slate-400">
              <span><span className="inline-block w-2 h-2 rounded-full bg-blue-500 mr-1.5"/>Income</span>
              <span><span className="inline-block w-2 h-2 rounded-full bg-red-400 mr-1.5"/>Expense</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={spendData} margin={{top:5,right:5,bottom:0,left:-10}}>
              <defs>
                <linearGradient id="ig" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#2979ff" stopOpacity={.28}/>
                  <stop offset="95%" stopColor="#2979ff" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="eg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#ff4c6a" stopOpacity={.2}/>
                  <stop offset="95%" stopColor="#ff4c6a" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,.04)"/>
              <XAxis dataKey="m" tick={{fill:'#4a5568',fontSize:12}} axisLine={false} tickLine={false}/>
              <YAxis tick={{fill:'#4a5568',fontSize:12}} axisLine={false} tickLine={false}/>
              <Tooltip content={<ChartTip/>}/>
              <Area type="monotone" dataKey="income"  stroke="#2979ff" strokeWidth={2.5} fill="url(#ig)"/>
              <Area type="monotone" dataKey="expense" stroke="#ff4c6a" strokeWidth={2.5} fill="url(#eg)"/>
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-gradient-card border border-blue-500/10 rounded-[18px] p-6">
          <h3 className="font-semibold text-white text-base mb-0.5">Spending</h3>
          <p className="text-xs text-slate-500 mb-4">This month's breakdown</p>
          <ResponsiveContainer width="100%" height={145}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={42} outerRadius={65} paddingAngle={3} dataKey="value">
                {pieData.map((e,i) => <Cell key={i} fill={e.color}/>)}
              </Pie>
              <Tooltip formatter={v=>`${v}%`} contentStyle={{background:'#0e1c32',border:'1px solid rgba(33,150,243,.2)',borderRadius:8}}/>
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-col gap-2 mt-2">
            {pieData.map(({name,value,color}) => (
              <div key={name} className="flex items-center gap-2 text-xs">
                <span className="w-2 h-2 rounded-full flex-shrink-0" style={{background:color}}/>
                <span className="flex-1 text-slate-400">{name}</span>
                <span className="font-bold text-white">{value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        {/* Transactions */}
        <div className="xl:col-span-2 bg-gradient-card border border-blue-500/10 rounded-[18px] p-6">
          <div className="flex justify-between items-center mb-5">
            <h3 className="font-semibold text-white text-base">Recent Transactions</h3>
            <button className="text-xs text-blue-400 font-medium hover:text-blue-300 transition-colors">View All →</button>
          </div>
          <div className="flex flex-col gap-1">
            {txns.map((tx, i) => (
              <div key={tx.id} className="flex items-center gap-3.5 py-3 border-b border-white/4 last:border-0 hover:bg-white/2 rounded-xl px-2 -mx-2 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-white/6 flex items-center justify-center text-lg flex-shrink-0">{tx.icon}</div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white truncate">{tx.name}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{tx.cat} • {tx.date}</p>
                </div>
                <p className={`text-sm font-bold font-display flex-shrink-0 ${tx.cr?'text-emerald-400':'text-white'}`}>
                  {tx.cr?'+':'-'}{fmt(tx.amt)}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Side col */}
        <div className="flex flex-col gap-4">
          {/* Virtual card */}
          <div className="rounded-[20px] overflow-hidden shadow-[0_16px_50px_rgba(0,0,0,0.7)] animate-float">
            <div className="relative bg-gradient-to-br from-[#0d47a1] via-[#1565c0] to-[#0a2472] p-6 flex flex-col gap-4">
              <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-white/5"/>
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-display font-black text-[18px] text-white">{brandName}</p>
                  <p className="text-[9px] tracking-[2px] text-white/45 mt-0.5">DIGITAL BANKING</p>
                </div>
                <div className="w-9 h-7 rounded-md bg-gradient-to-br from-yellow-400 to-yellow-700 border border-white/15"/>
              </div>
              <p className="font-mono text-[14px] font-semibold text-white tracking-[3px]">4821  ••••  ••••  9312</p>
              <div className="flex justify-between items-end">
                <div><p className="text-[8px] tracking-[1.5px] text-white/40 mb-1">CARD HOLDER</p><p className="text-[11px] font-semibold text-white tracking-wide">USER</p></div>
                <div><p className="text-[8px] tracking-[1.5px] text-white/40 mb-1">EXPIRES</p><p className="text-[11px] font-semibold text-white">08/28</p></div>
                <p className="text-xl font-black italic text-white">VISA</p>
              </div>
            </div>
          </div>

          {/* Mini stats */}
          {[
            { label:'Active Cards',  val:'3',        color:'text-blue-400' },
            { label:'Pending Txns',  val:'2',        color:'text-amber-400'},
            { label:'Security Score',val:'Excellent ✓',color:'text-emerald-400'},
          ].map(({label,val,color}) => (
            <div key={label} className="bg-gradient-card border border-blue-500/10 rounded-[14px] px-5 py-4 flex items-center gap-4 hover:border-blue-400/25 transition-all">
              <div>
                <p className="text-xs text-slate-500">{label}</p>
                <p className={`text-base font-bold mt-0.5 ${color}`}>{val}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── PLACEHOLDER ───────────────────────────────────
function Placeholder({ title, icon: Icon }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4 text-center animate-fade-up">
      <Icon size={56} className="text-blue-500/30"/>
      <h2 className="font-display text-2xl font-bold text-white">{title}</h2>
      <p className="text-slate-500 text-sm">This section will be connected to the backend API.</p>
      <span className="px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs font-semibold">Coming in next phase</span>
    </div>
  );
}

// ── Contact Admin Placeholder ─────────────────────
function ContactAdminPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4 text-center animate-fade-up">
      <div className="w-20 h-20 rounded-full bg-blue-500/10 border-2 border-blue-500/25 flex items-center justify-center">
        <Lock size={36} className="text-blue-400"/>
      </div>
      <h2 className="font-display text-2xl font-bold text-white">Account Opening — Admin Only</h2>
      <p className="text-slate-500 text-sm max-w-sm leading-relaxed">
        New account opening requires admin approval. Please visit your nearest branch or contact customer care.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 mt-2">
        <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-500/8 border border-blue-500/20 text-blue-300 text-sm font-semibold">
          📞 1800-267-4567 (Toll Free)
        </div>
        <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-500/8 border border-blue-500/20 text-blue-300 text-sm font-semibold">
          ✉️ support@glbpay.in
        </div>
      </div>
    </div>
  );
}

// ── MAIN ──────────────────────────────────────────
export default function NetBanking({ user, onLogout }) {
  const [active, setActive]       = useState('dashboard');
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const renderPage = () => {
    switch(active) {
      case 'dashboard': return <DashboardPage/>;
      case 'accounts':  return <Placeholder title="Accounts"      icon={Wallet}/>;
      case 'cards':     return <Placeholder title="My Cards"      icon={CreditCard}/>;
      case 'transfers': return <Placeholder title="Fund Transfer" icon={ArrowLeftRight}/>;
      case 'savings':   return <Placeholder title="Savings Goals" icon={PiggyBank}/>;
      case 'analytics': return <Placeholder title="Analytics"     icon={BarChart3}/>;
      case 'settings':  return <Placeholder title="Settings"      icon={Settings}/>;
      default:          return <DashboardPage/>;
    }
  };

  return (
    <div className="min-h-screen bg-[#04080f]">
      {/* ambient blobs */}
      <div className="fixed -top-20 left-48 w-[450px] h-[450px] rounded-full bg-blue-700/8 blur-[130px] pointer-events-none z-0"/>
      <div className="fixed bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-emerald-500/5 blur-[120px] pointer-events-none z-0"/>

      <Sidebar
        active={active} setActive={setActive}
        collapsed={collapsed} setCollapsed={setCollapsed}
        user={user} onLogout={onLogout}
        mobileOpen={mobileOpen} setMobileOpen={setMobileOpen}
      />
      <TopBar
        active={active} user={user}
        collapsed={collapsed} setCollapsed={setCollapsed}
        mobileOpen={mobileOpen} setMobileOpen={setMobileOpen}
      />

      <main className={`transition-all duration-300 pt-[70px] min-h-screen relative z-10 ${collapsed ? 'md:ml-[72px]' : 'md:ml-[260px]'} ml-0`}>
        <div className="p-4 sm:p-6 md:p-8">
          {renderPage()}
        </div>
      </main>
    </div>
  );
}
