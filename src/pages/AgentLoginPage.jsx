import { brandName } from '../brand';
import { useState } from "react";
import {
  Eye, EyeOff, Shield, ArrowLeft, Lock,
  Phone, AlertCircle, CheckCircle, UserCog, ChevronRight
} from "lucide-react";
import Logo from "../components/Logo";

export default function AgentLoginPage({ onAgentLogin, onBack }) {
  const [agentCode, setAgentCode] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!agentCode.trim() || !password.trim()) {
      setError("Please fill in all fields");
      return;
    }

    setLoading(true);

    try {
      console.log("🔍 Attempting Agent login with agentcode:", agentCode);

      const res = await fetch("https://glbpay-master.onrender.com/api/home/agent-login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          agentcode: agentCode.trim(),
          password: password.trim(),
        }),
      });

      const data = await res.json();
      console.log("📥 Agent login response:", data);

      if (res.ok && data.token) {
        localStorage.setItem("glbpay_agent_token", data.token);
        localStorage.setItem("glbpay_agent_data", JSON.stringify(data.data));
        localStorage.setItem("glbpay_agent_phone", agentCode.trim());

        onAgentLogin({
          name: data.data?.name || "Agent",
          phone: agentCode.trim(),
          agentcode: data.data?.agentcode || "",
          token: data.token,
          role: "Agent",
        });
      } else {
        setError(data.msg || data.message || "Invalid credentials. Please try again.");
      }
    } catch (err) {
      console.error("❌ Agent login error:", err);
      setError("Network error — please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#04080f] text-white flex flex-col overflow-hidden">
      <div className="fixed -top-20 -left-16 w-[500px] h-[500px] rounded-full bg-emerald-700/10 blur-[130px] pointer-events-none" />
      <div className="fixed bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-blue-500/5 blur-[120px] pointer-events-none" />

      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#04080f]/90 backdrop-blur-xl border-b border-emerald-500/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-[70px] flex items-center justify-between gap-4">
          <button onClick={onBack} className="flex items-center gap-2 text-sm font-semibold text-slate-400 hover:text-white hover:bg-white/5 px-3 py-2 rounded-xl transition-all flex-shrink-0">
            <ArrowLeft size={16} /> <span className="hidden sm:inline">Back to Home</span>
          </button>
          <Logo />
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/8 border border-emerald-500/20 text-emerald-400 text-[10px] sm:text-xs font-bold tracking-wide flex-shrink-0">
            <UserCog size={11} /> <span className="hidden sm:inline">AGENT</span>
          </div>
        </div>
      </nav>

      <div className="flex-1 flex items-center justify-center px-4 sm:px-6 py-10 pt-[86px] sm:pt-[90px] relative z-10">
        <div className="w-full max-w-5xl flex items-center gap-12 lg:gap-16">

          <div className="hidden lg:flex flex-1 flex-col max-w-[440px]">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-xs font-semibold tracking-wide mb-7 self-start">
              <UserCog size={13} /> Agent Portal Access
            </div>
            <h1 className="font-display text-5xl font-black leading-[1.15] mb-5">
              Welcome,<br /><span className="text-emerald-400">Agent</span><br />Portal
            </h1>
            <p className="text-slate-400 text-base leading-relaxed mb-8">
              Access your agent dashboard to manage consumers, process transactions, and track your performance metrics.
            </p>
            <div className="flex flex-col gap-4 mb-7">
              {[
                { icon: UserCog, text: "Manage consumer accounts & profiles" },
                { icon: Shield, text: "Secure agent-grade authentication" },
                { icon: CheckCircle, text: "Real-time transaction processing" },
                { icon: Phone, text: "Dedicated agent support line" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-3 text-sm text-slate-400">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center flex-shrink-0">
                    <Icon size={15} className="text-emerald-400" />
                  </div>
                  {text}
                </div>
              ))}
            </div>
            <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-emerald-500/15 text-xs text-slate-500">
              <Shield size={13} className="text-emerald-400" />
              Regulated by Reserve Bank of India • DICGC Insured
            </div>
          </div>

          <div className="w-full max-w-[420px] mx-auto lg:mx-0 bg-[#04080f]/80 border border-emerald-500/20 rounded-[24px] overflow-hidden shadow-[0_24px_80px_rgba(0,0,0,0.7)]">

            <div className="bg-gradient-to-b from-emerald-900/20 to-transparent border-b border-emerald-500/10 px-8 py-6 text-center">
              <div className="relative inline-flex items-center justify-center mb-3">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center mx-auto shadow-[0_0_30px_rgba(16,185,129,0.3)]">
                  <UserCog size={24} className="text-white" />
                </div>
              </div>
              <h2 className="font-display text-xl font-extrabold text-white">Agent Login</h2>
              <p className="text-xs text-slate-500 mt-1">{brandName} Agent Portal</p>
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
                    AGENT CODE <span className="text-red-400">*</span>
                  </label>
                  <div className="relative">
                    <Phone size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
                    <input
                      type="text"
                      className="w-full bg-white/5 border border-emerald-500/15 rounded-xl px-4 py-3 pl-10 text-sm text-white placeholder-slate-600 outline-none focus:border-emerald-400 focus:bg-emerald-500/5 transition-all"
                      placeholder="Enter your agent code"
                      value={agentCode}
                      onChange={(e) => setAgentCode(e.target.value)}
                      autoFocus
                    />
                  </div>
                  <p className="text-[11px] text-slate-600">Use your agent code (e.g. 5217891313)</p>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-slate-400 tracking-wide">
                    PASSWORD <span className="text-red-400">*</span>
                  </label>
                  <div className="relative">
                    <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
                    <input
                      type={showPassword ? "text" : "password"}
                      className="w-full bg-white/5 border border-emerald-500/15 rounded-xl px-4 py-3 pl-10 pr-10 text-sm text-white placeholder-slate-600 outline-none focus:border-emerald-400 focus:bg-emerald-500/5 transition-all"
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors"
                    >
                      {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 py-3.5 bg-gradient-to-r from-emerald-500 to-emerald-700 text-white font-bold rounded-xl shadow-[0_8px_30px_rgba(16,185,129,0.3)] hover:-translate-y-0.5 hover:shadow-xl transition-all disabled:opacity-60 disabled:cursor-not-allowed mt-1"
                >
                  {loading ? (
                    <><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> Verifying...</>
                  ) : (
                    <><UserCog size={16} /> Agent Login <ChevronRight size={16} /></>
                  )}
                </button>

                <div className="text-center text-xs">
                  <a href="#" className="text-emerald-400 hover:underline font-medium">Forgot password? Contact Admin</a>
                </div>
              </form>

              <div className="mt-5 flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500/8 border border-emerald-500/20 text-emerald-400 text-xs font-medium">
                <CheckCircle size={13} />
                Login with your agent code & password
              </div>
            </div>

            <div className="flex items-center justify-center gap-2 py-3.5 bg-black/20 border-t border-emerald-500/10 text-xs text-slate-600">
              <Lock size={11} /> Session protected by 256-bit SSL encryption
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}