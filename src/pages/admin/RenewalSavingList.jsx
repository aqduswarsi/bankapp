import { useState, useEffect } from "react";
import {
  Search, Eye, Plus, Trash2, Edit,
  Calendar, CreditCard, Wallet,
  AlertCircle, Filter, X,
  ChevronDown, ChevronUp, FileText
} from "lucide-react";

export default function RenewalSavingList() {
  const [renewals, setRenewals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [expandedId, setExpandedId] = useState(null);
  
  // Delete States
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [renewalToDelete, setRenewalToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  // Edit States
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingRenewal, setEditingRenewal] = useState(null);
  const [updating, setUpdating] = useState(false);

  const [stats, setStats] = useState({
    totalRecords: 0,
    totalDeposit: 0,
  });

  // Only these deposit_by values count as actual renewal deposits.
  // Anything else (e.g. "UPI TO VANSH TRIPA (8956002500@GLBPAY)") is a
  // UPI/internal transfer, not a renewal, so it gets filtered out.
  const isActualRenewal = (item) => {
    const depositBy = (item.deposit_by || "").trim().toUpperCase();
    return depositBy === "BANK" || depositBy === "ONLINE";
  };

  useEffect(() => {
    fetchRenewals();
  }, []);

  const fetchRenewals = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("glbpay_admin_token");
      const res = await fetch("https://glbpay-master.onrender.com/api/home/fetch-all-renuwal-list", {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      const rawList = data.data || [];

      // Filter out UPI transaction entries, keep only real renewal records
      const list = rawList.filter(isActualRenewal);
      setRenewals(list);

      const total = list.length;
      const totalDeposit = list.reduce((sum, item) => sum + (item.deposit_amount || 0), 0);

      setStats({ totalRecords: total, totalDeposit });
    } catch (error) {
      console.error("Error fetching renewals:", error);
    } finally {
      setLoading(false);
    }
  };

  // ── DELETE HANDLER ──
  const handleDeleteClick = (renewal) => {
    setRenewalToDelete(renewal);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    if (!renewalToDelete) return;
    setDeleting(true);
    try {
      const token = localStorage.getItem("glbpay_admin_token");
      const res = await fetch(`https://glbpay-master.onrender.com/api/home/delete-renuwal-saving/${renewalToDelete._id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      const result = await res.json();
      
      if (res.ok) {
        const updatedList = renewals.filter(r => r._id !== renewalToDelete._id);
        setRenewals(updatedList);
        setShowDeleteModal(false);
        setRenewalToDelete(null);
        // Update stats
        const total = updatedList.length;
        const totalDeposit = updatedList.reduce((sum, item) => sum + (item.deposit_amount || 0), 0);
        setStats({ totalRecords: total, totalDeposit });
        alert("Renewal deleted successfully!");
      } else {
        alert(result.msg || "Failed to delete renewal.");
      }
    } catch (error) {
      console.error("Delete error:", error);
      alert("Something went wrong.");
    } finally {
      setDeleting(false);
    }
  };

  // ── EDIT HANDLER ──
  const handleEditClick = (renewal) => {
    setEditingRenewal({ ...renewal });
    setShowEditModal(true);
  };

  const handleEditChange = (e) => {
    setEditingRenewal({ ...editingRenewal, [e.target.name]: e.target.value });
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    if (!editingRenewal) return;
    setUpdating(true);
    try {
      const token = localStorage.getItem("glbpay_admin_token");
      const payload = {
        accountno: editingRenewal.accountno,
        holdername: editingRenewal.holdername,
        phone: editingRenewal.phone,
        branch: editingRenewal.branch,
        deposit_amount: parseFloat(editingRenewal.deposit_amount),
        deposit_by: editingRenewal.deposit_by
      };

      const res = await fetch(`https://glbpay-master.onrender.com/api/home/update-renuwal-saving/${editingRenewal._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });
      const result = await res.json();
      
      if (res.ok) {
        setRenewals(renewals.map(r => r._id === editingRenewal._id ? result.data : r));
        setShowEditModal(false);
        setEditingRenewal(null);
        alert("Renewal updated successfully!");
        fetchRenewals();
      } else {
        alert(result.msg || "Failed to update renewal.");
      }
    } catch (error) {
      console.error("Update error:", error);
      alert("Something went wrong.");
    } finally {
      setUpdating(false);
    }
  };

  const filtered = renewals.filter((item) => {
    const searchLower = search.toLowerCase();
    return (
      item.accountno?.toString().includes(searchLower) ||
      item.holdername?.toLowerCase().includes(searchLower) ||
      item.branch?.toLowerCase().includes(searchLower) ||
      item.deposit_by?.toLowerCase().includes(searchLower)
    );
  });

  const toggleExpand = (id) => setExpandedId(expandedId === id ? null : id);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 2,
    }).format(amount || 0);
  };

  const goToAddRenewal = () => {
    window.dispatchEvent(new CustomEvent('navigate', { detail: 'renewal-savings' }));
  };

  const inputCls = "w-full bg-white/5 border border-blue-500/15 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-600 outline-none focus:border-blue-400 focus:bg-blue-500/5 transition-all";
  const labelCls = "block text-xs font-medium text-slate-400 mb-1.5";

  return (
    <div className="flex flex-col gap-5 animate-fade-up">

      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-600/20 to-emerald-500/10 border border-emerald-500/20 rounded-[18px] p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="font-bold text-white text-xl">Renewal Savings List</h2>
            <p className="text-sm text-slate-400 mt-0.5">View and manage all renewal savings records</p>
          </div>
          <button
            onClick={goToAddRenewal}
            className="flex items-center gap-2 px-4 py-2.5 bg-gradient-brand text-white font-semibold rounded-xl shadow-blue hover:-translate-y-0.5 hover:shadow-xl transition-all text-sm whitespace-nowrap"
          >
            <Plus size={16} /> Add New Renewal
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-gradient-card border border-blue-500/10 rounded-[18px] p-4 text-center">
          <p className="text-[10px] text-slate-500 uppercase tracking-wide mb-1">Total Records</p>
          <p className="text-2xl font-bold text-white">{stats.totalRecords}</p>
        </div>
        <div className="bg-gradient-card border border-blue-500/10 rounded-[18px] p-4 text-center">
          <p className="text-[10px] text-slate-500 uppercase tracking-wide mb-1">Total Deposit</p>
          <p className="text-2xl font-bold text-emerald-400">{formatCurrency(stats.totalDeposit)}</p>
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
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          {search && (
            <button
              onClick={() => setSearch("")}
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
          <h3 className="font-semibold text-white">Renewal Records</h3>
          <span className="text-xs text-slate-500">{filtered.length} records</span>
        </div>

        {loading ? (
          <div className="py-12 text-center text-slate-500 text-sm">Loading...</div>
        ) : filtered.length === 0 ? (
          <div className="py-16 text-center flex flex-col items-center gap-3">
            <FileText size={48} className="text-slate-700" />
            <p className="text-slate-500 font-medium">No records found</p>
            <p className="text-xs text-slate-600">Try adjusting your search or add a new renewal record.</p>
            <button
              onClick={goToAddRenewal}
              className="mt-2 flex items-center gap-2 px-4 py-2 bg-gradient-brand text-white font-semibold rounded-xl shadow-blue hover:-translate-y-0.5 transition-all text-sm"
            >
              <Plus size={16} /> Add New Renewal
            </button>
          </div>
        ) : (
          <div className="divide-y divide-blue-500/5">
            {filtered.map((item) => {
              const isOpen = expandedId === item._id;
              return (
                <div key={item._id} className="px-5 py-4 hover:bg-white/3 transition-all">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <div className="w-9 h-9 rounded-full bg-gradient-brand flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
                        {item.holdername?.[0]?.toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-white capitalize truncate">{item.holdername}</p>
                        <p className="text-xs text-slate-400 font-mono">#{item.accountno}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className="hidden md:block text-xs text-emerald-400 font-semibold">
                        {formatCurrency(item.deposit_amount)}
                      </span>
                      <span className="hidden sm:block text-[10px] px-2 py-1 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/30 uppercase font-bold">
                        {item.deposit_by}
                      </span>
                      {/* Edit Button */}
                      <button
                        onClick={() => handleEditClick(item)}
                        className="p-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 transition-all"
                        title="Edit Renewal"
                      >
                        <Edit size={14} />
                      </button>
                      {/* Delete Button */}
                      <button
                        onClick={() => handleDeleteClick(item)}
                        className="p-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 transition-all"
                        title="Delete Renewal"
                      >
                        <Trash2 size={14} />
                      </button>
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
                          <p className="text-[10px] text-slate-500 uppercase tracking-wide">Deposit Amount</p>
                          <p className="text-sm text-emerald-400 font-semibold">{formatCurrency(item.deposit_amount)}</p>
                        </div>
                        <div>
                          <p className="text-[10px] text-slate-500 uppercase tracking-wide">Deposit By</p>
                          <p className="text-sm text-blue-400 uppercase font-semibold">{item.deposit_by}</p>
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
      </div>

      {/* ── DELETE CONFIRM MODAL ── */}
      {showDeleteModal && renewalToDelete && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-up">
          <div className="bg-[#0c1a3a] border border-red-500/20 rounded-2xl max-w-md w-full p-6 shadow-2xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-red-500/20 border border-red-500/30 flex items-center justify-center">
                <AlertCircle size={28} className="text-red-400" />
              </div>
              <div>
                <h3 className="text-white font-bold text-lg">Delete Renewal Record</h3>
                <p className="text-xs text-slate-400">This action cannot be undone</p>
              </div>
            </div>

            <p className="text-sm text-slate-300 mb-6">
              Are you sure you want to delete renewal record for <span className="text-white font-semibold">{renewalToDelete.holdername}</span>?
              <br />
              <span className="text-xs text-slate-500">Account Number: #{renewalToDelete.accountno}</span>
            </p>

            <div className="flex gap-3">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="flex-1 py-2.5 bg-white/10 text-white font-medium rounded-xl hover:bg-white/20 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                disabled={deleting}
                className="flex-1 py-2.5 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-xl transition-all disabled:opacity-50"
              >
                {deleting ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── EDIT MODAL ── */}
      {showEditModal && editingRenewal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-up">
          <div className="bg-[#0c1a3a] border border-emerald-500/20 rounded-2xl max-w-lg w-full p-6 shadow-2xl relative">
            <button
              onClick={() => setShowEditModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white text-xl"
            >
              ✕
            </button>

            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center">
                <Edit size={24} className="text-emerald-400" />
              </div>
              <div>
                <h3 className="text-white font-bold text-lg">Edit Renewal</h3>
                <p className="text-xs text-slate-400">Update renewal record</p>
              </div>
            </div>

            <form onSubmit={handleEditSubmit} className="space-y-4">
              <div>
                <label className={labelCls}>Account Number <span className="text-red-400">*</span></label>
                <input
                  type="text"
                  name="accountno"
                  value={editingRenewal.accountno || ""}
                  onChange={handleEditChange}
                  className={inputCls}
                  required
                />
              </div>

              <div>
                <label className={labelCls}>Holder Name <span className="text-red-400">*</span></label>
                <input
                  type="text"
                  name="holdername"
                  value={editingRenewal.holdername || ""}
                  onChange={handleEditChange}
                  className={inputCls}
                  required
                />
              </div>

              <div>
                <label className={labelCls}>Phone Number <span className="text-red-400">*</span></label>
                <input
                  type="text"
                  name="phone"
                  value={editingRenewal.phone || ""}
                  onChange={handleEditChange}
                  className={inputCls}
                  required
                />
              </div>

              <div>
                <label className={labelCls}>Branch <span className="text-red-400">*</span></label>
                <input
                  type="text"
                  name="branch"
                  value={editingRenewal.branch || ""}
                  onChange={handleEditChange}
                  className={inputCls}
                  required
                />
              </div>

              <div>
                <label className={labelCls}>Deposit Amount (₹) <span className="text-red-400">*</span></label>
                <input
                  type="number"
                  name="deposit_amount"
                  value={editingRenewal.deposit_amount || ""}
                  onChange={handleEditChange}
                  className={inputCls}
                  required
                />
              </div>

              <div>
                <label className={labelCls}>Deposit By <span className="text-red-400">*</span></label>
                <select
                  name="deposit_by"
                  value={editingRenewal.deposit_by || "BANK"}
                  onChange={handleEditChange}
                  className={inputCls}
                  required
                >
                  <option value="BANK" className="bg-[#08122a]">Bank</option>
                  <option value="ONLINE" className="bg-[#08122a]">Online</option>
                </select>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-blue-500/10">
                <button
                  type="button"
                  onClick={() => setShowEditModal(false)}
                  className="px-6 py-2.5 bg-white/10 text-white font-medium rounded-xl hover:bg-white/20 transition-all text-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={updating}
                  className="px-6 py-2.5 bg-gradient-brand text-white font-bold rounded-xl shadow-blue hover:-translate-y-0.5 hover:shadow-xl transition-all text-sm disabled:opacity-50"
                >
                  {updating ? "Updating..." : "Update Renewal"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}