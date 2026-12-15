import { useState, useEffect } from "react";
import { 
  Wallet, FileText, Search, Eye, User, Phone, Mail, CreditCard, 
  MapPin, Building2, Calendar, Users, UserCheck, CheckCircle,
  Briefcase, Percent, Trash2, AlertCircle, X
} from "lucide-react";
import AccountStatementModal from "../../components/admin/AccountStatementModal";

export default function ViewAccountsPage() {
  const [search, setSearch] = useState("");
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedAccount, setSelectedAccount] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  
  // Delete States
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [accountToDelete, setAccountToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  // ✅ Statement Modal States
  const [showStatementModal, setShowStatementModal] = useState(false);
  const [selectedAccountForStatement, setSelectedAccountForStatement] = useState(null);

  useEffect(() => {
    fetchAccounts();
  }, []);

  const fetchAccounts = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("glbpay_admin_token");
      const res = await fetch("https://glbpay-master.onrender.com/api/home/all-saving-account", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const result = await res.json();
      console.log("📥 Response:", result);
      
      if (result.data) {
        const data = Array.isArray(result.data) ? result.data : [result.data];
        setAccounts(data);
      } else {
        setAccounts([]);
      }
    } catch (err) {
      console.error("Error:", err);
      setError("Failed to load accounts.");
    } finally {
      setLoading(false);
    }
  };

  const filtered = accounts.filter((a) =>
    a.saving_number?.toString().includes(search) ||
    a.membership_id?.toString().includes(search) ||
    a.account_holder?.toLowerCase().includes(search.toLowerCase()) ||
    a.phone?.includes(search)
  );

  const openDetailModal = (account) => {
    setSelectedAccount(account);
    setShowDetailModal(true);
  };

  const closeDetailModal = () => {
    setShowDetailModal(false);
    setSelectedAccount(null);
  };

  // ── DELETE HANDLER ──
  const handleDeleteClick = (account) => {
    setAccountToDelete(account);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    if (!accountToDelete) return;
    setDeleting(true);
    try {
      const token = localStorage.getItem("glbpay_admin_token");
      const res = await fetch(`https://glbpay-master.onrender.com/api/home/delete-saving-account/${accountToDelete._id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      const result = await res.json();
      
      if (res.ok) {
        setAccounts(accounts.filter(a => a._id !== accountToDelete._id));
        setShowDeleteModal(false);
        setAccountToDelete(null);
        alert("Account deleted successfully!");
      } else {
        alert(result.msg || "Failed to delete account.");
      }
    } catch (error) {
      console.error("Delete error:", error);
      alert("Something went wrong.");
    } finally {
      setDeleting(false);
    }
  };

  const getStatusBadge = () => {
    return (
      <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold border bg-emerald-500/15 text-emerald-300 border-emerald-500/30">
        Active
      </span>
    );
  };

  const Field = ({ icon: Icon, label, value }) => (
    <div className="flex items-start gap-2.5">
      <Icon size={13} className="text-blue-400 mt-0.5 flex-shrink-0" />
      <div className="min-w-0">
        <p className="text-[10px] text-slate-500 uppercase tracking-wide">{label}</p>
        <p className="text-sm text-white font-medium truncate">{value || "—"}</p>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col gap-5 animate-fade-up">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-600/20 to-emerald-500/10 border border-emerald-500/20 rounded-[18px] p-5 sm:p-6">
        <div className="flex items-center gap-3">
          <Wallet size={28} className="text-emerald-400" />
          <h2 className="font-bold text-white text-xl">Savings Accounts List</h2>
        </div>
        <p className="text-sm text-slate-400 mt-1.5">All opened savings accounts details</p>
      </div>

      <div className="bg-gradient-card border border-blue-500/10 rounded-[18px] overflow-hidden">
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 sm:px-6 py-4 border-b border-blue-500/10">
          <h3 className="font-bold text-white text-lg">Total Accounts: {filtered.length}</h3>
          <div className="relative w-full sm:w-72">
            <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
            <input
              type="text"
              placeholder="Search by Account No, Member ID, Name or Phone..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-white/5 border border-blue-500/15 rounded-xl py-2.5 pl-9 pr-4 text-sm text-white placeholder-slate-600 outline-none focus:border-blue-400 focus:bg-blue-500/5 transition-all"
            />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          {loading ? (
            <div className="py-12 text-center text-slate-500 text-sm">Loading...</div>
          ) : error ? (
            <div className="py-12 text-center text-red-400 text-sm">{error}</div>
          ) : (
            <table className="w-full text-sm min-w-[950px]">
              <thead>
                <tr className="border-b border-blue-500/8">
                  <th className="px-5 py-3 text-left text-[10px] font-bold text-slate-600 tracking-wider">#</th>
                  <th className="px-5 py-3 text-left text-[10px] font-bold text-slate-600 tracking-wider">Account No</th>
                  <th className="px-5 py-3 text-left text-[10px] font-bold text-slate-600 tracking-wider">Member ID</th>
                  <th className="px-5 py-3 text-left text-[10px] font-bold text-slate-600 tracking-wider">Account Holder</th>
                  <th className="px-5 py-3 text-left text-[10px] font-bold text-slate-600 tracking-wider">Phone</th>
                  <th className="px-5 py-3 text-left text-[10px] font-bold text-slate-600 tracking-wider">Branch</th>
                  <th className="px-5 py-3 text-left text-[10px] font-bold text-slate-600 tracking-wider">Amount</th>
                  <th className="px-5 py-3 text-left text-[10px] font-bold text-slate-600 tracking-wider">Status</th>
                  <th className="px-5 py-3 text-left text-[10px] font-bold text-slate-600 tracking-wider">Open Date</th>
                  <th className="px-5 py-3 text-left text-[10px] font-bold text-slate-600 tracking-wider">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-blue-500/5">
                {filtered.map((a, i) => (
                  <tr key={a._id || i} className="hover:bg-white/2 transition-colors">
                    <td className="px-5 py-3.5 text-slate-500 text-xs">{i + 1}</td>
                    <td className="px-5 py-3.5 font-mono text-[11px] text-blue-400">{a.saving_number}</td>
                    <td className="px-5 py-3.5 font-mono text-[11px] text-slate-400">{a.membership_id}</td>
                    <td className="px-5 py-3.5 text-white font-medium capitalize">{a.account_holder}</td>
                    <td className="px-5 py-3.5 text-slate-400 text-xs font-mono">{a.phone}</td>
                    <td className="px-5 py-3.5 text-slate-400 text-xs">{a.branch}</td>
                    <td className="px-5 py-3.5 text-emerald-400 text-xs font-semibold">₹{a.initital_d}</td>
                    <td className="px-5 py-3.5">{getStatusBadge()}</td>
                    <td className="px-5 py-3.5 text-slate-500 text-xs">{a.opening_date}</td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-1">
                        <button 
                          onClick={() => openDetailModal(a)}
                          className="p-1.5 rounded-lg bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 transition-all"
                          title="View Details"
                        >
                          <Eye size={14} />
                        </button>
                        <button 
                          onClick={() => handleDeleteClick(a)}
                          className="p-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 transition-all"
                          title="Delete Account"
                        >
                          <Trash2 size={14} />
                        </button>
                        {/* ✅ STATEMENT BUTTON - Ab Modal Khulega */}
                        <button 
                          onClick={() => {
                            setSelectedAccountForStatement({
                              accountNumber: a.saving_number,
                              holderName: a.account_holder,
                              branch: a.branch
                            });
                            setShowStatementModal(true);
                          }}
                          className="p-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 transition-all"
                          title="Download Statement"
                        >
                          <FileText size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          {!loading && !error && filtered.length === 0 && (
            <div className="py-16 flex flex-col items-center gap-2 text-slate-600">
              <FileText size={32} className="text-slate-700" />
              <p>No Savings Accounts Found</p>
            </div>
          )}
        </div>
      </div>

      {/* ── STATEMENT MODAL ── */}
      {showStatementModal && selectedAccountForStatement && (
        <AccountStatementModal
          account={selectedAccountForStatement}
          onClose={() => {
            setShowStatementModal(false);
            setSelectedAccountForStatement(null);
          }}
        />
      )}

      {/* ── DELETE CONFIRM MODAL ── */}
      {showDeleteModal && accountToDelete && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-up">
          <div className="bg-[#0c1a3a] border border-red-500/20 rounded-2xl max-w-md w-full p-6 shadow-2xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-red-500/20 border border-red-500/30 flex items-center justify-center">
                <AlertCircle size={28} className="text-red-400" />
              </div>
              <div>
                <h3 className="text-white font-bold text-lg">Delete Account</h3>
                <p className="text-xs text-slate-400">This action cannot be undone</p>
              </div>
            </div>

            <p className="text-sm text-slate-300 mb-6">
              Are you sure you want to delete account for <span className="text-white font-semibold">{accountToDelete.account_holder}</span>?
              <br />
              <span className="text-xs text-slate-500">Account Number: #{accountToDelete.saving_number}</span>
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

      {/* ── DETAIL MODAL ── */}
      {showDetailModal && selectedAccount && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-up">
          <div className="bg-[#0c1a3a] border border-blue-500/20 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-2xl relative">
            <button
              onClick={closeDetailModal}
              className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors text-xl z-10"
            >
              ✕
            </button>

            {/* Header */}
            <div className="flex items-center gap-4 mb-6 pb-4 border-b border-blue-500/10">
              <div className="w-16 h-16 rounded-full bg-gradient-brand flex items-center justify-center font-bold text-xl text-white flex-shrink-0">
                {selectedAccount.account_holder?.[0]?.toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-white font-bold text-xl capitalize">{selectedAccount.account_holder}</h3>
                <div className="flex items-center gap-3 mt-1">
                  <span className="text-xs text-slate-400 font-mono">Account: #{selectedAccount.saving_number}</span>
                  {getStatusBadge()}
                </div>
              </div>
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
              <Field icon={User} label="Account Holder" value={selectedAccount.account_holder} />
              <Field icon={CreditCard} label="Saving Number" value={selectedAccount.saving_number} />
              <Field icon={CreditCard} label="Membership ID" value={selectedAccount.membership_id} />
              <Field icon={Building2} label="Branch" value={selectedAccount.branch} />
              <Field icon={Users} label="Father/Husband" value={selectedAccount.father_husband} />
              <Field icon={Calendar} label="Date of Birth" value={selectedAccount.dob} />
              <Field icon={User} label="Gender" value={selectedAccount.gender} />
              <Field icon={User} label="Marital Status" value={selectedAccount.merital} />
              <Field icon={Briefcase} label="Occupation" value={selectedAccount.occupation} />
              <Field icon={Phone} label="Phone" value={selectedAccount.phone} />
              <Field icon={Mail} label="Email" value={selectedAccount.email} />
              <Field icon={MapPin} label="City" value={selectedAccount.city} />
              <Field icon={MapPin} label="State" value={selectedAccount.state} />
              <Field icon={MapPin} label="Pincode" value={selectedAccount.pincode} />
              <Field icon={MapPin} label="Address" value={selectedAccount.address} />
              <Field icon={CreditCard} label="Aadhar" value={selectedAccount.aadhar} />
              <Field icon={CreditCard} label="PAN" value={selectedAccount.pan} />
              <Field icon={CreditCard} label="Voter ID" value={selectedAccount.voter} />
              <Field icon={Wallet} label="Initial Deposit" value={`₹${selectedAccount.initital_d}`} />
              <Field icon={Wallet} label="Minimum Balance" value={`₹${selectedAccount.minimum_d}`} />
              <Field icon={Percent} label="Interest Rate" value={`${selectedAccount.interest}%`} />
              <Field icon={Calendar} label="Opening Date" value={selectedAccount.opening_date} />
              <Field icon={User} label="Nominee Name" value={selectedAccount.nominee_name} />
              <Field icon={Users} label="Relation" value={selectedAccount.relation} />
              <Field icon={Calendar} label="Nominee DOB" value={selectedAccount.n_dob} />
              <Field icon={Phone} label="Nominee Contact" value={selectedAccount.n_contact} />
              <Field icon={User} label="Associate Name" value={selectedAccount.a_name} />
              <Field icon={CreditCard} label="Associate Code" value={selectedAccount.a_code} />
            </div>

            {/* Close Button */}
            <div className="mt-6 pt-4 border-t border-blue-500/10">
              <button
                onClick={closeDetailModal}
                className="w-full py-2.5 bg-gradient-brand text-white font-semibold rounded-xl hover:-translate-y-0.5 transition-all shadow-blue"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}