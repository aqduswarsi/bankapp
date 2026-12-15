import { useState } from "react";
import {
  Wallet, FileText, Building2, CreditCard, User, Calendar,
  Heart, Briefcase, UserCircle, Phone, Mail, MapPin, Map,
  Home, IdCard, Settings, Banknote, Percent, Users, Handshake,
  Calculator, CheckCircle, AlertCircle, X
} from "lucide-react";

export default function SavingsAccountPage() {
  // Account Information
  const [branch, setBranch] = useState("");
  const [membership_id, setMembership_id] = useState("");
  const [account_holder, setAccount_holder] = useState("");
  const [father_husband, setFather_husband] = useState("");
  const [dob, setDob] = useState("");
  const [gender, setGender] = useState("");
  const [merital, setMerital] = useState("");
  const [occupation, setOccupation] = useState("");

  // Contact Information
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [pincode, setPincode] = useState("");
  const [address, setAddress] = useState("");

  // KYC Documents
  const [aadhar, setAadhar] = useState("");
  const [pan, setPan] = useState("");
  const [voter, setVoter] = useState("");

  // Account Features
  const [initital_d, setInitital_d] = useState("1000");
  const [minimum_d, setMinimum_d] = useState("1000");
  const [interest, setInterest] = useState("3.5");
  const [opening_date, setOpening_date] = useState("");

  // Nominee Details
  const [nominee_name, setNominee_name] = useState("");
  const [relation, setRelation] = useState("");
  const [n_dob, setN_dob] = useState("");
  const [n_contact, setN_contact] = useState("");

  // Associate Details
  const [a_name, setA_name] = useState("");
  const [a_code, setA_code] = useState("");

  // Submit & Modal States
  const [submitting, setSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [successData, setSuccessData] = useState(null);

  const inputCls = "w-full bg-white/5 border border-blue-500/15 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-600 outline-none focus:border-blue-400 focus:bg-blue-500/5 transition-all";
  const labelCls = "flex items-center gap-2 text-xs font-semibold text-slate-300 mb-2";
  const sectionTitleCls = "flex items-center gap-2 text-lg font-bold text-emerald-400 mb-1";

  // ── Reset Form ──
  const resetForm = () => {
    setBranch("");
    setMembership_id("");
    setAccount_holder("");
    setFather_husband("");
    setDob("");
    setGender("");
    setMerital("");
    setOccupation("");
    setPhone("");
    setEmail("");
    setCity("");
    setState("");
    setPincode("");
    setAddress("");
    setAadhar("");
    setPan("");
    setVoter("");
    setInitital_d("1000");
    setMinimum_d("1000");
    setInterest("3.5");
    setOpening_date("");
    setNominee_name("");
    setRelation("");
    setN_dob("");
    setN_contact("");
    setA_name("");
    setA_code("");
    setShowSuccessModal(false);
    setSuccessData(null);
  };

  // ── Submit Handler ──
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const payload = {
        branch: branch,
        membership_id: Number(membership_id),
        account_holder: account_holder,
        father_husband: father_husband,
        dob: dob,
        gender: gender,
        merital: merital,
        occupation: occupation,
        phone: phone,
        email: email,
        city: city,
        state: state,
        pincode: pincode,
        address: address,
        aadhar: aadhar,
        pan: pan,
        voter: voter,
        initital_d: initital_d,
        minimum_d: minimum_d,
        interest: interest,
        opening_date: opening_date,
        nominee_name: nominee_name,
        relation: relation,
        n_dob: n_dob,
        n_contact: n_contact,
        a_name: a_name,
        a_code: Number(a_code)
      };
      console.log("📤 Sending payload:", payload);

      const resmain = await fetch("https://glbpay-master.onrender.com/api/home/open-saving-account", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(payload),
      });

      console.log("📥 Response Status:", resmain.status);
      
      const res = await resmain.json();
      console.log("📥 Response Data:", res);

      // ✅ Sahi status check - resmain.status use karo
      if (res.status === 201 || res.status === 200) {
        setSuccessData(res);
        setShowSuccessModal(true);
      } else {
        alert(res.msg || res.message || "Failed to open savings account. Please try again.");
      }
    } catch (error) {
      console.error("❌ Submit error:", error);
      alert(error.message || "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col gap-5 animate-fade-up">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-600/20 to-emerald-500/10 border border-emerald-500/20 rounded-[18px] p-5 sm:p-6">
        <div className="flex items-center gap-3">
          <Wallet size={28} className="text-emerald-400" />
          <h2 className="font-bold text-white text-xl">Savings Account Opening</h2>
        </div>
        <p className="text-sm text-slate-400 mt-1.5">Open new Savings Account with all banking facilities</p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="bg-gradient-card border border-blue-500/10 rounded-[18px] overflow-hidden">
          {/* Savings Account Details bar */}
          <div className="flex items-center gap-2.5 px-5 sm:px-6 py-4 bg-white/3 border-b border-blue-500/10">
            <FileText size={18} className="text-white" />
            <h3 className="font-semibold text-white text-base">Savings Account Details</h3>
          </div>

          <div className="p-5 sm:p-6 space-y-8">

            {/* Account Information */}
            <div className="space-y-4">
              <div>
                <h4 className={sectionTitleCls}><FileText size={18} /> Account Information</h4>
                <div className="h-0.5 bg-emerald-500/40 rounded-full mt-2 mb-4" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className={labelCls}><Building2 size={14} className="text-emerald-400" /> Branch Name <span className="text-red-400">*</span></label>
                  <input type="text" placeholder="Enter branch name" value={branch} onChange={(e) => setBranch(e.target.value)} className={inputCls} required />
                </div>
                <div>
                  <label className={labelCls}><CreditCard size={14} className="text-emerald-400" /> Membership ID <span className="text-red-400">*</span></label>
                  <input type="number" placeholder="Enter membership ID" value={membership_id} onChange={(e) => setMembership_id(e.target.value)} className={inputCls} required />
                </div>
                <div>
                  <label className={labelCls}><User size={14} className="text-emerald-400" /> Account Holder Name <span className="text-red-400">*</span></label>
                  <input type="text" placeholder="Enter full name" value={account_holder} onChange={(e) => setAccount_holder(e.target.value)} className={inputCls} required />
                </div>
                <div>
                  <label className={labelCls}><Users size={14} className="text-emerald-400" /> Father/Husband Name <span className="text-red-400">*</span></label>
                  <input type="text" placeholder="Enter father/husband name" value={father_husband} onChange={(e) => setFather_husband(e.target.value)} className={inputCls} required />
                </div>
                <div>
                  <label className={labelCls}><Calendar size={14} className="text-emerald-400" /> Date of Birth <span className="text-red-400">*</span></label>
                  <input type="date" value={dob} onChange={(e) => setDob(e.target.value)} className={inputCls} required />
                </div>
                <div>
                  <label className={labelCls}><User size={14} className="text-emerald-400" /> Gender <span className="text-red-400">*</span></label>
                  <select value={gender} onChange={(e) => setGender(e.target.value)} className={inputCls} required>
                    <option value="" className="bg-[#08122a]">Select Gender</option>
                    <option value="Male" className="bg-[#08122a]">Male</option>
                    <option value="Female" className="bg-[#08122a]">Female</option>
                    <option value="Other" className="bg-[#08122a]">Other</option>
                  </select>
                </div>
                <div>
                  <label className={labelCls}><Heart size={14} className="text-emerald-400" /> Marital Status <span className="text-red-400">*</span></label>
                  <select value={merital} onChange={(e) => setMerital(e.target.value)} className={inputCls} required>
                    <option value="" className="bg-[#08122a]">Select Status</option>
                    <option value="Single" className="bg-[#08122a]">Single</option>
                    <option value="Married" className="bg-[#08122a]">Married</option>
                    <option value="Divorced" className="bg-[#08122a]">Divorced</option>
                    <option value="Widowed" className="bg-[#08122a]">Widowed</option>
                  </select>
                </div>
                <div>
                  <label className={labelCls}><Briefcase size={14} className="text-emerald-400" /> Occupation <span className="text-red-400">*</span></label>
                  <input type="text" placeholder="Enter occupation" value={occupation} onChange={(e) => setOccupation(e.target.value)} className={inputCls} required />
                </div>
              </div>
            </div>

            {/* Contact Information */}
            <div className="space-y-4">
              <div>
                <h4 className={sectionTitleCls}><UserCircle size={18} /> Contact Information</h4>
                <div className="h-0.5 bg-emerald-500/40 rounded-full mt-2 mb-4" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className={labelCls}><Phone size={14} className="text-emerald-400" /> Mobile Number <span className="text-red-400">*</span></label>
                  <input type="tel" maxLength={10} placeholder="Enter 10-digit mobile number" value={phone} onChange={(e) => setPhone(e.target.value)} className={inputCls} required />
                  <p className="text-[10px] text-slate-500 mt-1.5">10-digit mobile number</p>
                </div>
                <div>
                  <label className={labelCls}><Mail size={14} className="text-emerald-400" /> Email Address <span className="text-red-400">*</span></label>
                  <input type="email" placeholder="Enter email address" value={email} onChange={(e) => setEmail(e.target.value)} className={inputCls} required />
                </div>
                <div>
                  <label className={labelCls}><Building2 size={14} className="text-emerald-400" /> City <span className="text-red-400">*</span></label>
                  <input type="text" placeholder="Enter city" value={city} onChange={(e) => setCity(e.target.value)} className={inputCls} required />
                </div>
                <div>
                  <label className={labelCls}><Map size={14} className="text-emerald-400" /> State <span className="text-red-400">*</span></label>
                  <input type="text" placeholder="Enter state" value={state} onChange={(e) => setState(e.target.value)} className={inputCls} required />
                </div>
                <div>
                  <label className={labelCls}><MapPin size={14} className="text-emerald-400" /> Pincode <span className="text-red-400">*</span></label>
                  <input type="text" maxLength={6} placeholder="Enter pincode" value={pincode} onChange={(e) => setPincode(e.target.value)} className={inputCls} required />
                  <p className="text-[10px] text-slate-500 mt-1.5">6-digit pincode</p>
                </div>
              </div>
              <div>
                <label className={labelCls}><Home size={14} className="text-emerald-400" /> Permanent Address <span className="text-red-400">*</span></label>
                <textarea rows="3" placeholder="Enter complete permanent address" value={address} onChange={(e) => setAddress(e.target.value)}
                  className="w-full bg-white/5 border border-blue-500/15 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-600 outline-none focus:border-blue-400 focus:bg-blue-500/5 transition-all resize-none" required />
              </div>
            </div>

            {/* KYC Documents */}
            <div className="space-y-4">
              <div>
                <h4 className={sectionTitleCls}><IdCard size={18} /> KYC Documents</h4>
                <div className="h-0.5 bg-emerald-500/40 rounded-full mt-2 mb-4" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className={labelCls}><CreditCard size={14} className="text-emerald-400" /> Aadhar Number <span className="text-red-400">*</span></label>
                  <input type="text" maxLength={12} placeholder="Enter 12-digit Aadhar number" value={aadhar} onChange={(e) => setAadhar(e.target.value)} className={inputCls} required />
                  <p className="text-[10px] text-slate-500 mt-1.5">12-digit Aadhar number</p>
                </div>
                <div>
                  <label className={labelCls}><CreditCard size={14} className="text-emerald-400" /> PAN Number <span className="text-red-400">*</span></label>
                  <input type="text" placeholder="Enter PAN number" value={pan} onChange={(e) => setPan(e.target.value.toUpperCase())} className={inputCls} required />
                  <p className="text-[10px] text-slate-500 mt-1.5">Format: ABCDE1234F</p>
                </div>
                <div>
                  <label className={labelCls}><IdCard size={14} className="text-emerald-400" /> Voter ID <span className="text-red-400">*</span></label>
                  <input type="text" placeholder="Enter Voter ID" value={voter} onChange={(e) => setVoter(e.target.value)} className={inputCls} required />
                </div>
              </div>
            </div>

            {/* Account Features */}
            <div className="space-y-4">
              <div>
                <h4 className={sectionTitleCls}><Settings size={18} /> Account Features</h4>
                <div className="h-0.5 bg-emerald-500/40 rounded-full mt-2 mb-4" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className={labelCls}><Banknote size={14} className="text-emerald-400" /> Initial Deposit (₹) <span className="text-red-400">*</span></label>
                  <input type="number" value={initital_d} onChange={(e) => setInitital_d(e.target.value)} className={inputCls} required />
                  <p className="text-[10px] text-slate-500 mt-1.5">Minimum ₹1,000 required</p>
                </div>
                <div>
                  <label className={labelCls}><Calculator size={14} className="text-emerald-400" /> Minimum Balance (₹) <span className="text-red-400">*</span></label>
                  <input type="number" value={minimum_d} onChange={(e) => setMinimum_d(e.target.value)} className={inputCls} required />
                </div>
                <div>
                  <label className={labelCls}><Percent size={14} className="text-emerald-400" /> Interest Rate (%) <span className="text-red-400">*</span></label>
                  <input type="number" step="0.1" value={interest} onChange={(e) => setInterest(e.target.value)} className={inputCls} required />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className={labelCls}><Calendar size={14} className="text-emerald-400" /> Account Open Date <span className="text-red-400">*</span></label>
                  <input type="date" value={opening_date} onChange={(e) => setOpening_date(e.target.value)} className={inputCls} required />
                </div>
              </div>
            </div>

            {/* Nominee Details */}
            <div className="space-y-4">
              <div>
                <h4 className={sectionTitleCls}><User size={18} /> Nominee Details</h4>
                <div className="h-0.5 bg-emerald-500/40 rounded-full mt-2 mb-4" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className={labelCls}><User size={14} className="text-emerald-400" /> Nominee Name <span className="text-red-400">*</span></label>
                  <input type="text" placeholder="Enter nominee name" value={nominee_name} onChange={(e) => setNominee_name(e.target.value)} className={inputCls} required />
                </div>
                <div>
                  <label className={labelCls}><Users size={14} className="text-emerald-400" /> Relation with Nominee <span className="text-red-400">*</span></label>
                  <input type="text" placeholder="e.g., Wife, Son, Daughter" value={relation} onChange={(e) => setRelation(e.target.value)} className={inputCls} required />
                </div>
                <div>
                  <label className={labelCls}><Calendar size={14} className="text-emerald-400" /> Nominee Date of Birth <span className="text-red-400">*</span></label>
                  <input type="date" value={n_dob} onChange={(e) => setN_dob(e.target.value)} className={inputCls} required />
                </div>
              </div>
              <div>
                <label className={labelCls}><Phone size={14} className="text-emerald-400" /> Nominee Contact <span className="text-red-400">*</span></label>
                <input type="tel" maxLength={10} placeholder="Enter contact number" value={n_contact} onChange={(e) => setN_contact(e.target.value)} className={`${inputCls} max-w-md`} required />
              </div>
            </div>

            {/* Associate Details */}
            <div className="space-y-4">
              <div>
                <h4 className={sectionTitleCls}><Handshake size={18} /> Associate Details</h4>
                <div className="h-0.5 bg-emerald-500/40 rounded-full mt-2 mb-4" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}><User size={14} className="text-emerald-400" /> Associate Name <span className="text-red-400">*</span></label>
                  <input type="text" placeholder="Enter associate name" value={a_name} onChange={(e) => setA_name(e.target.value)} className={inputCls} required />
                </div>
                <div>
                  <label className={labelCls}><CreditCard size={14} className="text-emerald-400" /> Associate Code <span className="text-red-400">*</span></label>
                  <input type="number" placeholder="Enter associate code" value={a_code} onChange={(e) => setA_code(e.target.value)} className={inputCls} required />
                </div>
              </div>

              {/* Account Summary */}
              <div className="border-2 border-emerald-500/30 rounded-2xl p-5 bg-emerald-500/5">
                <div className="flex items-center gap-2 mb-4">
                  <Calculator size={18} className="text-white" />
                  <h5 className="font-bold text-white text-base">Account Summary</h5>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-white/5 border border-blue-500/10 rounded-xl p-4 text-center">
                    <p className="text-[10px] text-slate-500 uppercase tracking-wide mb-1">Initial Deposit</p>
                    <p className="text-xl font-bold text-white">₹ {initital_d || 0}</p>
                  </div>
                  <div className="bg-white/5 border border-blue-500/10 rounded-xl p-4 text-center">
                    <p className="text-[10px] text-slate-500 uppercase tracking-wide mb-1">Min. Balance</p>
                    <p className="text-xl font-bold text-white">₹ {minimum_d || 0}</p>
                  </div>
                  <div className="bg-white/5 border border-blue-500/10 rounded-xl p-4 text-center">
                    <p className="text-[10px] text-slate-500 uppercase tracking-wide mb-1">Interest Rate</p>
                    <p className="text-xl font-bold text-white">{interest || 0}%</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Submit */}
            <div className="flex justify-end pt-4 border-t border-blue-500/10">
              <button 
                type="submit"
                disabled={submitting}
                className="px-6 py-2.5 bg-gradient-brand text-white font-bold rounded-xl shadow-blue hover:-translate-y-0.5 hover:shadow-xl transition-all text-sm disabled:opacity-50"
              >
                {submitting ? "Opening Account..." : "Open Savings Account"}
              </button>
            </div>
          </div>
        </div>
      </form>

      {/* ── SUCCESS MODAL ── */}
      {showSuccessModal && successData && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-up">
          <div className="bg-[#0c1a3a] border border-emerald-500/20 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-2xl relative">
            
            {/* Close Button */}
            <button
              onClick={resetForm}
              className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors text-xl z-10"
            >
              ✕
            </button>

            {/* Header */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center flex-shrink-0">
                <CheckCircle size={28} className="text-emerald-400" />
              </div>
              <div>
                <h3 className="text-white font-bold text-lg">Savings Account Opened Successfully!</h3>
                <p className="text-xs text-slate-400">Account has been created with all banking facilities</p>
              </div>
            </div>

            {/* Savings Number - Highlight */}
            <div className="bg-gradient-to-r from-emerald-500/10 to-blue-500/10 border border-emerald-500/20 rounded-xl p-4 mb-6 text-center">
              <p className="text-xs text-slate-400 mb-1">Savings Account Number</p>
              <p className="font-mono text-2xl font-bold text-emerald-400 tracking-wider">
                {successData.saving_number || successData.data?.saving_number || 'N/A'}
              </p>
            </div>

            {/* Account Details Summary */}
            <div className="space-y-2.5 mb-6">
              <div className="flex justify-between text-sm border-b border-blue-500/10 pb-2">
                <span className="text-slate-400">Account Holder</span>
                <span className="text-white font-medium">{successData.data?.account_holder || successData.account_holder || 'N/A'}</span>
              </div>
              <div className="flex justify-between text-sm border-b border-blue-500/10 pb-2">
                <span className="text-slate-400">Membership ID</span>
                <span className="text-white font-medium">{successData.data?.membership_id || successData.membership_id || 'N/A'}</span>
              </div>
              <div className="flex justify-between text-sm border-b border-blue-500/10 pb-2">
                <span className="text-slate-400">Branch</span>
                <span className="text-white font-medium">{successData.data?.branch || successData.branch || 'N/A'}</span>
              </div>
              <div className="flex justify-between text-sm border-b border-blue-500/10 pb-2">
                <span className="text-slate-400">Phone</span>
                <span className="text-white font-medium">{successData.data?.phone || successData.phone || 'N/A'}</span>
              </div>
              <div className="flex justify-between text-sm border-b border-blue-500/10 pb-2">
                <span className="text-slate-400">Email</span>
                <span className="text-white font-medium">{successData.data?.email || successData.email || 'N/A'}</span>
              </div>
              <div className="flex justify-between text-sm border-b border-blue-500/10 pb-2">
                <span className="text-slate-400">Initial Deposit</span>
                <span className="text-white font-medium">₹{successData.data?.initital_d || successData.initital_d || 'N/A'}</span>
              </div>
              <div className="flex justify-between text-sm border-b border-blue-500/10 pb-2">
                <span className="text-slate-400">Interest Rate</span>
                <span className="text-white font-medium">{successData.data?.interest || successData.interest || 'N/A'}%</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Opening Date</span>
                <span className="text-white font-medium">{successData.data?.opening_date || successData.opening_date || 'N/A'}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={resetForm}
                className="flex-1 bg-gradient-brand text-white font-semibold py-3 rounded-xl hover:-translate-y-0.5 transition-all shadow-blue text-sm"
              >
                Open Another Account
              </button>
              <button
                onClick={() => {
                  window.dispatchEvent(new CustomEvent('navigate', { detail: 'view-accounts' }));
                }}
                className="flex-1 bg-white/10 text-white font-semibold py-3 rounded-xl hover:bg-white/20 transition-all border border-blue-500/20 text-sm"
              >
                View All Accounts
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}