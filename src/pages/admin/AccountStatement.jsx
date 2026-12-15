import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  Search, Calendar, Download, FileText, ArrowLeft,
  ChevronDown, ChevronUp, Printer, Eye
} from "lucide-react";

export default function AccountStatement() {
  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const accountNumber = queryParams.get('account') || '';

  const [account, setAccount] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [summary, setSummary] = useState({});
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("current_month");
  const [search, setSearch] = useState("");
  const [expandedId, setExpandedId] = useState(null);

  const filters = [
    { value: "current_month", label: "Current Month" },
    { value: "prev_month", label: "Previous Month" },
    { value: "current_year", label: "Current Year" },
  ];

  useEffect(() => {
    if (accountNumber) {
      fetchStatement();
    }
  }, [accountNumber, filter]);

  const fetchStatement = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("glbpay_admin_token");
      const res = await fetch(
        `https://glbpay-master.onrender.com/api/home/statement/${accountNumber}?filter=${filter}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      const data = await res.json();
      console.log("📊 Statement:", data);
      setAccount(data.account);
      setSummary(data.summary);
      setTransactions(data.transactions || []);
    } catch (error) {
      console.error("Statement error:", error);
    } finally {
      setLoading(false);
    }
  };

  const goBack = () => {
    navigate('/dashboard');
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 2,
    }).format(amount || 0);
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-IN', {
      day: '2-digit', month: '2-digit', year: 'numeric'
    });
  };

  const filteredTransactions = transactions.filter(t =>
    t.particulars?.toLowerCase().includes(search.toLowerCase()) ||
    t.ref?.includes(search)
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-blue-400 border-t-transparent rounded-full animate-spin" />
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
          >
            <ArrowLeft size={18} className="text-blue-400" />
          </button>
          <div className="w-11 h-11 rounded-xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center">
            <FileText size={20} className="text-blue-400" />
          </div>
          <div>
            <h2 className="font-bold text-white text-xl">Account Statement</h2>
            <p className="text-sm text-slate-400 mt-0.5">
              {account?.holder} • #{account?.number}
            </p>
          </div>
        </div>
      </div>

      {/* Account Info + Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gradient-card border border-blue-500/10 rounded-[18px] p-4">
          <p className="text-xs text-slate-500">Account Number</p>
          <p className="text-lg font-bold text-white">#{account?.number}</p>
        </div>
        <div className="bg-gradient-card border border-blue-500/10 rounded-[18px] p-4">
          <p className="text-xs text-slate-500">Holder Name</p>
          <p className="text-lg font-bold text-white">{account?.holder}</p>
        </div>
        <div className="bg-gradient-card border border-blue-500/10 rounded-[18px] p-4">
          <p className="text-xs text-slate-500">Branch</p>
          <p className="text-lg font-bold text-white">{account?.branch}</p>
        </div>
        <div className="bg-gradient-card border border-blue-500/10 rounded-[18px] p-4">
          <p className="text-xs text-slate-500">Closing Balance</p>
          <p className="text-lg font-bold text-emerald-400">{formatCurrency(summary.closing)}</p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="bg-[#06120a] border border-blue-500/10 rounded-[18px] p-4">
          <p className="text-xs text-slate-500">Opening Balance</p>
          <p className="text-lg font-bold text-white">{formatCurrency(summary.opening)}</p>
        </div>
        <div className="bg-[#06120a] border border-blue-500/10 rounded-[18px] p-4">
          <p className="text-xs text-slate-500">Total Credits</p>
          <p className="text-lg font-bold text-emerald-400">{formatCurrency(summary.credits)}</p>
        </div>
        <div className="bg-[#06120a] border border-blue-500/10 rounded-[18px] p-4">
          <p className="text-xs text-slate-500">Total Debits</p>
          <p className="text-lg font-bold text-red-400">{formatCurrency(summary.debits)}</p>
        </div>
        <div className="bg-[#06120a] border border-blue-500/10 rounded-[18px] p-4">
          <p className="text-xs text-slate-500">Total Transactions</p>
          <p className="text-lg font-bold text-white">{transactions.length}</p>
        </div>
      </div>

      {/* Filters + Search */}
      <div className="bg-gradient-card border border-blue-500/10 rounded-[18px] p-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f.value}
                onClick={() => setFilter(f.value)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  filter === f.value
                    ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                    : 'bg-white/5 text-slate-400 border border-blue-500/10 hover:bg-white/10'
                }`}
              >
                <Calendar size={14} className="inline mr-1.5" />
                {f.label}
              </button>
            ))}
          </div>
          <div className="relative flex-1">
            <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              placeholder="Search by particulars or ref no..."
              className="w-full bg-white/5 border border-blue-500/15 rounded-xl py-2 pl-9 pr-4 text-sm text-white placeholder-slate-600 outline-none focus:border-blue-400"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <button
            className="px-4 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/20 transition-all text-sm font-semibold flex items-center gap-2"
            onClick={() => window.print()}
          >
            <Download size={16} /> Download PDF
          </button>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="bg-gradient-card border border-blue-500/10 rounded-[18px] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-blue-500/10">
                <th className="text-left px-4 py-3 text-xs text-slate-500 font-semibold uppercase">#</th>
                <th className="text-left px-4 py-3 text-xs text-slate-500 font-semibold uppercase">Date</th>
                <th className="text-left px-4 py-3 text-xs text-slate-500 font-semibold uppercase">Particulars</th>
                <th className="text-left px-4 py-3 text-xs text-slate-500 font-semibold uppercase">Ref No</th>
                <th className="text-right px-4 py-3 text-xs text-slate-500 font-semibold uppercase">Withdrawal</th>
                <th className="text-right px-4 py-3 text-xs text-slate-500 font-semibold uppercase">Deposit</th>
                <th className="text-right px-4 py-3 text-xs text-slate-500 font-semibold uppercase">Balance</th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.length === 0 ? (
                <tr>
                  <td colSpan="7" className="text-center py-8 text-slate-500">No transactions found</td>
                </tr>
              ) : (
                filteredTransactions.map((t, i) => (
                  <tr key={i} className="border-b border-blue-500/5 hover:bg-white/3 transition-all">
                    <td className="px-4 py-3 text-slate-500 text-xs">{i + 1}</td>
                    <td className="px-4 py-3 text-slate-300">{formatDate(t.date)}</td>
                    <td className="px-4 py-3 text-white">{t.particulars}</td>
                    <td className="px-4 py-3 text-slate-500 text-xs font-mono">{t.ref}</td>
                    <td className="px-4 py-3 text-right text-red-400">{t.withdrawal > 0 ? formatCurrency(t.withdrawal) : '—'}</td>
                    <td className="px-4 py-3 text-right text-emerald-400">{t.deposit > 0 ? formatCurrency(t.deposit) : '—'}</td>
                    <td className="px-4 py-3 text-right text-white font-semibold">{formatCurrency(t.balance)}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}