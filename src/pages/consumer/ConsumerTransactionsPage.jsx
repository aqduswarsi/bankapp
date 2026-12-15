import { useState, useEffect } from "react";
import {
  Search,
  X,
  ChevronDown,
  ChevronUp,
  FileText,
  Download,
  ArrowRightLeft,
  Filter,
  Calendar,
} from "lucide-react";
import ConsumerAccountStatementModal from "../../components/consumer/AccountStatementModal";

export default function ConsumerTransactionsPage({ consumer }) {
  const [transactions, setTransactions] = useState([]);
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filterAccount, setFilterAccount] = useState("all");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [expandedId, setExpandedId] = useState(null);
  const [visibleCount, setVisibleCount] = useState(15);

  // ✅ Statement Modal States
  const [showStatementModal, setShowStatementModal] = useState(false);
  const [selectedAccountForStatement, setSelectedAccountForStatement] =
    useState(null);

  // ✅ ACCOUNT AUTO-FILTER + FETCH
  useEffect(() => {
    // ✅ Agar localStorage mein selected account hai toh filter set karo
    const savedAccount = localStorage.getItem("glbpay_selected_account");
    if (savedAccount) {
      setFilterAccount(savedAccount);
      // ✅ Use karne ke baad clear karo
      localStorage.removeItem("glbpay_selected_account");
    }

    fetchTransactions();
    fetchAccounts();
  }, [consumer]);

  const fetchAccounts = async () => {
    try {
      const token = localStorage.getItem("glbpay_consumer_token");
      const res = await fetch("https://glbpay-master.onrender.com/api/home/my-accounts", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data?.data && Array.isArray(data.data)) {
        const accNos = data.data.map((a) => a.saving_number);
        setAccounts(accNos);
      }
    } catch (error) {
      console.error("Error fetching accounts:", error);
    }
  };

  const fetchTransactions = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("glbpay_consumer_token");
      const consumerData = JSON.parse(
        localStorage.getItem("glbpay_consumer_data") || "{}"
      );
      const consumerId =
        consumer?.consumerId ||
        consumerData?._id ||
        consumerData?.consumerId ||
        "";

      if (!consumerId) {
        setLoading(false);
        return;
      }

      const res = await fetch(
        `https://glbpay-master.onrender.com/api/home/consumer-txn/${consumerId}?limit=500`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const data = await res.json();
      if (data.total > 0 && data.data) {
        setTransactions(data.data);
      } else {
        setTransactions([]);
      }
    } catch (error) {
      console.error("Error fetching transactions:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredTransactions = transactions.filter((item) => {
    if (filterAccount !== "all" && item.account?.toString() !== filterAccount)
      return false;

    if (dateFrom) {
      const txnDate = new Date(item.date);
      const from = new Date(dateFrom);
      if (txnDate < from) return false;
    }
    if (dateTo) {
      const txnDate = new Date(item.date);
      const to = new Date(dateTo);
      to.setHours(23, 59, 59, 999);
      if (txnDate > to) return false;
    }

    const searchLower = search.toLowerCase();
    if (!searchLower) return true;
    return (
      item.account?.toString().includes(searchLower) ||
      item.description?.toLowerCase().includes(searchLower) ||
      item.branch?.toLowerCase().includes(searchLower) ||
      item.type?.toLowerCase().includes(searchLower) ||
      String(item.amount).includes(searchLower)
    );
  });

  const visibleTransactions = filteredTransactions.slice(0, visibleCount);
  const hasMore = filteredTransactions.length > visibleCount;

  const toggleExpand = (id) => setExpandedId(expandedId === id ? null : id);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 2,
    }).format(amount || 0);
  };

  const resetFilters = () => {
    setSearch("");
    setFilterAccount("all");
    setDateFrom("");
    setDateTo("");
    setVisibleCount(15);
  };

  const hasActiveFilters =
    search || filterAccount !== "all" || dateFrom || dateTo;

  // ✅ PDF Download — Modal Open
  const handleDownloadPDF = () => {
    if (filteredTransactions.length === 0) {
      alert("No transactions to download");
      return;
    }

    const consumerData = JSON.parse(
      localStorage.getItem("glbpay_consumer_data") || "{}"
    );
    const accountNumber = filterAccount === "all" ? "all" : filterAccount;

    setSelectedAccountForStatement({
      accountNumber: accountNumber,
      holderName: consumer?.name || consumerData?.name || "Consumer",
      branch: "Main Branch",
      phone: consumer?.phone || consumerData?.phone || "",
      email: consumer?.email || consumerData?.email || "",
      address: consumer?.address || consumerData?.address || "",
      city: consumer?.city || consumerData?.city || "",
      state: consumer?.state || consumerData?.state || "",
      pincode: consumer?.pincode || consumerData?.pincode || "",
      membership_no:
        consumer?.membership_no || consumerData?.membership_no || "",
    });
    setShowStatementModal(true);
  };

  if (loading) {
    return (
      <div className="flex flex-col gap-5 animate-fade-up">
        <div className="bg-gradient-to-r from-[#E63946]/25 to-[#C1121F]/15 border border-[#E63946]/30 rounded-[18px] p-5 sm:p-6">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#E63946]/20 border border-[#E63946]/30 flex items-center justify-center">
              <ArrowRightLeft size={20} className="text-[#E63946]" />
            </div>
            <div>
              <h2 className="font-bold text-white text-xl">My Transactions</h2>
              <p className="text-sm text-slate-400 mt-0.5">
                Loading transactions...
              </p>
            </div>
          </div>
        </div>
        <div className="bg-[#140608] border border-[#E63946]/20 rounded-[18px] p-12 text-center">
          <div className="w-6 h-6 border-2 border-[#E63946] border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-slate-400 mt-3">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-5 animate-fade-up">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-[#E63946]/20 border border-[#E63946]/30 flex items-center justify-center flex-shrink-0 shadow-[0_0_15px_rgba(230,57,70,0.25)]">
            <ArrowRightLeft size={20} className="text-[#E63946]" />
          </div>
          <div>
            <h2 className="font-bold text-white text-xl">My Transactions</h2>
            <p className="text-sm text-slate-400 mt-0.5">
              {transactions.length} total transactions • {accounts.length}{" "}
              accounts
            </p>
          </div>
        </div>

        {/* ✅ Download Button */}
        <button
          onClick={handleDownloadPDF}
          disabled={filterAccount === "all"}
          className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-[#E63946] to-[#C1121F] text-white text-sm font-semibold rounded-xl shadow-[0_4px_15px_rgba(230,57,70,0.35)] hover:-translate-y-0.5 hover:shadow-lg transition-all disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <Download size={16} /> Download PDF
        </button>
      </div>

      {/* Filters */}
      <div className="bg-[#140608] border border-[#E63946]/20 rounded-[18px] p-4">
        <div className="flex flex-col gap-3">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search
                size={14}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500"
              />
              <input
                type="text"
                placeholder="Search by account, description, amount..."
                className="w-full bg-white/5 border border-[#E63946]/20 rounded-xl py-2.5 pl-9 pr-4 text-sm text-white placeholder-slate-600 outline-none focus:border-[#E63946] focus:bg-[#E63946]/5 transition-all"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setVisibleCount(15);
                }}
              />
            </div>

            {accounts.length > 0 && (
              <div className="relative min-w-[200px]">
                <Filter
                  size={14}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500"
                />
                <select
                  value={filterAccount}
                  onChange={(e) => {
                    setFilterAccount(e.target.value);
                    setVisibleCount(15);
                  }}
                  className="w-full bg-[#140608] border border-[#E63946]/20 rounded-xl py-2.5 pl-9 pr-4 text-sm text-white outline-none focus:border-[#E63946] focus:bg-[#E63946]/5 transition-all appearance-none cursor-pointer"
                >
                  <option value="all">All Accounts</option>
                  {accounts.map((acc) => (
                    <option key={acc} value={acc}>
                      Account: {acc}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-3 items-end">
            <div className="flex-1">
              <label className="text-[10px] text-slate-400 uppercase tracking-wider mb-1 block">
                From Date
              </label>
              <div className="relative">
                <Calendar
                  size={14}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500"
                />
                <input
                  type="date"
                  value={dateFrom}
                  onChange={(e) => {
                    setDateFrom(e.target.value);
                    setVisibleCount(15);
                  }}
                  className="w-full bg-white/5 border border-[#E63946]/20 rounded-xl py-2.5 pl-9 pr-4 text-sm text-white outline-none focus:border-[#E63946] focus:bg-[#E63946]/5 transition-all"
                />
              </div>
            </div>
            <div className="flex-1">
              <label className="text-[10px] text-slate-400 uppercase tracking-wider mb-1 block">
                To Date
              </label>
              <div className="relative">
                <Calendar
                  size={14}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500"
                />
                <input
                  type="date"
                  value={dateTo}
                  onChange={(e) => {
                    setDateTo(e.target.value);
                    setVisibleCount(15);
                  }}
                  className="w-full bg-white/5 border border-[#E63946]/20 rounded-xl py-2.5 pl-9 pr-4 text-sm text-white outline-none focus:border-[#E63946] focus:bg-[#E63946]/5 transition-all"
                />
              </div>
            </div>
            {hasActiveFilters && (
              <button
                onClick={resetFilters}
                className="p-2.5 rounded-xl bg-white/5 border border-[#E63946]/20 text-slate-400 hover:text-white hover:bg-white/10 transition-all flex-shrink-0"
                title="Clear all filters"
              >
                <X size={16} />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Transactions List */}
      <div className="bg-[#140608] border border-[#E63946]/20 rounded-[18px] overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#E63946]/15">
          <h3 className="font-semibold text-white">Transaction Records</h3>
          <span className="text-xs text-slate-400">
            {filteredTransactions.length === 0
              ? "0 records"
              : `Showing ${visibleTransactions.length} of ${filteredTransactions.length}`}
          </span>
        </div>

        {filteredTransactions.length === 0 ? (
          <div className="py-16 text-center flex flex-col items-center gap-3">
            <FileText size={48} className="text-slate-700" />
            <p className="text-slate-400 font-medium">No transactions found</p>
            <p className="text-xs text-slate-500">
              {transactions.length === 0
                ? "You don't have any transactions yet."
                : "Try adjusting your search or filter."}
            </p>
          </div>
        ) : (
          <div className="divide-y divide-[#E63946]/10">
            {visibleTransactions.map((item) => {
              const isOpen = expandedId === item.id || expandedId === item._id;
              const isNegative = (item.amount || 0) < 0;
              const itemId = item.id || item._id;

              return (
                <div
                  key={itemId}
                  className="px-5 py-4 hover:bg-white/3 transition-all"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <div
                        className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${isNegative ? "bg-red-500/20 border border-red-500/30 text-red-400" : "bg-emerald-500/20 border border-emerald-500/30 text-emerald-400"}`}
                      >
                        {isNegative ? "−" : "+"}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-white capitalize truncate">
                          {item.description || "Transaction"}
                        </p>
                        <p className="text-xs text-slate-400 font-mono">
                          #{item.account}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span
                        className={`hidden md:block text-xs font-semibold ${isNegative ? "text-red-400" : "text-emerald-400"}`}
                      >
                        {formatCurrency(item.amount)}
                      </span>
                      <span className="hidden sm:block text-[10px] px-2 py-1 rounded-full bg-[#E63946]/20 text-[#E63946] border border-[#E63946]/30 uppercase font-bold max-w-[200px] truncate">
                        {item.type}
                      </span>
                      {item.branch === "NA" && (
                        <span className="text-[10px] px-2 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-bold">
                          EXTERNAL
                        </span>
                      )}
                      <button
                        onClick={() => toggleExpand(itemId)}
                        className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 transition-all"
                      >
                        {isOpen ? (
                          <ChevronUp size={14} className="text-slate-400" />
                        ) : (
                          <ChevronDown size={14} className="text-slate-400" />
                        )}
                      </button>
                    </div>
                  </div>

                  {isOpen && (
                    <div className="mt-3 pt-3 border-t border-[#E63946]/15">
                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                        <div>
                          <p className="text-[10px] text-slate-400 uppercase tracking-wide">
                            Account
                          </p>
                          <p className="text-sm text-white font-mono">
                            {item.account}
                          </p>
                        </div>
                        <div>
                          <p className="text-[10px] text-slate-400 uppercase tracking-wide">
                            Amount
                          </p>
                          <p
                            className={`text-sm font-semibold ${isNegative ? "text-red-400" : "text-emerald-400"}`}
                          >
                            {formatCurrency(item.amount)}
                          </p>
                        </div>
                        <div>
                          <p className="text-[10px] text-slate-400 uppercase tracking-wide">
                            Type
                          </p>
                          <p className="text-sm text-white">{item.type}</p>
                        </div>
                        <div>
                          <p className="text-[10px] text-slate-400 uppercase tracking-wide">
                            Branch
                          </p>
                          <p className="text-sm text-white">
                            {item.branch || "N/A"}
                          </p>
                        </div>
                        <div className="col-span-2">
                          <p className="text-[10px] text-slate-400 uppercase tracking-wide">
                            Description
                          </p>
                          <p className="text-sm text-[#E63946] font-semibold break-words">
                            {item.description}
                          </p>
                        </div>
                        <div>
                          <p className="text-[10px] text-slate-400 uppercase tracking-wide">
                            Date
                          </p>
                          <p className="text-sm text-white">
                            {new Date(item.date).toLocaleDateString("en-IN", {
                              day: "2-digit",
                              month: "2-digit",
                              year: "numeric",
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {hasMore && (
          <div className="px-5 py-4 border-t border-[#E63946]/15 flex justify-center">
            <button
              onClick={() => setVisibleCount((c) => c + 15)}
              className="px-5 py-2 rounded-xl bg-[#E63946]/15 border border-[#E63946]/30 text-[#E63946] text-sm font-semibold hover:bg-[#E63946]/25 transition-all"
            >
              Show More
            </button>
          </div>
        )}
      </div>

      {/* ✅ CONSUMER ACCOUNT STATEMENT MODAL */}
      {showStatementModal && selectedAccountForStatement && (
        <ConsumerAccountStatementModal
          account={selectedAccountForStatement}
          onClose={() => {
            setShowStatementModal(false);
            setSelectedAccountForStatement(null);
          }}
        />
      )}
    </div>
  );
}