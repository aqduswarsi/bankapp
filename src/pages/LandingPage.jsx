import { useState, useRef, useEffect } from 'react';
import {
  Shield, Zap, Globe, Smartphone, CreditCard, TrendingUp,
  ChevronRight, Star, ArrowRight, Phone, Mail, MapPin,
  CheckCircle, Lock, BarChart2, Menu, X, ChevronDown,
  UserCog, ShieldCheck
} from 'lucide-react';
import Logo from '../components/Logo';


const features = [
  { icon: Shield,    title: 'Bank-Grade Security',  desc: '256-bit SSL encryption, 2FA, biometric login and real-time fraud detection protect every transaction.', color: 'text-blue-400',  bg: 'bg-blue-500/10 border-blue-500/20' },
  { icon: Zap,       title: 'Instant Transfers',    desc: 'Send money to any bank in India within seconds via IMPS, NEFT, and RTGS — 24×7, 365 days.',        color: 'text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/20' },
  { icon: CreditCard,title: 'Smart Cards',          desc: 'Virtual & physical debit/credit cards with customizable limits, rewards, and cashback offers.',      color: 'text-amber-400',   bg: 'bg-amber-500/10 border-amber-500/20' },
  { icon: BarChart2, title: 'Wealth Analytics',     desc: 'AI-powered spending insights, investment tracking, and personalized financial planning tools.',       color: 'text-purple-400',  bg: 'bg-purple-500/10 border-purple-500/20' },
  { icon: Smartphone,title: 'Mobile Banking',       desc: 'Full-featured mobile app for iOS and Android with UPI, bill payments, and investment in one tap.',   color: 'text-rose-400',    bg: 'bg-rose-500/10 border-rose-500/20' },
  { icon: Globe,     title: 'Global Access',        desc: 'Use your GLB Pay card in 195+ countries. Multi-currency accounts with zero forex markup.',           color: 'text-sky-400',     bg: 'bg-sky-500/10 border-sky-500/20' },
];

const stats = [
  { val: '2M+',    label: 'Happy Customers' },
  { val: '₹500Cr+',label: 'Daily Transactions' },
  { val: '99.99%', label: 'Uptime SLA' },
  { val: '195+',   label: 'Countries Served' },
];

const accounts = [
  {
    name: 'Savings Account', badge: 'Most Popular', badgeClass: 'text-blue-300 bg-blue-500/15 border border-blue-500/30',
    rate: '7.2%', min: '₹0', highlight: false, cta: 'Open Free Account',
    features: ['Zero minimum balance', 'Free debit card', 'UPI & NEFT transfers', '24×7 customer support', 'Mobile & net banking', 'Auto-sweep FD'],
  },
  {
    name: 'Premium Savings', badge: 'Best Returns', badgeClass: 'text-emerald-300 bg-emerald-500/15 border border-emerald-500/30',
    rate: '8.5%', min: '₹25,000', highlight: true, cta: 'Open Premium Account',
    features: ['Higher interest rate', 'Premium metal debit card', 'Priority banking', 'Dedicated RM', 'Free DD/PO', 'Airport lounge access'],
  },
  {
    name: 'Current Account', badge: 'For Business', badgeClass: 'text-amber-300 bg-amber-500/15 border border-amber-500/30',
    rate: '3.5%', min: '₹10,000', highlight: false, cta: 'Open Business Account',
    features: ['High transaction limit', 'Bulk payment facility', 'GST filing integration', 'Business debit card', 'Overdraft facility', 'Trade services'],
  },
];

const testimonials = [
  { name: 'Priya Sharma', role: 'IT Professional, Bengaluru', text: 'GLB Pay has transformed how I manage money. The instant transfers and analytics are outstanding!', rating: 5, av: 'PS' },
  { name: 'Rajesh Kumar', role: 'Business Owner, Mumbai',     text: 'Best business banking experience. The relationship manager is always available and the app is super intuitive.', rating: 5, av: 'RK' },
  { name: 'Aisha Siddiqui',role: 'Freelancer, Hyderabad',    text: 'Zero balance account with all premium features? GLB Pay is a game changer for freelancers like me!', rating: 5, av: 'AS' },
];

const faqs = [
  { q: 'How long does it take to open an account?',    a: 'Your account is activated within 24 hours of submitting all KYC documents. Video KYC takes just 5 minutes.' },
  { q: 'Is my money safe with GLB Pay?',               a: 'Yes. GLB Pay is RBI regulated and all deposits are insured by DICGC up to ₹5 lakhs per depositor.' },
  { q: 'What documents are required?',                  a: 'You need Aadhaar card, PAN card, a passport-size photo, and signature. Everything is done digitally.' },
  { q: 'Are there any hidden charges?',                  a: 'No hidden charges! Our savings accounts have zero maintenance fees. All charges are clearly disclosed upfront.' },
];

// ── Account Blocked Modal ─────────────────────────
function AccountBlockedModal({ onClose }) {
  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
      <div className="relative bg-[#0a1222] border border-blue-500/20 rounded-[24px] w-full max-w-md shadow-[0_32px_100px_rgba(0,0,0,0.9)] overflow-hidden text-center"
        onClick={e => e.stopPropagation()}>
        <div className="bg-gradient-to-b from-blue-900/20 to-transparent border-b border-blue-500/10 px-8 py-7">
          <div className="w-16 h-16 rounded-full bg-blue-500/15 border-2 border-blue-400/30 flex items-center justify-center mx-auto mb-4">
            <Lock size={28} className="text-blue-400" />
          </div>
          <h2 className="font-display text-xl font-black text-white mb-1">Account Opening</h2>
          <p className="text-sm text-blue-300/70">Visit Branch or Contact Us</p>
        </div>
        <div className="px-8 py-6">
          <p className="text-slate-400 text-sm leading-relaxed mb-4">
            Online account opening is currently processed through our branch network. Please visit your nearest GLB Pay branch or call our customer care to open an account.
          </p>
          <div className="flex flex-col gap-3 mb-6">
            <div className="flex items-center gap-3 p-3 bg-blue-500/6 border border-blue-500/15 rounded-xl text-left">
              <Phone size={16} className="text-blue-400 flex-shrink-0" />
              <div>
                <p className="text-xs text-slate-500">Customer Care</p>
                <p className="text-sm font-semibold text-white">1800-267-4567</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-blue-500/6 border border-blue-500/15 rounded-xl text-left">
              <Mail size={16} className="text-blue-400 flex-shrink-0" />
              <div>
                <p className="text-xs text-slate-500">Email</p>
                <p className="text-sm font-semibold text-white">support@glbpay.in</p>
              </div>
            </div>
          </div>
          <button onClick={onClose}
            className="w-full py-3 bg-gradient-brand text-white font-bold rounded-xl hover:-translate-y-0.5 transition-all text-sm">
            Got It
          </button>
        </div>
      </div>
    </div>
  );
}

export default function LandingPage({ onAdminLogin, onAgentLogin, onConsumerLogin, onOpenAccount, onOpenAccountBlocked, onDismissBlocked }) {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);
  const [showBlockedModal, setShowBlockedModal] = useState(false);
  const [loginDropdown, setLoginDropdown] = useState(false);
  const loginDropdownRef = useRef(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (loginDropdownRef.current && !loginDropdownRef.current.contains(e.target)) {
        setLoginDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleOpenAccount = () => {
    setShowBlockedModal(true);
    if (onOpenAccount) onOpenAccount();
  };

  const handleDismiss = () => {
    setShowBlockedModal(false);
    if (onDismissBlocked) onDismissBlocked();
  };

  return (
    <div className="min-h-screen bg-[#04080f] text-white overflow-x-hidden">

      {/* ── Blocked Modal ── */}
      {(showBlockedModal || onOpenAccountBlocked) && (
        <AccountBlockedModal onClose={handleDismiss} />
      )}

      {/* ── NAVBAR ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#04080f]/90 backdrop-blur-xl border-b border-blue-500/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-[70px] flex items-center gap-4 sm:gap-8">
          <Logo />
          <div className="hidden md:flex items-center gap-7 flex-1 justify-center">
            {['Features','Accounts','About','Contact'].map(l => (
              <a key={l} href={`#${l.toLowerCase()}`} className="text-sm font-medium text-slate-400 hover:text-white transition-colors">{l}</a>
            ))}
          </div>
          <div className="hidden md:flex items-center gap-3 flex-shrink-0">
            {/* Login Dropdown */}
            <div className="relative" ref={loginDropdownRef}>
              <button
                onClick={() => setLoginDropdown(!loginDropdown)}
                className="flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-slate-300 hover:text-white hover:bg-white/5 rounded-xl transition-all"
              >
                Login
                <ChevronDown size={14} className={`transition-transform duration-200 ${loginDropdown ? 'rotate-180' : ''}`} />
              </button>
              {loginDropdown && (
                <div className="absolute right-0 top-full mt-2 w-56 bg-[#0a1222] border border-blue-500/20 rounded-2xl shadow-[0_16px_48px_rgba(0,0,0,0.8)] overflow-hidden z-50 animate-fade-in">
                  <div className="p-1.5 flex flex-col gap-0.5">
                    <button
                      onClick={() => { setLoginDropdown(false); if (onConsumerLogin) onConsumerLogin(); }}
                      className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-semibold text-slate-300 hover:text-white hover:bg-[#E63946]/10 transition-all text-left group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-[#E63946]/10 border border-[#E63946]/20 flex items-center justify-center flex-shrink-0 group-hover:bg-[#E63946]/20 transition-all">
                        <UserCog size={15} className="text-[#E63946]" />
                      </div>
                      <div>
                        <p className="text-white text-sm font-bold">Consumer Login</p>
                        <p className="text-slate-500 text-[11px] font-normal">Consumer Banking</p>
                      </div>
                    </button>
                    <button
                      onClick={() => { setLoginDropdown(false); if (onAgentLogin) onAgentLogin(); }}
                      className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-semibold text-slate-300 hover:text-white hover:bg-emerald-500/10 transition-all text-left group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center flex-shrink-0 group-hover:bg-emerald-500/20 transition-all">
                        <UserCog size={15} className="text-emerald-400" />
                      </div>
                      <div>
                        <p className="text-white text-sm font-bold">Agent Login</p>
                        <p className="text-slate-500 text-[11px] font-normal">Agent Portal</p>
                      </div>
                    </button>
                    <button
                      onClick={() => { setLoginDropdown(false); if (onAdminLogin) onAdminLogin(); }}
                      className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-semibold text-slate-300 hover:text-white hover:bg-blue-500/10 transition-all text-left group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-500/20 transition-all">
                        <ShieldCheck size={15} className="text-blue-400" />
                      </div>
                      <div>
                        <p className="text-white text-sm font-bold">Admin Login</p>
                        <p className="text-slate-500 text-[11px] font-normal">Super Admin Portal</p>
                      </div>
                    </button>
                  </div>
                  <div className="px-4 py-2.5 border-t border-white/5 text-[10px] text-slate-600 flex items-center gap-1.5">
                    <Lock size={9} /> 256-bit SSL Secured
                  </div>
                </div>
              )}
            </div>
            <button onClick={handleOpenAccount} className="px-4 py-2 text-sm font-semibold bg-gradient-brand text-white rounded-xl shadow-blue hover:-translate-y-0.5 hover:shadow-lg transition-all">Open Account</button>
          </div>
          <button className="md:hidden text-white ml-auto" onClick={() => setMobileMenu(!mobileMenu)}>
            {mobileMenu ? <X size={22}/> : <Menu size={22}/>}
          </button>
        </div>
        {mobileMenu && (
          <div className="md:hidden border-t border-blue-500/10 px-4 py-4 flex flex-col gap-3 bg-[#04080f]">
            {['Features','Accounts','About','Contact'].map(l => (
              <a key={l} href={`#${l.toLowerCase()}`} className="text-slate-300 py-2 border-b border-white/5" onClick={() => setMobileMenu(false)}>{l}</a>
            ))}
            <div className="mt-1 flex flex-col gap-2">
              <p className="text-xs text-slate-500 font-semibold tracking-wider uppercase px-1">Login As</p>
              <button
                onClick={() => { setMobileMenu(false); if (onConsumerLogin) onConsumerLogin(); }}
                className="w-full py-3 flex items-center justify-center gap-2 border border-[#E63946]/30 text-[#E63946] font-semibold rounded-xl hover:bg-[#E63946]/10 transition-all"
              >
                <UserCog size={16} /> Consumer Login
              </button>
              <button
                onClick={() => { setMobileMenu(false); if (onAgentLogin) onAgentLogin(); }}
                className="w-full py-3 flex items-center justify-center gap-2 border border-emerald-500/25 text-emerald-300 font-semibold rounded-xl hover:bg-emerald-500/10 transition-all"
              >
                <UserCog size={16} /> Agent Login
              </button>
              <button
                onClick={() => { setMobileMenu(false); if (onAdminLogin) onAdminLogin(); }}
                className="w-full py-3 flex items-center justify-center gap-2 border border-blue-500/25 text-blue-300 font-semibold rounded-xl hover:bg-blue-500/10 transition-all"
              >
                <ShieldCheck size={16} /> Admin Login
              </button>
            </div>
            <button onClick={() => { setMobileMenu(false); handleOpenAccount(); }} className="w-full py-3 bg-gradient-brand text-white font-semibold rounded-xl">Open Account</button>
          </div>
        )}
      </nav>

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center pt-[70px]">
        <div className="absolute -top-20 -left-16 w-[500px] h-[500px] rounded-full bg-blue-700/10 blur-[130px] pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-emerald-500/6 blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 flex items-center gap-10 lg:gap-16 flex-wrap">
          <div className="flex-1 min-w-[280px] max-w-[560px]">
            <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/25 text-blue-300 text-xs font-semibold tracking-wide mb-5 sm:mb-6">
              <Shield size={13}/> RBI Regulated • DICGC Insured
            </div>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-black leading-[1.1] mb-4 sm:mb-5">
              India's Most Trusted<br />
              <span className="gradient-text">Digital Bank</span>
            </h1>
            <p className="text-slate-400 text-base sm:text-lg leading-relaxed mb-6 sm:mb-8">
              Open a zero-balance savings account in 5 minutes. Enjoy 8.5% interest, instant transfers,
              smart cards, and AI-powered wealth management — all in one secure platform.
            </p>
            <div className="flex gap-3 sm:gap-4 flex-wrap mb-6 sm:mb-7">
              <button onClick={handleOpenAccount} className="flex items-center gap-2 px-5 sm:px-7 py-3 sm:py-4 bg-gradient-brand text-white font-bold text-sm sm:text-base rounded-2xl shadow-blue hover:-translate-y-1 hover:shadow-xl transition-all">
                Open Account Free <ArrowRight size={18}/>
              </button>
              <button onClick={onAdminLogin} className="flex items-center gap-2 px-4 sm:px-6 py-3 sm:py-4 border border-blue-500/25 text-blue-300 font-semibold rounded-2xl hover:bg-blue-500/8 transition-all text-sm sm:text-base">
                Net Banking Login <ChevronRight size={16}/>
              </button>
            </div>
            <div className="flex flex-wrap gap-4 sm:gap-5">
              {['Zero hidden charges','5-minute onboarding','24×7 support'].map(t => (
                <div key={t} className="flex items-center gap-2 text-xs sm:text-sm text-slate-400 font-medium">
                  <CheckCircle size={14} className="text-emerald-400 flex-shrink-0"/> {t}
                </div>
              ))}
            </div>
          </div>

          {/* Hero Card Visual — hidden on small screens */}
          <div className="hidden lg:flex flex-shrink-0 relative w-[360px] h-[380px] items-center justify-center">
            <div className="absolute top-4 -right-4 flex items-center gap-2.5 bg-[#0e1c32]/95 backdrop-blur border border-blue-500/20 rounded-xl px-3.5 py-2.5 shadow-card animate-float" style={{animationDelay:'.5s'}}>
              <TrendingUp size={17} className="text-emerald-400"/><div><p className="text-sm font-extrabold font-display text-white">+8.5% p.a.</p><p className="text-[10px] text-slate-500">Interest Rate</p></div>
            </div>
            <div className="absolute bottom-20 -left-8 flex items-center gap-2.5 bg-[#0e1c32]/95 backdrop-blur border border-blue-500/20 rounded-xl px-3.5 py-2.5 shadow-card animate-float" style={{animationDelay:'1s'}}>
              <Shield size={17} className="text-blue-400"/><div><p className="text-sm font-extrabold font-display text-white">₹5 Lakh</p><p className="text-[10px] text-slate-500">DICGC Insured</p></div>
            </div>
            <div className="absolute bottom-4 -right-2 flex items-center gap-2.5 bg-[#0e1c32]/95 backdrop-blur border border-blue-500/20 rounded-xl px-3.5 py-2.5 shadow-card animate-float" style={{animationDelay:'1.5s'}}>
              <Zap size={17} className="text-amber-400"/><div><p className="text-sm font-extrabold font-display text-white">Instant</p><p className="text-[10px] text-slate-500">Money Transfer</p></div>
            </div>
            <div className="w-[320px] rounded-[22px] overflow-hidden shadow-[0_24px_80px_rgba(0,0,0,0.75)] animate-float">
              <div className="relative bg-gradient-to-br from-[#0d47a1] via-[#1565c0] to-[#0a2472] p-7 flex flex-col gap-5">
                <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-white/5" />
                <div className="absolute -bottom-10 -left-5 w-40 h-40 rounded-full bg-white/3" />
                <div className="flex justify-between items-start">
                  <div><p className="font-display font-black text-[19px] text-white">GLB Pay</p><p className="text-[9px] tracking-[2px] text-white/50 mt-0.5">DIGITAL BANKING</p></div>
                  <div className="w-10 h-8 rounded-lg bg-gradient-to-br from-yellow-400 to-yellow-700 border border-white/15"/>
                </div>
                <p className="font-mono text-[15px] font-semibold text-white tracking-[3px]">4821  ••••  ••••  9312</p>
                <div className="flex justify-between items-end">
                  <div><p className="text-[9px] tracking-[1.5px] text-white/45 mb-1">CARD HOLDER</p><p className="text-[12px] font-semibold text-white tracking-wide">USER</p></div>
                  <div><p className="text-[9px] tracking-[1.5px] text-white/45 mb-1">EXPIRES</p><p className="text-[12px] font-semibold text-white">08/28</p></div>
                  <p className="text-[22px] font-black italic text-white">VISA</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <div className="bg-[#0b1424]/80 border-y border-blue-500/10">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4">
          {stats.map(({ val, label }, i) => (
            <div key={label} className={`py-6 sm:py-8 px-4 sm:px-6 text-center hover:bg-blue-500/5 transition-colors ${i < 3 ? 'border-r border-blue-500/10' : ''}`}>
              <p className="font-display text-2xl sm:text-4xl font-black gradient-text mb-1">{val}</p>
              <p className="text-xs sm:text-sm text-slate-500 font-medium">{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── FEATURES ── */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 max-w-7xl mx-auto" id="features">
        <div className="text-center mb-10 sm:mb-14">
          <span className="inline-block px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-[11px] font-extrabold tracking-[2px] mb-4">WHY CHOOSE US</span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight">Everything you need,<br /><span className="gradient-text">nothing you don't</span></h2>
          <p className="text-slate-400 mt-3 text-sm sm:text-base">Powerful banking features designed for modern India</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {features.map(({ icon: Icon, title, desc, color, bg }) => (
            <div key={title} className="bg-gradient-card rounded-[18px] border border-blue-500/10 p-5 sm:p-7 hover:-translate-y-1.5 hover:border-blue-400/30 hover:shadow-glow transition-all duration-300 group">
              <div className={`w-12 sm:w-14 h-12 sm:h-14 rounded-2xl border ${bg} flex items-center justify-center mb-4 sm:mb-5 group-hover:scale-110 transition-transform`}>
                <Icon size={22} className={color}/>
              </div>
              <h3 className="text-[15px] sm:text-[17px] font-bold text-white mb-2">{title}</h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── ACCOUNTS ── */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 bg-[#08101e]/60 border-y border-blue-500/10" id="accounts">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10 sm:mb-14">
            <span className="inline-block px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-[11px] font-extrabold tracking-[2px] mb-4">ACCOUNT TYPES</span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black leading-tight">Choose the right<br /><span className="gradient-text">account for you</span></h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6">
            {accounts.map((acc) => (
              <div key={acc.name} className={`relative rounded-[24px] p-6 sm:p-8 flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-2 ${
                acc.highlight
                  ? 'bg-gradient-card border-2 border-blue-400/40 shadow-[0_0_60px_rgba(41,121,255,0.15)]'
                  : 'bg-gradient-card border border-blue-500/10 hover:shadow-glow'
              }`}>
                {acc.highlight && <div className="absolute -top-14 -right-14 w-52 h-52 rounded-full bg-blue-500/15 blur-3xl pointer-events-none"/>}
                <span className={`inline-block self-start px-3 py-1 rounded-full text-[11px] font-bold tracking-wide mb-4 ${acc.badgeClass}`}>{acc.badge}</span>
                <h3 className="font-display text-xl sm:text-2xl font-extrabold text-white mb-3">{acc.name}</h3>
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="font-display text-4xl sm:text-5xl font-black gradient-text">{acc.rate}</span>
                  <span className="text-slate-400 text-sm">p.a. interest</span>
                </div>
                <p className="text-xs text-slate-500 mb-5 sm:mb-6">Min. Balance: <span className="text-slate-300 font-semibold">{acc.min}</span></p>
                <div className="flex flex-col gap-2 sm:gap-2.5 flex-1">
                  {acc.features.map(f => (
                    <div key={f} className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-400">
                      <CheckCircle size={13} className="text-emerald-400 flex-shrink-0"/>{f}
                    </div>
                  ))}
                </div>
                <button onClick={handleOpenAccount} className={`mt-5 sm:mt-6 w-full flex items-center justify-center gap-2 py-3 sm:py-3.5 rounded-xl font-semibold text-sm transition-all hover:-translate-y-0.5 ${
                  acc.highlight
                    ? 'bg-gradient-brand text-white shadow-blue hover:shadow-xl'
                    : 'border border-blue-500/25 text-blue-300 hover:bg-blue-500/8'
                }`}>
                  {acc.cta} <ArrowRight size={16}/>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-[11px] font-extrabold tracking-[2px] mb-4">HOW IT WORKS</span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black leading-tight">Open account in<br /><span className="gradient-text">3 simple steps</span></h2>
        </div>
        <div className="flex flex-col md:flex-row items-center justify-center gap-0">
          {[
            { n:'01', e:'📋', t:'Fill Application', d:'Enter your personal, address, and nominee details in our simple digital form.' },
            { n:'02', e:'🪪', t:'KYC Verification',  d:'Upload Aadhaar, PAN card and complete a quick video KYC in under 5 minutes.' },
            { n:'03', e:'✅', t:'Account Activated', d:'Your account is ready within 24 hours. Start banking with full net banking access.' },
          ].map((s, i) => (
            <div key={s.n} className="flex md:flex-row items-center w-full md:w-auto">
              <div className="flex flex-col items-center text-center max-w-[240px] sm:max-w-[260px] px-6 sm:px-8 mx-auto">
                <p className="font-display text-5xl sm:text-6xl font-black text-blue-500/15 leading-none mb-3">{s.n}</p>
                <p className="text-3xl sm:text-4xl mb-4">{s.e}</p>
                <h3 className="text-base sm:text-lg font-bold text-white mb-2">{s.t}</h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{s.d}</p>
              </div>
              {i < 2 && <ArrowRight size={20} className="text-slate-600 flex-shrink-0 hidden md:block"/>}
            </div>
          ))}
        </div>
        <div className="text-center mt-10 sm:mt-12">
          <button onClick={handleOpenAccount} className="inline-flex items-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 bg-gradient-brand text-white font-bold text-base sm:text-lg rounded-2xl shadow-blue hover:-translate-y-1 hover:shadow-xl transition-all">
            Get Started Now <ArrowRight size={20}/>
          </button>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 bg-[#08101e]/60 border-y border-blue-500/10" id="about">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10 sm:mb-14">
            <span className="inline-block px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-[11px] font-extrabold tracking-[2px] mb-4">TESTIMONIALS</span>
            <h2 className="font-display text-3xl sm:text-4xl font-black">Trusted by <span className="gradient-text">2 Million+</span> customers</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 sm:gap-6">
            {testimonials.map(({ name, role, text, rating, av }) => (
              <div key={name} className="bg-gradient-card border border-blue-500/10 rounded-[18px] p-5 sm:p-7 hover:-translate-y-1 hover:border-blue-400/25 transition-all">
                <div className="flex gap-1 mb-4">{Array.from({length:rating}).map((_,i) => <Star key={i} size={13} fill="#ffb74d" className="text-amber-400"/>)}</div>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-5 italic">"{text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 sm:w-10 h-9 sm:h-10 rounded-full bg-gradient-brand flex items-center justify-center font-bold text-xs text-white">{av}</div>
                  <div><p className="text-sm font-bold text-white">{name}</p><p className="text-xs text-slate-500">{role}</p></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECURITY ── */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 text-center">
        <div className="max-w-2xl mx-auto">
          <Lock size={40} className="text-blue-400 mx-auto mb-5 sm:mb-6 animate-float"/>
          <h2 className="font-display text-3xl sm:text-4xl font-black text-white mb-3 sm:mb-4">Your money is <span className="gradient-text">100% secure</span></h2>
          <p className="text-slate-400 text-sm sm:text-base">GLB Pay is regulated by the Reserve Bank of India. All deposits insured by DICGC up to ₹5 lakhs.</p>
          <div className="flex flex-wrap gap-2 sm:gap-3 justify-center mt-6 sm:mt-8">
            {['RBI Regulated','DICGC Insured','256-bit SSL','PCI DSS Level 1','ISO 27001','2FA Protected'].map(b => (
              <div key={b} className="flex items-center gap-2 px-3 sm:px-4 py-2 sm:py-2.5 rounded-full bg-blue-500/8 border border-blue-500/20 text-blue-300 text-xs sm:text-sm font-semibold">
                <Shield size={12}/>{b}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 bg-[#08101e]/60 border-y border-blue-500/10">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10 sm:mb-14">
            <span className="inline-block px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-[11px] font-extrabold tracking-[2px] mb-4">FAQ</span>
            <h2 className="font-display text-3xl sm:text-4xl font-black">Frequently asked <span className="gradient-text">questions</span></h2>
          </div>
          <div className="flex flex-col gap-3">
            {faqs.map(({ q, a }, i) => (
              <div key={i} className={`rounded-[14px] border overflow-hidden transition-all ${openFaq===i ? 'border-blue-400/30 bg-gradient-card' : 'border-blue-500/10 bg-gradient-card'}`}>
                <button className="w-full flex justify-between items-center px-5 sm:px-6 py-4 sm:py-5 text-left text-white font-semibold text-sm hover:text-blue-300 transition-colors gap-4" onClick={() => setOpenFaq(openFaq===i?null:i)}>
                  <span>{q}</span>
                  <ChevronDown size={18} className={`flex-shrink-0 transition-transform duration-300 ${openFaq===i?'rotate-180':''}`}/>
                </button>
                {openFaq===i && <p className="px-5 sm:px-6 pb-4 sm:pb-5 text-xs sm:text-sm text-slate-400 leading-relaxed">{a}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="relative py-20 sm:py-28 px-4 sm:px-6 text-center overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full bg-blue-700/8 blur-[130px] pointer-events-none"/>
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight mb-3 sm:mb-4">Ready for <span className="gradient-text">smarter banking?</span></h2>
        <p className="text-slate-400 text-base sm:text-lg">Join 2 million Indians who trust GLB Pay for their daily banking needs.</p>
        <div className="flex gap-3 sm:gap-4 justify-center mt-6 sm:mt-8 flex-wrap">
          <button onClick={handleOpenAccount} className="flex items-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 bg-gradient-brand text-white font-bold text-sm sm:text-base rounded-2xl shadow-blue hover:-translate-y-1 hover:shadow-xl transition-all">Open Free Account <ArrowRight size={18}/></button>
          <button onClick={onAdminLogin} className="flex items-center gap-2 px-5 sm:px-6 py-3.5 sm:py-4 border border-blue-500/25 text-blue-300 font-semibold rounded-2xl hover:bg-blue-500/8 transition-all text-sm sm:text-base">Login to Net Banking</button>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 bg-[#08101e]/60 border-t border-blue-500/10" id="contact">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10 sm:mb-12">
            <span className="inline-block px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-[11px] font-extrabold tracking-[2px] mb-4">CONTACT US</span>
            <h2 className="font-display text-3xl sm:text-4xl font-black">We're here to <span className="gradient-text">help</span></h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
            {[
              { icon: Phone, label:'Customer Care', val:'1800-267-4567', sub:'Toll Free • 24×7' },
              { icon: Mail,  label:'Email Support',  val:'support@glbpay.in', sub:'Response within 2 hours' },
              { icon: MapPin,label:'Head Office',    val:'GLB Pay Tower, BKC, Mumbai', sub:'Mon–Sat, 10 AM–6 PM' },
            ].map(({ icon:Icon, label, val, sub }) => (
              <div key={label} className="bg-gradient-card border border-blue-500/10 rounded-[18px] p-5 sm:p-7 text-center hover:-translate-y-1 hover:border-blue-400/25 transition-all">
                <div className="w-12 sm:w-14 h-12 sm:h-14 bg-blue-500/10 border border-blue-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4"><Icon size={20} className="text-blue-400"/></div>
                <p className="text-[10px] sm:text-[11px] font-extrabold tracking-wider text-slate-500 uppercase mb-2">{label}</p>
                <p className="text-sm sm:text-base font-semibold text-white mb-1">{val}</p>
                <p className="text-xs text-slate-500">{sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-[#030609] border-t border-blue-500/10 px-4 sm:px-6 pt-10 sm:pt-14 pb-6 sm:pb-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 mb-10 sm:mb-12">
            <div className="col-span-2 sm:col-span-2 lg:col-span-1">
              <Logo/>
              <p className="text-xs sm:text-sm text-slate-500 mt-4 leading-relaxed">India's most trusted digital bank. Secure, fast, and built for every Indian.</p>
              <div className="flex gap-2 mt-4 sm:mt-5 flex-wrap">
                {['RBI Regulated','DICGC Insured','PCI DSS'].map(b => (
                  <span key={b} className="px-2.5 py-1 rounded-full bg-blue-500/10 text-blue-400 text-[10px] sm:text-[11px] font-semibold border border-blue-500/20">{b}</span>
                ))}
              </div>
            </div>
            {[
              { title:'Products', links:['Savings Account','Current Account','Fixed Deposit','Credit Cards','Personal Loans','Mutual Funds'] },
              { title:'Company',  links:['About Us','Careers','Press','Blog','Investor Relations','CSR'] },
              { title:'Support',  links:['Help Center','Contact Us','Privacy Policy','Terms of Service','Grievance Policy','Fraud Prevention'] },
            ].map(({ title, links }) => (
              <div key={title}>
                <p className="text-xs font-extrabold tracking-[1.5px] text-slate-400 uppercase mb-3 sm:mb-4">{title}</p>
                <div className="flex flex-col gap-2 sm:gap-2.5">
                  {links.map(l => <a key={l} href="#" className="text-xs sm:text-sm text-slate-500 hover:text-blue-400 transition-colors">{l}</a>)}
                </div>
              </div>
            ))}
          </div>
          <div className="border-t border-blue-500/10 pt-5 sm:pt-6 text-[10px] sm:text-xs text-slate-600">
            <p>© 2024 GLB Pay Digital Banking. All rights reserved. CIN: U65110MH2020PLC12345 | RBI Lic No: NBFC-P2P/H-04</p>
            <p className="mt-1">DICGC insured up to ₹5,00,000. Investments in mutual funds are subject to market risks. Please read scheme documents carefully.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
