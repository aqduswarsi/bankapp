import { useState, useEffect } from "react";
import {
  Search, X,
  ChevronDown, ChevronUp, FileText, ArrowRightLeft
} from "lucide-react";

export default function TransactionList() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [expandedId, setExpandedId] = useState(null);
  const [visibleCount, setVisibleCount] = useState(10);

  // A record counts as a UPI transaction if its deposit_by is NOT
  // one of the standard renewal deposit types (BANK / ONLINE).
  const isUpiTransaction = (item) => {
    const depositBy = (item.deposit_by || "").trim().toUpperCase();
    return depositBy !== "BANK" && depositBy !== "ONLINE";
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("glbpay_admin_token");
      const res = await fetch("https://glbpay-master.onrender.com/api/home/fetch-all-renuwal-list", {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      const rawList = data.data || [];

      // Keep only UPI / transfer entries (everything that isn't a real renewal)
      const list = rawList
        .filter(isUpiTransaction)
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      setTransactions(list);
    } catch (error) {
      console.error("Error fetching UPI transactions:", error);
    } finally {
      setLoading(false);
    }
  };

  const filtered = transactions.filter((item) => {
    const searchLower = search.toLowerCase();
    return (
      item.accountno?.toString().includes(searchLower) ||
      item.holdername?.toLowerCase().includes(searchLower) ||
      item.branch?.toLowerCase().includes(searchLower) ||
      item.deposit_by?.toLowerCase().includes(searchLower)
    );
  });

  const visibleTransactions = filtered.slice(0, visibleCount);
  const hasMore = filtered.length > visibleCount;

  const handleSearchChange = (value) => {
    setSearch(value);
    setVisibleCount(10);
  };

  const toggleExpand = (id) => setExpandedId(expandedId === id ? null : id);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 2,
    }).format(amount || 0);
  };

  return (
    <div className="flex flex-col gap-5 animate-fade-up">

      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600/20 to-blue-500/10 border border-blue-500/20 rounded-[18px] p-5 sm:p-6">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center flex-shrink-0">
            <ArrowRightLeft size={20} className="text-blue-400" />
          </div>
          <div>
            <h2 className="font-bold text-white text-xl">Transactions</h2>
            <p className="text-sm text-slate-400 mt-0.5">View all UPI and Bank transactions</p>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="bg-gradient-card border border-blue-500/10 rounded-[18px] p-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              placeholder="Search by name, account no, branch..."
              className="w-full bg-white/5 border border-blue-500/15 rounded-xl py-2.5 pl-9 pr-4 text-sm text-white placeholder-slate-600 outline-none focus:border-blue-400 focus:bg-blue-500/5 transition-all"
              value={search}
              onChange={(e) => handleSearchChange(e.target.value)}
            />
          </div>
          {search && (
            <button
              onClick={() => handleSearchChange("")}
              className="p-2.5 rounded-xl bg-white/5 border border-blue-500/15 text-slate-400 hover:text-white hover:bg-white/10 transition-all"
            >
              <X size={14} />
            </button>
          )}
        </div>
      </div>

      {/* List */}
      <div className="bg-gradient-card border border-blue-500/10 rounded-[18px] overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-blue-500/10">
          <h3 className="font-semibold text-white">Transaction Records</h3>
          <span className="text-xs text-slate-500">
            {filtered.length === 0 ? "0 records" : `Showing ${visibleTransactions.length} of ${filtered.length}`}
          </span>
        </div>

        {loading ? (
          <div className="py-12 text-center text-slate-500 text-sm">Loading...</div>
        ) : filtered.length === 0 ? (
          <div className="py-16 text-center flex flex-col items-center gap-3">
            <FileText size={48} className="text-slate-700" />
            <p className="text-slate-500 font-medium">No UPI transactions found</p>
            <p className="text-xs text-slate-600">Try adjusting your search.</p>
          </div>
        ) : (
          <div className="divide-y divide-blue-500/5">
            {visibleTransactions.map((item) => {
              const isOpen = expandedId === item._id;
              const isNegative = (item.deposit_amount || 0) < 0;
              return (
                <div key={item._id} className="px-5 py-4 hover:bg-white/3 transition-all">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <div className="w-9 h-9 rounded-full bg-blue-500/20 border border-blue-500/30 flex items-center justify-center text-xs font-bold text-blue-400 flex-shrink-0">
                        {item.holdername?.[0]?.toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-white capitalize truncate">{item.holdername}</p>
                        <p className="text-xs text-slate-400 font-mono">#{item.accountno}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className={`hidden md:block text-xs font-semibold ${isNegative ? "text-red-400" : "text-emerald-400"}`}>
                        {formatCurrency(item.deposit_amount)}
                      </span>
                      <span className="hidden sm:block text-[10px] px-2 py-1 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/30 uppercase font-bold max-w-[220px] truncate">
                        {item.deposit_by}
                      </span>
                      <button
                        onClick={() => toggleExpand(item._id)}
                        className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 transition-all"
                      >
                        {isOpen
                          ? <ChevronUp size={14} className="text-slate-400" />
                          : <ChevronDown size={14} className="text-slate-400" />}
                      </button>
                    </div>
                  </div>

                  {isOpen && (
                    <div className="mt-3 pt-3 border-t border-blue-500/10">
                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                        <div>
                          <p className="text-[10px] text-slate-500 uppercase tracking-wide">Account No</p>
                          <p className="text-sm text-white font-mono">{item.accountno}</p>
                        </div>
                        <div>
                          <p className="text-[10px] text-slate-500 uppercase tracking-wide">Holder Name</p>
                          <p className="text-sm text-white capitalize">{item.holdername}</p>
                        </div>
                        <div>
                          <p className="text-[10px] text-slate-500 uppercase tracking-wide">Phone</p>
                          <p className="text-sm text-white">{item.phone}</p>
                        </div>
                        <div>
                          <p className="text-[10px] text-slate-500 uppercase tracking-wide">Branch</p>
                          <p className="text-sm text-white capitalize">{item.branch}</p>
                        </div>
                        <div>
                          <p className="text-[10px] text-slate-500 uppercase tracking-wide">Amount</p>
                          <p className={`text-sm font-semibold ${isNegative ? "text-red-400" : "text-emerald-400"}`}>
                            {formatCurrency(item.deposit_amount)}
                          </p>
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                          <p className="text-[10px] text-slate-500 uppercase tracking-wide">Transaction Detail</p>
                          <p className="text-sm text-blue-400 font-semibold break-words">{item.deposit_by}</p>
                        </div>
                        <div>
                          <p className="text-[10px] text-slate-500 uppercase tracking-wide">Date</p>
                          <p className="text-sm text-white">
                            {new Date(item.createdAt).toLocaleDateString('en-IN', {
                              day: '2-digit', month: '2-digit', year: 'numeric'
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
          <div className="px-5 py-4 border-t border-blue-500/10 flex justify-center">
            <button
              onClick={() => setVisibleCount((c) => c + 10)}
              className="px-5 py-2 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-semibold hover:bg-blue-500/20 transition-all"
            >
              Show More
            </button>
          </div>
        )}
      </div>
    </div>
  );
}