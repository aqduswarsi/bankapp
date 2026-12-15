import { useState, useEffect } from "react";
import { Wallet, Eye, EyeOff, CreditCard, Building2, Hash, FileText, LockKeyhole, X } from "lucide-react";

export default function ConsumerAccountsPage({ consumer }) {
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [visibleBalances, setVisibleBalances] = useState({});
  const [accountBalances, setAccountBalances] = useState({});
  const [balanceAccount, setBalanceAccount] = useState(null);
  const [balancePin, setBalancePin] = useState("");
  const [balanceError, setBalanceError] = useState("");
  const [checkingBalance, setCheckingBalance] = useState(false);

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

  const toggleBalance = (acc, accId) => {
    if (visibleBalances[accId]) {
      setVisibleBalances((prev) => ({ ...prev, [accId]: false }));
      return;
    }

    setBalanceAccount({ ...acc, balanceKey: accId });
    setBalancePin("");
    setBalanceError("");
  };

  const closeBalancePrompt = () => {
    if (checkingBalance) return;
    setBalanceAccount(null);
    setBalancePin("");
    setBalanceError("");
  };

  const handleCheckBalance = async (event) => {
    event.preventDefault();
    if (!balanceAccount || checkingBalance) return;

    if (balancePin.length !== 4) {
      setBalanceError("Please enter your 4-digit UPI PIN.");
      return;
    }

    const token = localStorage.getItem("glbpay_consumer_token");
    if (!token) {
      setBalanceError("Please log in again to view your account balance.");
      return;
    }

    setCheckingBalance(true);
    setBalanceError("");

    try {
      const response = await fetch("https://glbpay-master.onrender.com/api/app/account-balance", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          accountNumber: balanceAccount.accountNo,
          upiPin: balancePin,
        }),
      });
      const pinResult = await response.json();

      if (!response.ok) {
        throw new Error(pinResult?.msg || "UPI PIN verification failed.");
      }

      const accountsResponse = await fetch("https://glbpay-master.onrender.com/api/home/my-accounts", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });
      const accountsResult = await accountsResponse.json();

      if (!accountsResponse.ok) {
        throw new Error(accountsResult?.msg || "Unable to load your accounts.");
      }

      if (!Array.isArray(accountsResult?.data)) {
        throw new Error("The accounts response did not include account data.");
      }

      const matchingAccount = accountsResult.data.find(
        (account) => String(account?.saving_number) === String(balanceAccount.accountNo),
      );

      if (!matchingAccount) {
        throw new Error("The selected account was not found in your account list.");
      }

      const balanceValue = matchingAccount.initital_d;
      const balance = Number(balanceValue);
      if (
        balanceValue === null ||
        balanceValue === undefined ||
        balanceValue === "" ||
        !Number.isFinite(balance)
      ) {
        throw new Error("A valid balance was not returned for this account.");
      }

      setAccountBalances((previous) => ({
        ...previous,
        [balanceAccount.balanceKey]: balance,
      }));
      setVisibleBalances((previous) => ({
        ...previous,
        [balanceAccount.balanceKey]: true,
      }));
      setBalanceAccount(null);
    } catch (error) {
      console.error("Error verifying PIN or fetching account balance:", error);
      setBalanceError(error.message || "Unable to verify your PIN or load your balance.");
    } finally {
      setBalancePin("");
      setCheckingBalance(false);
    }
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
                        {isVisible ? formatCurrency(accountBalances[accKey]) : "₹ ●●,●●●.●●"}
                      </p>
                      <button
                        onClick={() => toggleBalance(acc, accKey)}
                        aria-label={isVisible ? "Hide balance" : "Check balance"}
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

      {balanceAccount && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={closeBalancePrompt}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="check-balance-title"
            className="relative w-full max-w-sm bg-[#140608] border border-[#E63946]/30 rounded-[18px] p-6 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeBalancePrompt}
              disabled={checkingBalance}
              aria-label="Close"
              className="absolute top-4 right-4 text-slate-400 hover:text-white disabled:opacity-50"
            >
              <X size={20} />
            </button>
            <div className="w-11 h-11 rounded-xl bg-[#E63946]/15 border border-[#E63946]/30 flex items-center justify-center mb-4">
              <LockKeyhole size={20} className="text-[#E63946]" />
            </div>
            <h2 id="check-balance-title" className="text-xl font-bold text-white">
              Check account balance
            </h2>
            <p className="text-sm text-slate-400 mt-1 mb-5">
              Enter your 4-digit UPI PIN for account ending in {String(balanceAccount.accountNo).slice(-4)}.
            </p>
            <form onSubmit={handleCheckBalance}>
              <input
                autoFocus
                type="password"
                inputMode="numeric"
                autoComplete="off"
                maxLength={4}
                pattern="[0-9]{4}"
                value={balancePin}
                onChange={(event) => {
                  setBalancePin(event.target.value.replace(/\D/g, "").slice(0, 4));
                  setBalanceError("");
                }}
                aria-label="4-digit UPI PIN"
                placeholder="••••"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-center text-xl tracking-[0.5em] placeholder:text-slate-600 focus:outline-none focus:border-[#E63946]/60"
              />
              {balanceError && (
                <p className="text-sm text-red-400 mt-3" role="alert">
                  {balanceError}
                </p>
              )}
              <div className="flex gap-3 mt-5">
                <button
                  type="button"
                  onClick={closeBalancePrompt}
                  disabled={checkingBalance}
                  className="flex-1 px-4 py-2.5 rounded-xl border border-white/10 text-slate-300 hover:bg-white/5 disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={checkingBalance || balancePin.length !== 4}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-[#E63946] text-white font-semibold hover:bg-[#d32f3d] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {checkingBalance ? "Checking..." : "Check balance"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}