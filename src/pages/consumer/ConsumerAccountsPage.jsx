import { useState, useEffect } from "react";
import { Wallet, Eye, EyeOff, CreditCard, Building2, Hash, FileText } from "lucide-react";

export default function ConsumerAccountsPage({ consumer }) {
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [visibleBalances, setVisibleBalances] = useState({});

  useEffect(() => {
    fetchAccounts();
  }, [consumer]);

  const fetchAccounts = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("glbpay_consumer_token");
      const consumerId = localStorage.getItem("glbpay_consumer_id") || consumer?.consumerId || "";

      let fetchedAccounts = [];

      try {
        const res = await fetch("https://glbpay.onrender.com/api/home/my-accounts", {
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
          const res2 = await fetch("https://glbpay.onrender.com/api/home/all-saving-account", {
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

  const gradients = [
    { bg: "bg-gradient-to-br from-[#E63946]/20 to-[#140608]", border: "border-[#E63946]/30", text: "text-[#E63946]", badge: "bg-[#E63946]/20 text-[#E63946] border-[#E63946]/40", iconBg: "bg-[#E63946]/15 border-[#E63946]/30" },
    { bg: "bg-gradient-to-br from-blue-900/20 to-[#140608]", border: "border-blue-500/25", text: "text-blue-400", badge: "bg-blue-500/20 text-blue-400 border-blue-500/30", iconBg: "bg-blue-500/15 border-blue-500/25" },
    { bg: "bg-gradient-to-br from-emerald-900/20 to-[#140608]", border: "border-emerald-500/25", text: "text-emerald-400", badge: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30", iconBg: "bg-emerald-500/15 border-emerald-500/25" },
    { bg: "bg-gradient-to-br from-purple-900/20 to-[#140608]", border: "border-purple-500/25", text: "text-purple-400", badge: "bg-purple-500/20 text-purple-400 border-purple-500/30", iconBg: "bg-purple-500/15 border-purple-500/25" },
  ];

  if (loading) {
    return (
      <div className="flex flex-col gap-5 animate-fade-up">
        <div className="bg-gradient-to-r from-[#E63946]/25 to-[#C1121F]/15 border border-[#E63946]/30 rounded-[18px] p-5 sm:p-6">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#E63946]/20 border border-[#E63946]/30 flex items-center justify-center">
              <Wallet size={20} className="text-[#E63946]" />
            </div>
            <div>
              <h2 className="font-bold text-white text-xl">My Accounts</h2>
              <p className="text-sm text-slate-400 mt-0.5">Loading your accounts...</p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1, 2].map((i) => (
            <div key={i} className="h-48 bg-white/3 rounded-[18px] border border-[#E63946]/15 animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-5 animate-fade-up">
      <div className="bg-gradient-to-r from-[#E63946]/25 via-[#1c080b] to-transparent border border-[#E63946]/30 rounded-[18px] p-5 sm:p-6">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-[#E63946]/20 border border-[#E63946]/30 flex items-center justify-center shadow-[0_0_15px_rgba(230,57,70,0.25)]">
            <Wallet size={20} className="text-[#E63946]" />
          </div>
          <div>
            <h2 className="font-bold text-white text-xl">My Accounts</h2>
            <p className="text-sm text-slate-400 mt-0.5">
              {accounts.length} account{accounts.length !== 1 ? "s" : ""} found • Click 👁 to view balance
            </p>
          </div>
        </div>
      </div>

      {accounts.length === 0 ? (
        <div className="bg-[#140608] border border-[#E63946]/20 rounded-[18px] p-12 text-center">
          <Wallet size={48} className="text-slate-700 mx-auto mb-4" />
          <p className="text-slate-400 font-medium">No accounts found</p>
          <p className="text-xs text-slate-500 mt-1">Contact your branch for assistance.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {accounts.map((acc, idx) => {
            const g = gradients[idx % gradients.length];
            const accKey = acc._id || acc.accountNo || idx;
            const isVisible = visibleBalances[accKey];

            return (
              <div
                key={accKey}
                className={`relative overflow-hidden rounded-[18px] ${g.bg} border ${g.border} hover:shadow-[0_8px_30px_rgba(230,57,70,0.15)] transition-all duration-300`}
              >
                <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${g.text === "text-[#E63946]" ? "from-[#E63946] to-[#C1121F]" : g.text === "text-blue-400" ? "from-blue-500 to-blue-400" : g.text === "text-emerald-400" ? "from-emerald-500 to-emerald-400" : "from-purple-500 to-purple-400"}`} />
                
                <div className="p-5">
                  <div className="flex items-center justify-between mb-4">
                    <span className={`text-[10px] px-2.5 py-1 rounded-full font-bold uppercase tracking-wide border ${g.badge}`}>
                      {acc.accountType || "Savings"} Account
                    </span>
                    <div className={`w-10 h-10 rounded-xl ${g.iconBg} border flex items-center justify-center`}>
                      <CreditCard size={18} className={g.text} />
                    </div>
                  </div>

                  <div className="mb-4">
                    <p className="text-[10px] text-slate-400 uppercase tracking-wider mb-1">Available Balance</p>
                    <div className="flex items-center gap-2.5">
                      <p className={`text-2xl font-bold ${isVisible ? g.text : "text-slate-400"}`}>
                        {isVisible ? formatCurrency(acc.balance) : "₹ ●●,●●●.●●"}
                      </p>
                      <button
                        onClick={() => toggleBalance(accKey)}
                        className={`p-2 rounded-lg transition-all ${isVisible ? "bg-white/10 hover:bg-white/15" : "bg-white/5 hover:bg-white/10"}`}
                      >
                        {isVisible ? <EyeOff size={16} className="text-slate-400" /> : <Eye size={16} className={g.text} />}
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-3 border-t border-white/5">
                    <div className="flex items-center gap-2">
                      <Hash size={12} className="text-slate-500" />
                      <div>
                        <p className="text-[9px] text-slate-500 uppercase">Account No</p>
                        <p className="text-xs text-white font-mono">{acc.accountNo || "—"}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Building2 size={12} className="text-slate-500" />
                      <div>
                        <p className="text-[9px] text-slate-500 uppercase">Branch</p>
                        <p className="text-xs text-white">{acc.branch || "Main"}</p>
                      </div>
                    </div>
                    {acc.ifsc && (
                      <div className="flex items-center gap-2">
                        <FileText size={12} className="text-slate-500" />
                        <div>
                          <p className="text-[9px] text-slate-500 uppercase">IFSC</p>
                          <p className="text-xs text-white font-mono">{acc.ifsc}</p>
                        </div>
                      </div>
                    )}
                    {acc.openDate && (
                      <div className="flex items-center gap-2">
                        <FileText size={12} className="text-slate-500" />
                        <div>
                          <p className="text-[9px] text-slate-500 uppercase">Opened</p>
                          <p className="text-xs text-white">
                            {new Date(acc.openDate).toLocaleDateString("en-IN")}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* ✅ VIEW TRANSACTIONS BUTTON — WITH localStorage SET */}
                  <div className="mt-3 pt-3 border-t border-white/5">
                    <button
                      className={`text-xs ${g.text} hover:opacity-80 flex items-center gap-1 transition-colors font-semibold`}
                      onClick={() => {
                        localStorage.setItem('glbpay_selected_account', String(acc.accountNo));
                        window.dispatchEvent(new CustomEvent("consumer-navigate", { detail: "transactions" }));
                      }}
                    >
                      <Eye size={12} /> View Transactions
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}