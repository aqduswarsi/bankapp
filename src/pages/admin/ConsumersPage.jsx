
import { useState, useEffect } from "react";
import { 
  Search, ChevronDown, ChevronUp, User, Phone, Mail, CreditCard, 
  MapPin, Building2, Share2, Calendar, Filter, X, Eye,
  Edit, AlertCircle, Upload, ArrowRightLeft   // ✅ ArrowRightLeft import karo
} from "lucide-react";

export default function ConsumersPage() {
  const [search, setSearch] = useState("");
  const [consumers, setConsumers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [expandedId, setExpandedId] = useState(null);
  const [selectedConsumer, setSelectedConsumer] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingConsumer, setEditingConsumer] = useState(null);
  const [updating, setUpdating] = useState(false);
  
  // Photo states
  const [editPhoto, setEditPhoto] = useState(null);
  const [editPhotoPreview, setEditPhotoPreview] = useState(null);

  // Filter states
  const [cityFilter, setCityFilter] = useState("all");

  useEffect(() => {
    fetchConsumers();
  }, []);

  const fetchConsumers = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("glbpay_admin_token");
      const res = await fetch("https://glbpay-master.onrender.com/api/home/get-consumers", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const result = await res.json();
      setConsumers(result.data || []);
    } catch (err) {
      setError("Failed to load consumers.");
    } finally {
      setLoading(false);
    }
  };

  const cities = ["all", ...new Set(consumers.map(c => c.city).filter(Boolean))];

  const filtered = consumers.filter((c) => {
    const searchMatch = 
      c.name?.toLowerCase().includes(search.toLowerCase()) ||
      c.phone?.includes(search) ||
      c.membership_no?.toString().includes(search) ||
      c.aadhar?.includes(search) ||
      c.email?.toLowerCase().includes(search.toLowerCase());

    const cityMatch = cityFilter === "all" || c.city?.toLowerCase() === cityFilter.toLowerCase();

    return searchMatch && cityMatch;
  });

  const toggleExpand = (id) => setExpandedId(expandedId === id ? null : id);

  const openDetailModal = (consumer) => {
    setSelectedConsumer(consumer);
    setShowDetailModal(true);
  };

  const closeDetailModal = () => {
    setShowDetailModal(false);
    setSelectedConsumer(null);
  };

  // ── EDIT HANDLER ──
  const handleEditClick = (consumer) => {
    setEditingConsumer({ ...consumer });
    setEditPhoto(null);
    setEditPhotoPreview(consumer.photo || null);
    setShowEditModal(true);
  };

  const handleEditChange = (e) => {
    setEditingConsumer({ ...editingConsumer, [e.target.name]: e.target.value });
  };

  const handleEditPhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setEditPhoto(file);
      setEditPhotoPreview(URL.createObjectURL(file));
    }
  };

  // ✅ Photo + All Fields Update using FormData
  const handleEditSubmit = async (e) => {
    e.preventDefault();
    if (!editingConsumer) return;
    setUpdating(true);
    try {
      const token = localStorage.getItem("glbpay_admin_token");
      
      const formData = new FormData();
      
      // Append all fields
      formData.append("name", editingConsumer.name || "");
      formData.append("father", editingConsumer.father || "");
      formData.append("dob", editingConsumer.dob || "");
      formData.append("age", editingConsumer.age || "");
      formData.append("gender", editingConsumer.gender || "");
      formData.append("merital", editingConsumer.merital || "");
      formData.append("phone", editingConsumer.phone || "");
      formData.append("email", editingConsumer.email || "");
      formData.append("aadhar", editingConsumer.aadhar || "");
      formData.append("pan", editingConsumer.pan || "");
      formData.append("nationality", editingConsumer.nationality || "");
      formData.append("present_address", editingConsumer.present_address || "");
      formData.append("city", editingConsumer.city || "");
      formData.append("state", editingConsumer.state || "");
      formData.append("pincode", editingConsumer.pincode || "");
      formData.append("bank", editingConsumer.bank || "");
      formData.append("accountholder", editingConsumer.accountholder || "");
      formData.append("accountno", editingConsumer.accountno || "");
      formData.append("ifsc", editingConsumer.ifsc || "");
      formData.append("branch", editingConsumer.branch || "");
      formData.append("doa", editingConsumer.doa || "");
      formData.append("nos", editingConsumer.nos || "");
      formData.append("share_value", editingConsumer.share_value || "");
      
      // Append photo if selected
      if (editPhoto) {
        formData.append("photo", editPhoto);
      }

      console.log("📤 Sending FormData");
      for (let pair of formData.entries()) {
        console.log("  ", pair[0], "=", pair[1] instanceof File ? "📷 File" : pair[1]);
      }

      const res = await fetch(`https://glbpay-master.onrender.com/api/home/update-consumer/${editingConsumer._id}`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });
      
      const result = await res.json();
      console.log("📥 Response:", result);
      
      if (res.ok) {
        alert("Consumer updated successfully!");
        setShowEditModal(false);
        setEditingConsumer(null);
        setEditPhoto(null);
        setEditPhotoPreview(null);
        fetchConsumers();
      } else {
        alert(result.message || result.msg || "Failed to update consumer.");
      }
    } catch (error) {
      console.error("❌ Update error:", error);
      alert("Something went wrong. Check console.");
    } finally {
      setUpdating(false);
    }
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

  const inputCls = "w-full bg-white/5 border border-blue-500/15 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-600 outline-none focus:border-blue-400 focus:bg-blue-500/5 transition-all";
  const labelCls = "block text-xs font-medium text-slate-400 mb-1.5";

  return (
    <div className="flex flex-col gap-5 animate-fade-up">
      {/* Header */}
      <div className="bg-gradient-card border border-blue-500/10 rounded-[18px] p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="font-bold text-white text-lg mb-1">Consumer Management</h2>
            <p className="text-sm text-slate-400">Manage all registered consumers</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500 bg-white/5 px-3 py-1.5 rounded-lg border border-blue-500/10">
              Total: {filtered.length}
            </span>
          </div>
        </div>
      </div>

      {/* Filters Card */}
      <div className="bg-gradient-card border border-blue-500/10 rounded-[18px] p-4 sm:p-5">
        <div className="flex flex-col gap-4">
          <div className="relative">
            <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
            <input 
              type="text" 
              placeholder="Search by name, mobile, membership no or aadhar..."
              className="w-full bg-white/4 border border-blue-500/15 rounded-xl py-2.5 pl-9 pr-4 text-sm text-white placeholder-slate-600 outline-none focus:border-blue-400 focus:bg-blue-500/5 transition-all"
              value={search} 
              onChange={(e) => setSearch(e.target.value)} 
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5">
              <Filter size={14} className="text-slate-400" />
              <span className="text-xs text-slate-400">Filters:</span>
            </div>

            <select 
              value={cityFilter}
              onChange={(e) => setCityFilter(e.target.value)}
              className="bg-white/5 border border-blue-500/15 rounded-lg px-3 py-1.5 text-xs text-white outline-none focus:border-blue-400"
            >
              <option value="all" className="bg-[#08122a]">All Cities</option>
              {cities.filter(c => c !== "all").map(city => (
                <option key={city} value={city} className="bg-[#08122a]">{city}</option>
              ))}
            </select>

            {(cityFilter !== "all" || search) && (
              <button
                onClick={() => {
                  setCityFilter("all");
                  setSearch("");
                }}
                className="text-xs text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-1"
              >
                <X size={12} /> Clear all
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Consumer List - Table View */}
      <div className="bg-gradient-card border border-blue-500/10 rounded-[18px] overflow-hidden">
        <div className="overflow-x-auto">
          {loading ? (
            <div className="py-12 text-center text-slate-500 text-sm">Loading...</div>
          ) : error ? (
            <div className="py-12 text-center text-red-400 text-sm">{error}</div>
          ) : filtered.length === 0 ? (
            <div className="py-12 text-center text-slate-600">No consumers found.</div>
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr className="text-xs text-slate-400 border-b border-blue-500/10">
                  <th className="text-left py-3 px-4 font-medium">#</th>
                  <th className="text-left py-3 px-4 font-medium">Name</th>
                  <th className="text-left py-3 px-4 font-medium">Membership ID</th>
                  <th className="text-left py-3 px-4 font-medium">Mobile</th>
                  <th className="text-left py-3 px-4 font-medium hidden sm:table-cell">City</th>
                  <th className="text-left py-3 px-4 font-medium">Actions</th>
                  <th className="text-left py-3 px-4 font-medium">Transactions</th>  {/* ✅ NAYA */}
                </tr>
              </thead>
              <tbody>
                {filtered.map((c, index) => (
                  <tr key={c._id} className="border-b border-blue-500/5 hover:bg-white/5 transition-all">
                    <td className="py-3 px-4 text-slate-500">{index + 1}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-gradient-brand flex items-center justify-center text-[10px] font-bold text-white flex-shrink-0">
                          {c.name?.[0]?.toUpperCase()}
                        </div>
                        <span className="text-white font-medium capitalize">{c.name}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 font-mono text-xs text-blue-400">{c.membership_no}</td>
                    <td className="py-3 px-4 text-slate-300">{c.phone}</td>
                    <td className="py-3 px-4 text-slate-400 hidden sm:table-cell">{c.city}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => openDetailModal(c)}
                          className="p-1.5 rounded-lg bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 transition-all"
                          title="View Details"
                        >
                          <Eye size={14} />
                        </button>
                        <button
                          onClick={() => handleEditClick(c)}
                          className="p-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 transition-all"
                          title="Edit"
                        >
                          <Edit size={14} />
                        </button>
                      </div>
                    </td>
                    {/* ✅ TRANSACTIONS BUTTON */}
                    <td className="py-3 px-4">
                      <button
                        onClick={() => {
                          // Save consumer data to localStorage
                          localStorage.setItem('glbpay_consumer_txns', JSON.stringify({
                            consumerId: c.membership_no,
                            name: c.name
                          }));
                          // Navigate using custom event
                          window.dispatchEvent(new CustomEvent('navigate', { 
                            detail: 'consumer-transactions' 
                          }));
                        }}
                        className="px-3 py-1.5 rounded-lg bg-blue-500/20 text-blue-400 text-xs font-semibold hover:bg-blue-500/30 transition-all flex items-center gap-1.5 whitespace-nowrap"
                        title="View Transactions"
                      >
                        <ArrowRightLeft size={12} />
                        Txns
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* ── DETAIL MODAL ── */}
      {showDetailModal && selectedConsumer && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-up">
          <div className="bg-[#0c1a3a] border border-blue-500/20 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-2xl relative">
            <button onClick={closeDetailModal} className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors text-xl z-10">✕</button>

            <div className="flex items-center gap-4 mb-6 pb-4 border-b border-blue-500/10">
              <div className="w-16 h-16 rounded-full bg-gradient-brand flex items-center justify-center font-bold text-xl text-white flex-shrink-0">
                {selectedConsumer.name?.[0]?.toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-white font-bold text-xl capitalize">{selectedConsumer.name}</h3>
                <div className="flex items-center gap-3 mt-1">
                  <span className="text-xs text-slate-400 font-mono">#{selectedConsumer.membership_no}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
              <Field icon={User} label="Father's Name" value={selectedConsumer.father} />
              <Field icon={Calendar} label="Date of Birth" value={selectedConsumer.dob} />
              <Field icon={User} label="Age" value={selectedConsumer.age} />
              <Field icon={User} label="Gender" value={selectedConsumer.gender} />
              <Field icon={User} label="Marital Status" value={selectedConsumer.merital} />
              <Field icon={Phone} label="Mobile" value={selectedConsumer.phone} />
              <Field icon={Mail} label="Email" value={selectedConsumer.email} />
              <Field icon={CreditCard} label="Aadhar" value={selectedConsumer.aadhar} />
              <Field icon={CreditCard} label="PAN" value={selectedConsumer.pan} />
              <Field icon={MapPin} label="Nationality" value={selectedConsumer.nationality} />
              <Field icon={MapPin} label="Present Address" value={selectedConsumer.present_address} />
              <Field icon={MapPin} label="City" value={selectedConsumer.city} />
              <Field icon={MapPin} label="State" value={selectedConsumer.state} />
              <Field icon={MapPin} label="Pincode" value={selectedConsumer.pincode} />
              <Field icon={Building2} label="Bank Name" value={selectedConsumer.bank} />
              <Field icon={Building2} label="Account Holder" value={selectedConsumer.accountholder} />
              <Field icon={Building2} label="Account No" value={selectedConsumer.accountno} />
              <Field icon={Building2} label="IFSC" value={selectedConsumer.ifsc} />
              <Field icon={Building2} label="Branch" value={selectedConsumer.branch} />
              <Field icon={Calendar} label="Date of Allotment" value={selectedConsumer.doa} />
              <Field icon={Share2} label="No. of Shares" value={selectedConsumer.nos} />
              <Field icon={Share2} label="Share Value" value={selectedConsumer.share_value ? `₹${selectedConsumer.share_value}` : null} />
            </div>

            {selectedConsumer.photo && (
              <div className="mt-6 pt-4 border-t border-blue-500/10">
                <p className="text-[10px] text-slate-500 uppercase tracking-wide mb-2">Photo</p>
                <img src={selectedConsumer.photo} alt={selectedConsumer.name} className="w-24 h-24 rounded-xl object-cover border border-blue-500/15" />
              </div>
            )}

            <div className="mt-6 pt-4 border-t border-blue-500/10 flex gap-3">
              <button onClick={closeDetailModal} className="flex-1 py-2.5 bg-gradient-brand text-white font-semibold rounded-xl hover:-translate-y-0.5 transition-all shadow-blue">Close</button>
            </div>
          </div>
        </div>
      )}

      {/* ── EDIT MODAL ── */}
      {showEditModal && editingConsumer && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-up">
          <div className="bg-[#0c1a3a] border border-blue-500/20 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-2xl relative">
            <button onClick={() => setShowEditModal(false)} className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors text-xl z-10">✕</button>

            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center">
                <Edit size={24} className="text-emerald-400" />
              </div>
              <div>
                <h3 className="text-white font-bold text-lg">Edit Consumer</h3>
                <p className="text-xs text-slate-400">Update consumer information</p>
              </div>
            </div>

            <form onSubmit={handleEditSubmit} className="space-y-4">
              {/* Photo Upload Section */}
              <div className="border-2 border-dashed border-blue-500/20 rounded-xl p-4 text-center hover:border-blue-400/40 transition-all">
                {editPhotoPreview ? (
                  <img src={editPhotoPreview} alt="preview" className="w-20 h-20 rounded-xl object-cover mx-auto mb-2" />
                ) : (
                  <>
                    <Upload size={24} className="text-slate-500 mx-auto mb-1" />
                    <p className="text-xs text-slate-400">Click to upload photo</p>
                  </>
                )}
                <input type="file" className="hidden" id="edit-photo-upload" accept="image/*" onChange={handleEditPhotoChange} />
                <label htmlFor="edit-photo-upload"
                  className="mt-2 inline-block px-4 py-1.5 bg-blue-500/10 border border-blue-500/20 rounded-lg text-xs text-blue-400 cursor-pointer hover:bg-blue-500/20 transition-all">
                  {editPhotoPreview ? "Change Photo" : "Upload Photo"}
                </label>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Full Name <span className="text-red-400">*</span></label>
                  <input type="text" name="name" value={editingConsumer.name || ""} onChange={handleEditChange} className={inputCls} required />
                </div>
                <div>
                  <label className={labelCls}>Father's Name <span className="text-red-400">*</span></label>
                  <input type="text" name="father" value={editingConsumer.father || ""} onChange={handleEditChange} className={inputCls} required />
                </div>
                <div>
                  <label className={labelCls}>Phone <span className="text-red-400">*</span></label>
                  <input type="text" name="phone" value={editingConsumer.phone || ""} onChange={handleEditChange} className={inputCls} required />
                </div>
                <div>
                  <label className={labelCls}>Email</label>
                  <input type="email" name="email" value={editingConsumer.email || ""} onChange={handleEditChange} className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>City <span className="text-red-400">*</span></label>
                  <input type="text" name="city" value={editingConsumer.city || ""} onChange={handleEditChange} className={inputCls} required />
                </div>
                <div>
                  <label className={labelCls}>State <span className="text-red-400">*</span></label>
                  <input type="text" name="state" value={editingConsumer.state || ""} onChange={handleEditChange} className={inputCls} required />
                </div>
                <div>
                  <label className={labelCls}>Aadhar <span className="text-red-400">*</span></label>
                  <input type="text" name="aadhar" value={editingConsumer.aadhar || ""} onChange={handleEditChange} className={inputCls} required />
                </div>
                <div>
                  <label className={labelCls}>PAN</label>
                  <input type="text" name="pan" value={editingConsumer.pan || ""} onChange={handleEditChange} className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>Date of Birth</label>
                  <input type="text" name="dob" value={editingConsumer.dob || ""} onChange={handleEditChange} className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>Age</label>
                  <input type="text" name="age" value={editingConsumer.age || ""} onChange={handleEditChange} className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>Gender</label>
                  <select name="gender" value={editingConsumer.gender || ""} onChange={handleEditChange} className={inputCls}>
                    <option value="Male" className="bg-[#08122a]">Male</option>
                    <option value="Female" className="bg-[#08122a]">Female</option>
                    <option value="Other" className="bg-[#08122a]">Other</option>
                  </select>
                </div>
                <div>
                  <label className={labelCls}>Marital Status</label>
                  <select name="merital" value={editingConsumer.merital || ""} onChange={handleEditChange} className={inputCls}>
                    <option value="Single" className="bg-[#08122a]">Single</option>
                    <option value="Married" className="bg-[#08122a]">Married</option>
                    <option value="Divorced" className="bg-[#08122a]">Divorced</option>
                    <option value="Widowed" className="bg-[#08122a]">Widowed</option>
                  </select>
                </div>
                <div>
                  <label className={labelCls}>Nationality</label>
                  <select name="nationality" value={editingConsumer.nationality || ""} onChange={handleEditChange} className={inputCls}>
                    <option value="INDIAN" className="bg-[#08122a]">Indian</option>
                    <option value="NEPALI" className="bg-[#08122a]">Nepali</option>
                  </select>
                </div>
                <div>
                  <label className={labelCls}>Present Address</label>
                  <input type="text" name="present_address" value={editingConsumer.present_address || ""} onChange={handleEditChange} className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>Pincode</label>
                  <input type="text" name="pincode" value={editingConsumer.pincode || ""} onChange={handleEditChange} className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>Bank Name</label>
                  <input type="text" name="bank" value={editingConsumer.bank || ""} onChange={handleEditChange} className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>Account Holder</label>
                  <input type="text" name="accountholder" value={editingConsumer.accountholder || ""} onChange={handleEditChange} className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>Account No</label>
                  <input type="text" name="accountno" value={editingConsumer.accountno || ""} onChange={handleEditChange} className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>IFSC</label>
                  <input type="text" name="ifsc" value={editingConsumer.ifsc || ""} onChange={handleEditChange} className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>Branch</label>
                  <input type="text" name="branch" value={editingConsumer.branch || ""} onChange={handleEditChange} className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>Date of Allotment</label>
                  <input type="text" name="doa" value={editingConsumer.doa || ""} onChange={handleEditChange} className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>No. of Shares</label>
                  <input type="text" name="nos" value={editingConsumer.nos || ""} onChange={handleEditChange} className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>Share Value</label>
                  <input type="text" name="share_value" value={editingConsumer.share_value || ""} onChange={handleEditChange} className={inputCls} />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-blue-500/10">
                <button type="button" onClick={() => setShowEditModal(false)} className="px-6 py-2.5 bg-white/10 text-white font-medium rounded-xl hover:bg-white/20 transition-all text-sm">Cancel</button>
                <button type="submit" disabled={updating} className="px-6 py-2.5 bg-gradient-brand text-white font-bold rounded-xl shadow-blue hover:-translate-y-0.5 hover:shadow-xl transition-all text-sm disabled:opacity-50">
                  {updating ? "Updating..." : "Update Consumer"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}