import { useState, useEffect } from "react";
import { Wallet, Eye, EyeOff, Calendar, TrendingUp, ArrowRightLeft, User } from "lucide-react";

export default function ConsumerDashboardPage({ consumer }) {
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [visibleBalances, setVisibleBalances] = useState({});
  
  // ✅ DIRECT HARDCODE — TEST KE LIYE
  const consumerName = "Aqdus";
  const consumerPhone = "8061479601";

  const today = new Date();
  const dateStr = today.toLocaleDateString("en-IN", {
    weekday: "long", day: "numeric", month: "long", year: "numeric",
  });

  useEffect(() => {
    fetchAccounts();
  }, []);

  const fetchAccounts = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("glbpay_consumer_token");
      const consumerId = localStorage.getItem("glbpay_consumer_id") || consumer?.consumerId || "";

      let fetchedAccounts = [];

      try {
        const res = await fetch("https://glbpay-master.onrender.com/api/home/my-accounts", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        console.log("📊 My Accounts API:", data);

        if (data?.data && Array.isArray(data.data) && data.data.length > 0) {
          fetchedAccounts = data.data.map((a) => ({
            _id: a._id,
            accountNo: a.saving_number || a.accountNo || a.account,
            accountType: "Savings Account",
            balance: a.initital_d || 0,
            branch: a.branch || "Main Branch",
            ifsc: a.ifsc || "GLBP0001024",
            openDate: a.opening_date || a.createdAt,
          }));
        }
      } catch (e1) {
        console.log("my-accounts error:", e1);
      }

      if (fetchedAccounts.length === 0) {
        try {
          const res2 = await fetch("https://glbpay-master.onrender.com/api/home/all-saving-account", {
            headers: { Authorization: `Bearer ${token}` },
          });
          const data2 = await res2.json();
          const allAccs = data2?.data || [];

          const matched = allAccs.filter((a) =>
            String(a.membership_id) === String(consumerId)
          );

          fetchedAccounts = matched.map((a) => ({
            _id: a._id,
            accountNo: a.saving_number,
            accountType: "Savings Account",
            balance: a.initital_d || 0,
            branch: a.branch || "Main Branch",
            ifsc: a.ifsc || "GLBP0001024",
            openDate: a.opening_date || a.createdAt,
          }));
        } catch (e2) {
          console.log("all-saving-account error:", e2);
        }
      }

      setAccounts(fetchedAccounts);
    } catch (err) {
      console.error("Accounts fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  const toggleBalance = (accId) => {
    setVisibleBalances((prev) => ({ ...prev, [accId]: !prev[accId] }));
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 2,
    }).format(amount || 0);
  };

  const totalBalance = accounts.reduce((sum, acc) => {
    const balance = acc.balance || acc.initital_d || acc.amount || acc.opening_balance || 0;
    return sum + Number(balance);
  }, 0);

  const gradients = [
    { from: "from-[#E63946]/20", border: "border-[#E63946]/20", text: "text-[#E63946]", hover: "hover:border-[#E63946]/50", icon: "bg-[#E63946]/15 border-[#E63946]/30" },
    { from: "from-blue-500/20", border: "border-blue-500/20", text: "text-blue-400", hover: "hover:border-blue-400/50", icon: "bg-blue-500/15 border-blue-500/30" },
    { from: "from-emerald-500/20", border: "border-emerald-500/20", text: "text-emerald-400", hover: "hover:border-emerald-400/50", icon: "bg-emerald-500/15 border-emerald-500/30" },
    { from: "from-purple-500/20", border: "border-purple-500/20", text: "text-purple-400", hover: "hover:border-purple-400/50", icon: "bg-purple-500/15 border-purple-500/30" },
    { from: "from-rose-500/20", border: "border-rose-500/20", text: "text-rose-400", hover: "hover:border-rose-400/50", icon: "bg-rose-500/15 border-rose-500/30" },
  ];

  return (
    <div className="flex flex-col gap-6">
      {/* Welcome Card */}
      <div className="bg-gradient-to-br from-[#E63946]/20 via-[#1c080b] to-[#04080f] border border-[#E63946]/25 rounded-[18px] p-5 sm:p-6 shadow-[0_8px_32px_rgba(230,57,70,0.1)]">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-white">
              Welcome, <span className="text-[#E63946]">{consumerName}</span> 👋
            </h1>
            <p className="text-sm text-slate-400 mt-0.5">Consumer Portal — Your accounts & balances</p>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-400 bg-white/5 px-3 py-1.5 rounded-lg border border-[#E63946]/20">
            <Calendar size={14} className="text-[#E63946]" />
            <span>{dateStr}</span>
          </div>
        </div>
      </div>

      {/* 3 Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* My Accounts */}
        <div className="bg-[#140608] border border-[#E63946]/20 rounded-[18px] p-5 hover:border-[#E63946]/50 transition-all group shadow-md">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">My Accounts</p>
              {loading ? (
                <div className="h-9 w-16 bg-white/5 rounded-lg animate-pulse mt-1" />
              ) : (
                <p className="text-3xl font-bold text-white mt-1">{accounts.length}</p>
              )}
              <p className="text-[10px] text-[#E63946] flex items-center gap-1 mt-1 font-medium">
                <TrendingUp size={12} /> Active bank accounts
              </p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-[#E63946]/15 border border-[#E63946]/30 flex items-center justify-center group-hover:scale-110 transition-transform shadow-[0_0_15px_rgba(230,57,70,0.2)]">
              <Wallet size={22} className="text-[#E63946]" />
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-[#E63946]/15">
            <button
              className="text-xs text-[#E63946] hover:text-[#FF4D5E] flex items-center gap-1 transition-colors font-semibold"
              onClick={() => window.dispatchEvent(new CustomEvent("consumer-navigate", { detail: "accounts" }))}
            >
              <Eye size={12} /> View All Accounts
            </button>
          </div>
        </div>

        {/* Total Balance */}
        <div className="bg-[#140608] border border-[#E63946]/20 rounded-[18px] p-5 hover:border-emerald-400/50 transition-all group shadow-md">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Total Balance</p>
              {loading ? (
                <div className="h-9 w-24 bg-white/5 rounded-lg animate-pulse mt-1" />
              ) : (
                <p className="text-3xl font-bold text-white mt-1">{formatCurrency(totalBalance)}</p>
              )}
              <p className="text-[10px] text-emerald-400 flex items-center gap-1 mt-1 font-medium">
                <TrendingUp size={12} /> Combined balance
              </p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center group-hover:scale-110 transition-transform">
              <TrendingUp size={22} className="text-emerald-400" />
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-[#E63946]/15">
            <button
              className="text-xs text-emerald-400 hover:text-emerald-300 flex items-center gap-1 transition-colors font-semibold"
              onClick={() => window.dispatchEvent(new CustomEvent("consumer-navigate", { detail: "transactions" }))}
            >
              <ArrowRightLeft size={12} /> View Transactions
            </button>
          </div>
        </div>

        {/* My Profile */}
        <div className="bg-[#140608] border border-[#E63946]/20 rounded-[18px] p-5 hover:border-purple-400/50 transition-all group shadow-md">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">My Profile</p>
              {loading ? (
                <div className="h-9 w-24 bg-white/5 rounded-lg animate-pulse mt-1" />
              ) : (
                <p className="text-lg font-bold text-white mt-1 capitalize">{consumerName}</p>
              )}
              <p className="text-[10px] text-purple-400 flex items-center gap-1 mt-1 font-medium">
                <User size={12} /> {consumerPhone}
              </p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-purple-500/15 border border-purple-500/30 flex items-center justify-center group-hover:scale-110 transition-transform">
              <User size={22} className="text-purple-400" />
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-[#E63946]/15">
            <button
              className="text-xs text-purple-400 hover:text-purple-300 flex items-center gap-1 transition-colors font-semibold"
              onClick={() => window.dispatchEvent(new CustomEvent("consumer-navigate", { detail: "profile" }))}
            >
              <Eye size={12} /> View Profile
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}