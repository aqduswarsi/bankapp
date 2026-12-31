import { brandName } from '../brand';
import { useState } from "react";
import {
  Eye, EyeOff, Shield, ArrowLeft, Lock,
  Phone, AlertCircle, CheckCircle, User
} from "lucide-react";
import Logo from "../components/Logo";

export default function LoginPage({ onLogin, onAdminLogin, onBack }) {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    
    if (!identifier.trim() || !password.trim()) {
      setError("Please fill in all fields");
      return;
    }

    setLoading(true);
    
    try {
      console.log("🔍 Attempting login with:", identifier);
      
      let res, data;
      
      // ✅ Try Admin login first (if email or username)
      if (identifier.includes('@') || identifier.length > 10) {
        console.log("🔍 Trying Admin login...");
        res = await fetch("https://glbpay-master.onrender.com/api/home/admin-login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ 
            username: identifier.trim(), 
            password: password.trim() 
          }),
        });
        data = await res.json();
        console.log("📥 Admin response:", data);
        
        if (res.ok && data.token) {
          localStorage.setItem("glbpay_admin_token", data.token);
          localStorage.setItem("glbpay_admin_user", identifier.trim());
          onAdminLogin({
            username: identifier.trim(),
            role: "Super Admin",
            loginTime: new Date().toISOString(),
            token: data.token,
          });
          return;
        } else {
          setError(data.msg || "Invalid admin credentials");
          return;
        }
      }
      
      // ✅ Try User login (phone number)
      console.log("🔍 Trying User login...");
      res = await fetch("https://glbpay-master.onrender.com/api/home/user-login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          phone: identifier.trim(), 
          password: password.trim() 
        }),
      });
      data = await res.json();
      console.log("📥 User response:", data);
      
      if (res.ok && data.token) {
        localStorage.setItem("glbpay_user_token", data.token);
        onLogin({ 
          name: data.name || "User", 
          phone: identifier, 
          accountNo: data.accountNo || "" 
        });
      } else {
        // ✅ Fallback: Try Admin login if user fails
        console.log("🔍 Trying Admin login (fallback)...");
        res = await fetch("https://glbpay-master.onrender.com/api/home/admin-login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ 
            username: identifier.trim(), 
            password: password.trim() 
          }),
        });
        data = await res.json();
        console.log("📥 Admin fallback response:", data);
        
        if (res.ok && data.token) {
          localStorage.setItem("glbpay_admin_token", data.token);
          localStorage.setItem("glbpay_admin_user", identifier.trim());
          onAdminLogin({
            username: identifier.trim(),
            role: "Super Admin",
            loginTime: new Date().toISOString(),
            token: data.token,
          });
        } else {
          setError(data.msg || "Invalid credentials. Please try again.");
        }
      }
    } catch (err) {
      console.error("❌ Login error:", err);
      console.error("❌ Error message:", err.message);
      setError("Network error — please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fin-admin min-h-screen bg-[#04080f] text-white flex flex-col overflow-hidden">
      <div className="fixed -top-20 -left-16 w-[500px] h-[500px] rounded-full bg-[#0078AF]/20 blur-[130px] pointer-events-none" />
      <div className="fixed bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-emerald-500/5 blur-[120px] pointer-events-none" />

      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#04080f]/90 backdrop-blur-xl border-b border-cyan-300/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-[70px] flex items-center justify-between gap-4">
          <button onClick={onBack}
            className="flex items-center gap-2 text-sm font-semibold text-slate-400 hover:text-white hover:bg-white/5 px-3 py-2 rounded-xl transition-all flex-shrink-0">
            <ArrowLeft size={16} /> <span className="hidden sm:inline">Back to Home</span>
          </button>
          <Logo />
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-teal-300/[0.08] border border-cyan-300/20 text-cyan-300 text-[10px] sm:text-xs font-bold tracking-wide flex-shrink-0">
            <Shield size={11} /> <span className="hidden sm:inline">SECURE</span>
          </div>
        </div>
      </nav>

      <div className="flex-1 flex items-center justify-center px-4 sm:px-6 py-10 pt-[86px] sm:pt-[90px] relative z-10">
        <div className="w-full max-w-5xl flex items-center gap-12 lg:gap-16">

          <div className="hidden lg:flex flex-1 flex-col max-w-[440px]">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-400/10 border border-cyan-300/25 text-teal-200 text-xs font-semibold tracking-wide mb-7 self-start">
              <Shield size={13} /> Secure 256-bit Encrypted Login
            </div>
            <h1 className="font-display text-5xl font-black leading-[1.15] mb-5">
              Welcome to<br /><span className="gradient-text">{brandName}</span><br />Net Banking
            </h1>
            <p className="text-slate-400 text-base leading-relaxed mb-8">
              Access your accounts, transfer funds, pay bills, and manage your finances securely from anywhere.
            </p>
            <div className="flex flex-col gap-4 mb-7">
              {[
                { icon: Lock, text: "Bank-grade 256-bit SSL encryption" },
                { icon: Shield, text: "Real-time fraud monitoring & alerts" },
                { icon: User, text: "Multi-factor authentication" },
                { icon: CheckCircle, text: "OTP verification for all transactions" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-3 text-sm text-slate-400">
                  <div className="w-8 h-8 rounded-lg bg-cyan-400/10 border border-cyan-300/20 flex items-center justify-center flex-shrink-0">
                    <Icon size={15} className="text-cyan-300" />
                  </div>
                  {text}
                </div>
              ))}
            </div>
            <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-cyan-300/15 text-xs text-slate-400">
              <Shield size={13} className="text-cyan-300" />
              Regulated by Reserve Bank of India • DICGC Insured
            </div>
          </div>

          <div className="w-full max-w-[420px] mx-auto lg:mx-0 fin-surface border border-cyan-300/20 rounded-[24px] overflow-hidden shadow-[0_24px_80px_rgba(0,0,0,0.7)]">

            <div className="bg-gradient-to-b from-teal-400/10 to-transparent border-b border-cyan-300/10 px-8 py-6 text-center">
              <div className="relative inline-flex items-center justify-center mb-3">
                <div className="w-14 h-14 rounded-full fin-ocean flex items-center justify-center mx-auto fin-lift">
                  <Lock size={24} className="text-white" />
                </div>
              </div>
              <h2 className="font-display text-xl font-extrabold text-white">Secure Login</h2>
              <p className="text-xs text-slate-400 mt-1">Net Banking Portal</p>
            </div>

            <div className="px-7 pb-7">
              {error && (
                <div className="mt-5 flex items-center gap-2.5 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/25 text-red-400 text-sm">
                  <AlertCircle size={15} className="flex-shrink-0" /> {error}
                </div>
              )}

              <form onSubmit={handleLogin} className="mt-5 flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-slate-400 tracking-wide">
                    PHONE NUMBER / USERNAME <span className="text-red-400">*</span>
                  </label>
                  <div className="relative">
                    <Phone size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                    <input 
                      type="text" 
                      className="w-full bg-white/5 border border-cyan-300/15 rounded-xl px-4 py-3 pl-10 text-sm text-white placeholder-slate-400 outline-none focus:border-teal-300 focus:bg-cyan-400/5 transition-all"
                      placeholder="Enter Phone or Username"
                      value={identifier} 
                      onChange={(e) => setIdentifier(e.target.value)}
                      autoFocus 
                    />
                  </div>
                  <p className="text-[11px] text-slate-400">For Member: Mobile Number | For Admin: Username</p>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-slate-400 tracking-wide">
                    PASSWORD <span className="text-red-400">*</span>
                  </label>
                  <div className="relative">
                    <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                    <input 
                      type={showPassword ? "text" : "password"} 
                      className="w-full bg-white/5 border border-cyan-300/15 rounded-xl px-4 py-3 pl-10 pr-10 text-sm text-white placeholder-slate-400 outline-none focus:border-teal-300 focus:bg-cyan-400/5 transition-all"
                      placeholder="Enter your password" 
                      value={password}
                      onChange={(e) => setPassword(e.target.value)} 
                    />
                    <button 
                      type="button" 
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors"
                    >
                      {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </div>
                </div>

                <button 
                  type="submit" 
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 py-3.5 fin-ocean text-white font-bold rounded-xl fin-lift hover:-translate-y-0.5 hover:shadow-xl transition-all disabled:opacity-60 disabled:cursor-not-allowed mt-1"
                >
                  {loading ? (
                    <><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> Verifying...</>
                  ) : (
                    <><Lock size={16} /> Login</>
                  )}
                </button>

                <div className="text-center text-xs">
                  <a href="#" className="text-cyan-300 hover:underline font-medium">Forgot your password? Reset it here</a>
                </div>
              </form>

              <div className="mt-5 flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500/8 border border-emerald-500/20 text-emerald-400 text-xs font-medium">
                <CheckCircle size={13} /> Demo: Member → Phone + Password | Admin → Username + Password
              </div>
            </div>

            <div className="flex items-center justify-center gap-2 py-3.5 bg-black/20 border-t border-cyan-300/10 text-xs text-slate-400">
              <Lock size={11} /> Session protected by 256-bit SSL encryption
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}