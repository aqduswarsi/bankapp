import { useState, useEffect } from "react";
import {
  Search,
  Filter,
  Eye,
  Edit,
  Trash2,
  UserPlus,
  X,
  User,
  Phone,
  Mail,
  Lock,
  EyeOff,
  Eye as EyeIcon,
  CheckCircle,
  UserCog,
  AlertCircle,
} from "lucide-react";

export default function AgentList() {
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  // Add Modal
  const [showAddModal, setShowAddModal] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [successData, setSuccessData] = useState(null);
  const [selectedAgent, setSelectedAgent] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);

  // Edit Modal
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingAgent, setEditingAgent] = useState(null);
  const [editLoading, setEditLoading] = useState(false);
  const [editPassword, setEditPassword] = useState(false);

  // Delete Modal
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [agentToDelete, setAgentToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  // Form
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
  });

  useEffect(() => {
    fetchAgents();
  }, []);

  const fetchAgents = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("glbpay_admin_token");
      const res = await fetch(
        "https://glbpay-master.onrender.com/api/home/fetch-all-agents",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      const data = await res.json();
      setAgents(data.data || []);
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredAgents = agents.filter((agent) => {
    const searchMatch =
      agent.name?.toLowerCase().includes(search.toLowerCase()) ||
      agent.agentcode?.toString().includes(search) ||
      agent.phone?.toString().includes(search) ||
      agent.email?.toLowerCase().includes(search.toLowerCase());
    return searchMatch;
  });

  // ── ADD HANDLER ──
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const token = localStorage.getItem("glbpay_admin_token");
      const res = await fetch("https://glbpay-master.onrender.com/api/home/add-agent", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: formData.name,
          phone: Number(formData.phone),
          email: formData.email,
          password: formData.password,
        }),
      });
      const data = await res.json();

      if (res.ok) {
        setSuccessData({ ...data, formData });
        setShowAddModal(false);
        setShowSuccessModal(true);
        fetchAgents();
      } else {
        alert(data.msg || "Failed to create agent.");
      }
    } catch (error) {
      alert("Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData({ name: "", phone: "", email: "", password: "" });
    setShowSuccessModal(false);
    setSuccessData(null);
    fetchAgents();
  };

  // ── EDIT HANDLER ──
  const handleEditClick = (agent) => {
    setEditingAgent({ ...agent });
    setShowEditModal(true);
  };

  const handleEditChange = (e) => {
    setEditingAgent({ ...editingAgent, [e.target.name]: e.target.value });
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    if (!editingAgent) return;
    setEditLoading(true);
    try {
      const token = localStorage.getItem("glbpay_admin_token");
      const payload = {
        name: editingAgent.name,
        phone: Number(editingAgent.phone),
        email: editingAgent.email,
      };
      // Agar password change karna hai toh
      if (editingAgent.password && editingAgent.password.length > 0) {
        payload.password = editingAgent.password;
      }

      const res = await fetch(
        `https://glbpay-master.onrender.com/api/home/update-agent/${editingAgent._id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(payload),
        }
      );
      const data = await res.json();

      if (res.ok) {
        setShowEditModal(false);
        setEditingAgent(null);
        alert("Agent updated successfully!");
        fetchAgents();
      } else {
        alert(data.msg || "Failed to update agent.");
      }
    } catch (error) {
      console.error("Update error:", error);
      alert("Something went wrong.");
    } finally {
      setEditLoading(false);
    }
  };

  // ── DELETE HANDLER ──
  const handleDeleteClick = (agent) => {
    setAgentToDelete(agent);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    if (!agentToDelete) return;
    setDeleting(true);
    try {
      const token = localStorage.getItem("glbpay_admin_token");
      const res = await fetch(
        `https://glbpay-master.onrender.com/api/home/delete-agent/${agentToDelete._id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const data = await res.json();

      if (res.ok) {
        setShowDeleteModal(false);
        setAgentToDelete(null);
        alert("Agent deleted successfully!");
        fetchAgents();
      } else {
        alert(data.msg || "Failed to delete agent.");
      }
    } catch (error) {
      console.error("Delete error:", error);
      alert("Something went wrong.");
    } finally {
      setDeleting(false);
    }
  };

  const inputCls =
    "w-full bg-white/5 border border-blue-500/15 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-600 outline-none focus:border-blue-400 focus:bg-blue-500/5 transition-all";
  const labelCls =
    "flex items-center gap-2 text-xs font-semibold text-slate-300 mb-2";

  return (
    <div className="flex flex-col gap-5">
      {/* Header */}
      <div className="bg-gradient-card border border-blue-500/10 rounded-[18px] p-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-white">Agent Management</h2>
            <p className="text-sm text-slate-400">
              Manage all registered agents
            </p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 px-4 py-2.5 bg-gradient-brand text-white font-semibold rounded-xl shadow-blue hover:-translate-y-0.5 hover:shadow-xl transition-all text-sm"
          >
            <UserPlus size={16} /> Add Agent
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="bg-gradient-card border border-blue-500/10 rounded-[18px] p-4">
        <div className="relative">
          <Search
            size={14}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500"
          />
          <input
            type="text"
            placeholder="Search by name, agent code, mobile or email..."
            className="w-full bg-white/5 border border-blue-500/15 rounded-xl py-2.5 pl-9 pr-4 text-sm text-white placeholder-slate-600 outline-none focus:border-blue-400 focus:bg-blue-500/5 transition-all"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-gradient-card border border-blue-500/10 rounded-[18px] p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-white">Agent List</h3>
          <span className="text-xs text-slate-500">
            {filteredAgents.length} agents
          </span>
        </div>

        {loading ? (
          <div className="py-12 text-center text-slate-500">Loading...</div>
        ) : filteredAgents.length === 0 ? (
          <div className="py-12 text-center text-slate-600">
            No agents found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-xs text-slate-400 border-b border-blue-500/10">
                  <th className="text-left py-3 px-3 font-medium">#</th>
                  <th className="text-left py-3 px-3 font-medium">
                    Agent Code
                  </th>
                  <th className="text-left py-3 px-3 font-medium">Name</th>
                  <th className="text-left py-3 px-3 font-medium">Mobile</th>
                  <th className="text-left py-3 px-3 font-medium hidden md:table-cell">
                    Email
                  </th>
                  <th className="text-left py-3 px-3 font-medium">Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredAgents.map((agent, index) => (
                  <tr
                    key={agent._id || index}
                    className="border-b border-blue-500/5 hover:bg-white/5 transition-all"
                  >
                    <td className="py-3 px-3 text-slate-500 text-xs">
                      {index + 1}
                    </td>
                    <td className="py-3 px-3 font-mono text-xs text-blue-400">
                      {agent.agentcode}
                    </td>
                    <td className="py-3 px-3 text-slate-300 capitalize">
                      {agent.name}
                    </td>
                    <td className="py-3 px-3 text-slate-400 font-mono text-xs">
                      {agent.phone}
                    </td>
                    <td className="py-3 px-3 text-slate-400 hidden md:table-cell">
                      {agent.email}
                    </td>
                    <td className="py-3 px-3">
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => {
                            setSelectedAgent(agent);
                            setShowDetailModal(true);
                          }}
                          className="p-1.5 rounded-lg bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 transition-all"
                          title="View Details"
                        >
                          <Eye size={14} />
                        </button>
                        <button
                          onClick={() => handleEditClick(agent)}
                          className="p-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 transition-all"
                          title="Edit Agent"
                        >
                          <Edit size={14} />
                        </button>
                        <button
                          onClick={() => handleDeleteClick(agent)}
                          className="p-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 transition-all"
                          title="Delete Agent"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* ── ADD MODAL ── */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-[#0c1a3a] border border-blue-500/20 rounded-2xl max-w-md w-full p-6 shadow-2xl relative">
            <button
              onClick={() => setShowAddModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white"
            >
              <X size={20} />
            </button>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center">
                <UserPlus size={24} className="text-emerald-400" />
              </div>
              <div>
                <h3 className="text-white font-bold text-lg">Add Agent</h3>
                <p className="text-xs text-slate-400">
                  Enter agent details to create account
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className={labelCls}>
                  <UserCog size={14} className="text-emerald-400" /> Agent Name{" "}
                  <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter agent full name"
                  value={formData.name}
                  onChange={handleChange}
                  className={inputCls}
                  required
                />
              </div>
              <div>
                <label className={labelCls}>
                  <Phone size={14} className="text-emerald-400" /> Phone{" "}
                  <span className="text-red-400">*</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  maxLength={10}
                  placeholder="Enter 10-digit mobile number"
                  value={formData.phone}
                  onChange={(e) => {
                    const val = e.target.value.replace(/\D/g, "").slice(0, 10);
                    setFormData({ ...formData, phone: val });
                  }}
                  className={inputCls}
                  required
                />
              </div>
              <div>
                <label className={labelCls}>
                  <Mail size={14} className="text-emerald-400" /> Email{" "}
                  <span className="text-red-400">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter email address"
                  value={formData.email}
                  onChange={handleChange}
                  className={inputCls}
                  required
                />
              </div>
              <div>
                <label className={labelCls}>
                  <Lock size={14} className="text-emerald-400" /> Password{" "}
                  <span className="text-red-400">*</span>
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Enter password"
                    value={formData.password}
                    onChange={handleChange}
                    className={inputCls}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                  >
                    {showPassword ? (
                      <EyeOff size={16} />
                    ) : (
                      <EyeIcon size={16} />
                    )}
                  </button>
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-4 border-t border-blue-500/10">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-5 py-2.5 bg-white/10 text-white font-medium rounded-xl hover:bg-white/20 transition-all text-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-5 py-2.5 bg-gradient-brand text-white font-bold rounded-xl shadow-blue hover:-translate-y-0.5 transition-all text-sm disabled:opacity-50"
                >
                  {submitting ? "Creating..." : "Create Agent"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ── EDIT MODAL ── */}
      {showEditModal && editingAgent && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-[#0c1a3a] border border-blue-500/20 rounded-2xl max-w-md w-full p-6 shadow-2xl relative">
            <button
              onClick={() => setShowEditModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white"
            >
              <X size={20} />
            </button>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center">
                <Edit size={24} className="text-emerald-400" />
              </div>
              <div>
                <h3 className="text-white font-bold text-lg">Edit Agent</h3>
                <p className="text-xs text-slate-400">
                  Update agent details
                </p>
              </div>
            </div>

            <form onSubmit={handleEditSubmit} className="space-y-4">
              <div>
                <label className={labelCls}>
                  <UserCog size={14} className="text-emerald-400" /> Agent Name{" "}
                  <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter agent full name"
                  value={editingAgent.name || ""}
                  onChange={handleEditChange}
                  className={inputCls}
                  required
                />
              </div>
              <div>
                <label className={labelCls}>
                  <Phone size={14} className="text-emerald-400" /> Phone{" "}
                  <span className="text-red-400">*</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  maxLength={10}
                  placeholder="Enter 10-digit mobile number"
                  value={editingAgent.phone || ""}
                  onChange={(e) => {
                    const val = e.target.value.replace(/\D/g, "").slice(0, 10);
                    setEditingAgent({ ...editingAgent, phone: val });
                  }}
                  className={inputCls}
                  required
                />
              </div>
              <div>
                <label className={labelCls}>
                  <Mail size={14} className="text-emerald-400" /> Email{" "}
                  <span className="text-red-400">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter email address"
                  value={editingAgent.email || ""}
                  onChange={handleEditChange}
                  className={inputCls}
                  required
                />
              </div>
              <div>
                <label className={labelCls}>
                  <Lock size={14} className="text-emerald-400" /> New Password{" "}
                  <span className="text-xs text-slate-500">(Optional)</span>
                </label>
                <div className="relative">
                  <input
                    type={editPassword ? "text" : "password"}
                    name="password"
                    placeholder="Enter new password (leave blank to keep current)"
                    value={editingAgent.password || ""}
                    onChange={handleEditChange}
                    className={inputCls}
                  />
                  <button
                    type="button"
                    onClick={() => setEditPassword(!editPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                  >
                    {editPassword ? <EyeOff size={16} /> : <EyeIcon size={16} />}
                  </button>
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-4 border-t border-blue-500/10">
                <button
                  type="button"
                  onClick={() => setShowEditModal(false)}
                  className="px-5 py-2.5 bg-white/10 text-white font-medium rounded-xl hover:bg-white/20 transition-all text-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={editLoading}
                  className="px-5 py-2.5 bg-gradient-brand text-white font-bold rounded-xl shadow-blue hover:-translate-y-0.5 transition-all text-sm disabled:opacity-50"
                >
                  {editLoading ? "Updating..." : "Update Agent"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ── DELETE MODAL ── */}
      {showDeleteModal && agentToDelete && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-[#0c1a3a] border border-red-500/20 rounded-2xl max-w-md w-full p-6 shadow-2xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-red-500/20 border border-red-500/30 flex items-center justify-center">
                <AlertCircle size={28} className="text-red-400" />
              </div>
              <div>
                <h3 className="text-white font-bold text-lg">Delete Agent</h3>
                <p className="text-xs text-slate-400">
                  This action cannot be undone
                </p>
              </div>
            </div>

            <p className="text-sm text-slate-300 mb-6">
              Are you sure you want to delete{" "}
              <span className="text-white font-semibold">
                {agentToDelete.name}
              </span>
              ?
              <br />
              <span className="text-xs text-slate-500">
                Agent Code: {agentToDelete.agentcode}
              </span>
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
      {showDetailModal && selectedAgent && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-[#0c1a3a] border border-blue-500/20 rounded-2xl max-w-md w-full p-6 shadow-2xl relative">
            <button
              onClick={() => setShowDetailModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white"
            >
              <X size={20} />
            </button>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-full bg-gradient-brand flex items-center justify-center font-bold text-xl text-white">
                {selectedAgent.name?.[0]?.toUpperCase()}
              </div>
              <div>
                <h3 className="text-white font-bold text-lg capitalize">
                  {selectedAgent.name}
                </h3>
                <span className="text-xs text-slate-400 font-mono">
                  Code: {selectedAgent.agentcode}
                </span>
              </div>
            </div>
            <div className="space-y-3">
              {[
                { label: "Phone", value: selectedAgent.phone },
                { label: "Email", value: selectedAgent.email },
                { label: "Agent Code", value: selectedAgent.agentcode },
              ].map(({ label, value }) => (
                <div
                  key={label}
                  className="flex justify-between text-sm border-b border-blue-500/10 pb-2"
                >
                  <span className="text-slate-400">{label}</span>
                  <span className="text-white font-mono">{value}</span>
                </div>
              ))}
            </div>
            <button
              onClick={() => setShowDetailModal(false)}
              className="mt-6 w-full py-2.5 bg-gradient-brand text-white font-semibold rounded-xl hover:-translate-y-0.5 transition-all shadow-blue"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* ── SUCCESS MODAL ── */}
      {showSuccessModal && successData && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-[#0c1a3a] border border-emerald-500/20 rounded-2xl max-w-md w-full p-6 shadow-2xl relative">
            <button
              onClick={resetForm}
              className="absolute top-4 right-4 text-slate-400 hover:text-white"
            >
              <X size={20} />
            </button>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center">
                <CheckCircle size={28} className="text-emerald-400" />
              </div>
              <div>
                <h3 className="text-white font-bold text-lg">Agent Created!</h3>
                <p className="text-xs text-slate-400">
                  Agent has been registered successfully
                </p>
              </div>
            </div>
            <div className="bg-gradient-to-r from-emerald-500/10 to-blue-500/10 border border-emerald-500/20 rounded-xl p-4 mb-6 text-center">
              <p className="text-xs text-slate-400 mb-1">Agent Code</p>
              <p className="font-mono text-xl font-bold text-emerald-400 tracking-wider">
                {successData.agentcode}
              </p>
            </div>
            <div className="space-y-2 mb-6">
              <div className="flex justify-between text-sm border-b border-blue-500/10 pb-2">
                <span className="text-slate-400">Name</span>
                <span className="text-white font-medium">
                  {successData.formData?.name}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Phone</span>
                <span className="text-white font-medium">
                  {successData.formData?.phone}
                </span>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => {
                  resetForm();
                  setShowAddModal(true);
                }}
                className="flex-1 bg-gradient-brand text-white font-semibold py-3 rounded-xl hover:-translate-y-0.5 transition-all shadow-blue text-sm"
              >
                Add Another
              </button>
              <button
                onClick={resetForm}
                className="flex-1 bg-white/10 text-white font-semibold py-3 rounded-xl hover:bg-white/20 transition-all border border-blue-500/20 text-sm"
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