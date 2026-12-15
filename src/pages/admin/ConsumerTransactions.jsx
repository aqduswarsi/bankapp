import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  Search, X, ChevronDown, ChevronUp, FileText, ArrowLeft,
  ArrowRightLeft, Filter
} from "lucide-react";

export default function ConsumerTransactions() {
  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  
  const urlConsumerId = queryParams.get('consumerId');
  const urlConsumerName = queryParams.get('name') || 'Unknown';

  const [consumerId, setConsumerId] = useState(urlConsumerId);
  const [consumerName, setConsumerName] = useState(urlConsumerName);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filterAccount, setFilterAccount] = useState("all");
  const [accounts, setAccounts] = useState([]);
  const [expandedId, setExpandedId] = useState(null);
  const [visibleCount, setVisibleCount] = useState(10);

  // ✅ Agar URL se nahi mila toh localStorage se lo
  useEffect(() => {
    if (!urlConsumerId) {
      const data = localStorage.getItem('glbpay_consumer_txns');
      if (data) {
        try {
          const parsed = JSON.parse(data);
          setConsumerId(parsed.consumerId);
          setConsumerName(parsed.name || 'Unknown');
        } catch (e) {
          console.error("Error parsing consumer data:", e);
        }
      }
    }
  }, [urlConsumerId]);

  useEffect(() => {
    if (consumerId) {
      fetchTransactions();
    } else {
      setLoading(false);
    }
  }, [consumerId]);

  const fetchTransactions = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("glbpay_admin_token");

      const res = await fetch(
        `https://glbpay-master.onrender.com/api/home/consumer-txn/${consumerId}?limit=100`,
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      const data = await res.json();
      console.log("📊 Consumer Transactions:", data);

      if (data.total > 0) {
        setTransactions(data.data);
      } else {
        setTransactions([]);
      }

    } catch (error) {
      console.error("Error fetching consumer transactions:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const uniqueAccounts = [...new Set(transactions.map(t => t.account).filter(Boolean))];
    setAccounts(uniqueAccounts);
  }, [transactions]);

  const filteredTransactions = transactions.filter((item) => {
    if (filterAccount !== "all" && item.account?.toString() !== filterAccount) {
      return false;
    }
    const searchLower = search.toLowerCase();
    return (
      item.account?.toString().includes(searchLower) ||
      item.description?.toLowerCase().includes(searchLower) ||
      item.branch?.toLowerCase().includes(searchLower)
    );
  });

  const visibleTransactions = filteredTransactions.slice(0, visibleCount);
  const hasMore = filteredTransactions.length > visibleCount;

  const toggleExpand = (id) => setExpandedId(expandedId === id ? null : id);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 2,
    }).format(amount || 0);
  };

  // ✅ BACK BUTTON — Navigate back to consumers tab
  const goBack = () => {
    window.dispatchEvent(new CustomEvent('navigate', { detail: 'consumers' }));
  };

  if (loading) {
    return (
      <div className="flex flex-col gap-5 animate-fade-up">
        <div className="bg-gradient-to-r from-blue-600/20 to-blue-500/10 border border-blue-500/20 rounded-[18px] p-5 sm:p-6">
          <div className="flex items-center gap-3">
            <button onClick={goBack} className="p-2 rounded-xl bg-white/5 border border-blue-500/20 hover:bg-white/10 transition-all">
              <ArrowLeft size={18} className="text-blue-400" />
            </button>
            <div className="w-11 h-11 rounded-xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center">
              <ArrowRightLeft size={20} className="text-blue-400" />
            </div>
            <div>
              <h2 className="font-bold text-white text-xl">Transactions of: {consumerName}</h2>
              <p className="text-sm text-slate-400 mt-0.5">Loading transactions...</p>
            </div>
          </div>
        </div>
        <div className="bg-gradient-card border border-blue-500/10 rounded-[18px] p-12 text-center">
          <div className="text-slate-500">Loading...</div>
        </div>
      </div>
    );
  }

  if (!consumerId) {
    return (
      <div className="flex flex-col gap-5 animate-fade-up">
        <div className="bg-gradient-to-r from-blue-600/20 to-blue-500/10 border border-blue-500/20 rounded-[18px] p-5 sm:p-6">
          <div className="flex items-center gap-3">
            <button onClick={goBack} className="p-2 rounded-xl bg-white/5 border border-blue-500/20 hover:bg-white/10 transition-all">
              <ArrowLeft size={18} className="text-blue-400" />
            </button>
            <div>
              <h2 className="font-bold text-white text-xl">No Consumer Selected</h2>
              <p className="text-sm text-slate-400 mt-0.5">Please go back and select a consumer</p>
            </div>
          </div>
        </div>
        <div className="bg-gradient-card border border-blue-500/10 rounded-[18px] p-12 text-center">
          <FileText size={48} className="text-slate-700 mx-auto mb-4" />
          <p className="text-slate-500">No consumer data found.</p>
          <button onClick={goBack} className="mt-4 px-6 py-2.5 bg-blue-500/20 text-blue-400 rounded-xl hover:bg-blue-500/30 transition-all">
            Go Back to Consumers
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-5 animate-fade-up">

      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600/20 to-blue-500/10 border border-blue-500/20 rounded-[18px] p-5 sm:p-6">
        <div className="flex items-center gap-3 flex-wrap">
          <button
            onClick={goBack}
            className="p-2 rounded-xl bg-white/5 border border-blue-500/20 hover:bg-white/10 transition-all"
            title="Back to Consumers"
          >
            <ArrowLeft size={18} className="text-blue-400" />
          </button>
          <div className="w-11 h-11 rounded-xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center flex-shrink-0">
            <ArrowRightLeft size={20} className="text-blue-400" />
          </div>
          <div>
            <h2 className="font-bold text-white text-xl">Transactions of: {consumerName}</h2>
            <p className="text-sm text-slate-400 mt-0.5">
              Consumer ID: {consumerId} • {transactions.length} total transactions
            </p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-gradient-card border border-blue-500/10 rounded-[18px] p-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              placeholder="Search by account, description..."
              className="w-full bg-white/5 border border-blue-500/15 rounded-xl py-2.5 pl-9 pr-4 text-sm text-white placeholder-slate-600 outline-none focus:border-blue-400 focus:bg-blue-500/5 transition-all"
              value={search}
              onChange={(e) => { setSearch(e.target.value); setVisibleCount(10); }}
            />
          </div>

          {accounts.length > 0 && (
            <div className="relative min-w-[180px]">
              <Filter size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
              <select
                value={filterAccount}
                onChange={(e) => { setFilterAccount(e.target.value); setVisibleCount(10); }}
                className="w-full bg-white/5 border border-blue-500/15 rounded-xl py-2.5 pl-9 pr-4 text-sm text-white outline-none focus:border-blue-400 focus:bg-blue-500/5 transition-all appearance-none"
              >
                <option value="all">All Accounts</option>
                {accounts.map(acc => (
                  <option key={acc} value={acc}>Account: {acc}</option>
                ))}
              </select>
            </div>
          )}

          {(search || filterAccount !== "all") && (
            <button
              onClick={() => { setSearch(""); setFilterAccount("all"); setVisibleCount(10); }}
              className="p-2.5 rounded-xl bg-white/5 border border-blue-500/15 text-slate-400 hover:text-white hover:bg-white/10 transition-all"
            >
              <X size={14} />
            </button>
          )}
        </div>
      </div>

      {/* Transactions List */}
      <div className="bg-gradient-card border border-blue-500/10 rounded-[18px] overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-blue-500/10">
          <h3 className="font-semibold text-white">Transaction Records</h3>
          <span className="text-xs text-slate-500">
            {filteredTransactions.length === 0 ? "0 records" : `Showing ${visibleTransactions.length} of ${filteredTransactions.length}`}
          </span>
        </div>

        {filteredTransactions.length === 0 ? (
          <div className="py-16 text-center flex flex-col items-center gap-3">
            <FileText size={48} className="text-slate-700" />
            <p className="text-slate-500 font-medium">No transactions found</p>
            <p className="text-xs text-slate-600">
              {transactions.length === 0 ? "This consumer has no transactions yet." : "Try adjusting your search or filter."}
            </p>
          </div>
        ) : (
          <div className="divide-y divide-blue-500/5">
            {visibleTransactions.map((item) => {
              const isOpen = expandedId === item.id;
              const isNegative = (item.amount || 0) < 0;
              return (
                <div key={item.id} className="px-5 py-4 hover:bg-white/3 transition-all">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <div className="w-9 h-9 rounded-full bg-blue-500/20 border border-blue-500/30 flex items-center justify-center text-xs font-bold text-blue-400 flex-shrink-0">
                        {item.description?.[0]?.toUpperCase() || 'T'}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-white capitalize truncate">
                          {item.description || 'Transaction'}
                        </p>
                        <p className="text-xs text-slate-400 font-mono">#{item.account}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className={`hidden md:block text-xs font-semibold ${isNegative ? "text-red-400" : "text-emerald-400"}`}>
                        {formatCurrency(item.amount)}
                      </span>
                      <span className="hidden sm:block text-[10px] px-2 py-1 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/30 uppercase font-bold max-w-[200px] truncate">
                        {item.type}
                      </span>
                      {item.branch === 'NA' && (
                        <span className="text-[10px] px-2 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-bold">
                          EXTERNAL
                        </span>
                      )}
                      <button onClick={() => toggleExpand(item.id)} className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 transition-all">
                        {isOpen ? <ChevronUp size={14} className="text-slate-400" /> : <ChevronDown size={14} className="text-slate-400" />}
                      </button>
                    </div>
                  </div>

                  {isOpen && (
                    <div className="mt-3 pt-3 border-t border-blue-500/10">
                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                        <div>
                          <p className="text-[10px] text-slate-500 uppercase tracking-wide">Account</p>
                          <p className="text-sm text-white font-mono">{item.account}</p>
                        </div>
                        <div>
                          <p className="text-[10px] text-slate-500 uppercase tracking-wide">Amount</p>
                          <p className={`text-sm font-semibold ${isNegative ? "text-red-400" : "text-emerald-400"}`}>
                            {formatCurrency(item.amount)}
                          </p>
                        </div>
                        <div>
                          <p className="text-[10px] text-slate-500 uppercase tracking-wide">Type</p>
                          <p className="text-sm text-white">{item.type}</p>
                        </div>
                        <div>
                          <p className="text-[10px] text-slate-500 uppercase tracking-wide">Branch</p>
                          <p className="text-sm text-white">{item.branch || 'N/A'}</p>
                        </div>
                        <div className="col-span-2">
                          <p className="text-[10px] text-slate-500 uppercase tracking-wide">Description</p>
                          <p className="text-sm text-blue-400 font-semibold break-words">{item.description}</p>
                        </div>
                        <div>
                          <p className="text-[10px] text-slate-500 uppercase tracking-wide">Date</p>
                          <p className="text-sm text-white">
                            {new Date(item.date).toLocaleDateString('en-IN', {
                              day: '2-digit', month: '2-digit', year: 'numeric',
                              hour: '2-digit', minute: '2-digit'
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
            <button onClick={() => setVisibleCount((c) => c + 10)} className="px-5 py-2 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-semibold hover:bg-blue-500/20 transition-all">
              Show More
            </button>
          </div>
        )}
      </div>
    </div>
  );
}