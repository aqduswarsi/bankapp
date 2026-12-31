import { brandName } from '../brand';
import { useState } from "react";
import {
  Eye, EyeOff, Shield, ArrowLeft, Lock,
  AlertCircle, CheckCircle, User, ChevronRight
} from "lucide-react";
import Logo from "../components/Logo";

export default function ConsumerLoginPage({ onConsumerLogin, onBack }) {
  const [consumerId, setConsumerId] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!consumerId.trim() || !password.trim()) {
      setError("Please fill in all fields");
      return;
    }

    setLoading(true);

    try {
      const cleanId = consumerId.trim();
      const cleanPass = password.trim();
      console.log("🔍 Attempting Consumer login via consumer-login API with consumerid:", cleanId);

      let res, data;

      // ✅ Exact backend expectation: consumerid (lowercase!) and password
      const numericId = !isNaN(cleanId) ? Number(cleanId) : cleanId;

      // 1️⃣ Attempt: consumerid as Number/String
      try {
        res = await fetch("https://glbpay-master.onrender.com/api/home/consumer-login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            consumerid: numericId,
            password: cleanPass,
          }),
        });
        data = await res.json();
        console.log("📥 consumer-login response (numeric consumerid):", data);
      } catch (err1) {
        console.log("Attempt 1 failed:", err1);
      }

      // 2️⃣ Secondary Attempt: consumerid as String if numeric attempt failed
      if (!res || !res.ok || !data?.token) {
        try {
          const res2 = await fetch("https://glbpay-master.onrender.com/api/home/consumer-login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              consumerid: cleanId,
              password: cleanPass,
            }),
          });
          const d2 = await res2.json();
          console.log("📥 consumer-login response (string consumerid):", d2);
          if (res2.ok && d2.token) {
            res = res2;
            data = d2;
          }
        } catch (err2) {
          console.log("Attempt 2 failed:", err2);
        }
      }

      if (res && res.ok && data?.token) {
        localStorage.setItem("glbpay_consumer_token", data.token);
        localStorage.setItem("glbpay_consumer_data", JSON.stringify(data.data || data));
        localStorage.setItem("glbpay_consumer_phone", cleanId);
        localStorage.setItem("glbpay_consumer_id", cleanId);

        onConsumerLogin({
          name: data.name || data.data?.name || data.data?.consumerName || "Consumer",
          phone: data.phone || data.data?.phone || cleanId,
          accountNo: data.accountNo || data.data?.accountNo || "",
          consumerId: data.data?._id || data.data?.consumerId || data.consumerId || cleanId,
          token: data.token,
          data: data.data || data,
        });
      } else {
        setError(data?.msg || data?.message || "Invalid Consumer ID or Password.");
      }
    } catch (err) {
      console.error("❌ Consumer login error:", err);
      setError("Network error — please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#04080f] text-white flex flex-col overflow-hidden">
      <div className="fixed -top-20 -left-16 w-[500px] h-[500px] rounded-full bg-[#E63946]/10 blur-[130px] pointer-events-none" />
      <div className="fixed bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-[#E63946]/5 blur-[120px] pointer-events-none" />

      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#04080f]/90 backdrop-blur-xl border-b border-[#E63946]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-[70px] flex items-center justify-between gap-4">
          <button onClick={onBack} className="flex items-center gap-2 text-sm font-semibold text-slate-400 hover:text-white hover:bg-white/5 px-3 py-2 rounded-xl transition-all flex-shrink-0">
            <ArrowLeft size={16} /> <span className="hidden sm:inline">Back to Home</span>
          </button>
          <Logo />
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#E63946]/10 border border-[#E63946]/25 text-[#E63946] text-[10px] sm:text-xs font-bold tracking-wide flex-shrink-0">
            <User size={11} /> <span className="hidden sm:inline">CONSUMER</span>
          </div>
        </div>
      </nav>

      <div className="flex-1 flex items-center justify-center px-4 sm:px-6 py-10 pt-[86px] sm:pt-[90px] relative z-10">
        <div className="w-full max-w-5xl flex items-center gap-12 lg:gap-16">

          <div className="hidden lg:flex flex-1 flex-col max-w-[440px]">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#E63946]/10 border border-[#E63946]/25 text-[#E63946] text-xs font-semibold tracking-wide mb-7 self-start">
              <User size={13} /> Consumer Portal Access
            </div>
            <h1 className="font-display text-5xl font-black leading-[1.15] mb-5">
              Welcome,<br /><span className="text-[#E63946]">Consumer</span><br />Portal
            </h1>
            <p className="text-slate-400 text-base leading-relaxed mb-8">
              Access your bank accounts, view transactions, check balances, and manage your financial profile securely.
            </p>
            <div className="flex flex-col gap-4 mb-7">
              {[
                { icon: Lock, text: "Bank-grade 256-bit SSL encryption" },
                { icon: Shield, text: "Real-time transaction monitoring" },
                { icon: User, text: "Multi-account balance tracking" },
                { icon: CheckCircle, text: "PDF statement download" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-3 text-sm text-slate-400">
                  <div className="w-8 h-8 rounded-lg bg-[#E63946]/10 border border-[#E63946]/20 flex items-center justify-center flex-shrink-0">
                    <Icon size={15} className="text-[#E63946]" />
                  </div>
                  {text}
                </div>
              ))}
            </div>
            <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#E63946]/15 text-xs text-slate-500">
              <Shield size={13} className="text-[#E63946]" />
              Regulated by Reserve Bank of India • DICGC Insured
            </div>
          </div>

          <div className="w-full max-w-[420px] mx-auto lg:mx-0 bg-[#04080f]/90 border border-[#E63946]/25 rounded-[24px] overflow-hidden shadow-[0_24px_80px_rgba(230,57,70,0.15)]">

            <div className="bg-gradient-to-b from-[#E63946]/20 to-transparent border-b border-[#E63946]/15 px-8 py-6 text-center">
              <div className="relative inline-flex items-center justify-center mb-3">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#E63946] to-[#C1121F] flex items-center justify-center mx-auto shadow-[0_0_30px_rgba(230,57,70,0.4)]">
                  <User size={24} className="text-white" />
                </div>
              </div>
              <h2 className="font-display text-xl font-extrabold text-white">Consumer Login</h2>
              <p className="text-xs text-slate-400 mt-1">{brandName} Consumer Portal</p>
            </div>

            <div className="px-7 pb-7">
              {error && (
                <div className="mt-5 flex items-center gap-2.5 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/25 text-red-400 text-sm">
                  <AlertCircle size={15} className="flex-shrink-0" /> {error}
                </div>
              )}

              <form onSubmit={handleLogin} className="mt-5 flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-slate-300 tracking-wide">
                    CONSUMER ID <span className="text-[#E63946]">*</span>
                  </label>
                  <div className="relative">
                    <User size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
                    <input
                      type="text"
                      className="w-full bg-white/5 border border-[#E63946]/20 rounded-xl px-4 py-3 pl-10 text-sm text-white placeholder-slate-600 outline-none focus:border-[#E63946] focus:bg-[#E63946]/5 transition-all"
                      placeholder="Enter your Consumer ID"
                      value={consumerId}
                      onChange={(e) => setConsumerId(e.target.value)}
                      autoFocus
                    />
                  </div>
                  <p className="text-[11px] text-slate-500">Enter your Consumer ID (e.g. 8061479601)</p>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-slate-300 tracking-wide">
                    PASSWORD <span className="text-[#E63946]">*</span>
                  </label>
                  <div className="relative">
                    <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
                    <input
                      type={showPassword ? "text" : "password"}
                      className="w-full bg-white/5 border border-[#E63946]/20 rounded-xl px-4 py-3 pl-10 pr-10 text-sm text-white placeholder-slate-600 outline-none focus:border-[#E63946] focus:bg-[#E63946]/5 transition-all"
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
                  className="w-full flex items-center justify-center gap-2 py-3.5 bg-gradient-to-r from-[#E63946] to-[#C1121F] text-white font-bold rounded-xl shadow-[0_8px_30px_rgba(230,57,70,0.35)] hover:-translate-y-0.5 hover:shadow-xl transition-all disabled:opacity-60 disabled:cursor-not-allowed mt-1"
                >
                  {loading ? (
                    <><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> Verifying...</>
                  ) : (
                    <><User size={16} /> Consumer Login <ChevronRight size={16} /></>
                  )}
                </button>

                <div className="text-center text-xs">
                  <a href="#" className="text-[#E63946] hover:underline font-medium">Forgot password? Contact your branch</a>
                </div>
              </form>

              <div className="mt-5 flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#E63946]/10 border border-[#E63946]/20 text-[#E63946] text-xs font-medium">
                <CheckCircle size={13} />
                Login with your Consumer ID & Password
              </div>
            </div>

            <div className="flex items-center justify-center gap-2 py-3.5 bg-black/30 border-t border-[#E63946]/15 text-xs text-slate-500">
              <Lock size={11} /> Session protected by 256-bit SSL encryption
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
