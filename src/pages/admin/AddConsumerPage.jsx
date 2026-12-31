import { useState } from "react";
import {
  Check, UserCircle, PhoneCall, MapPinHouse, Building2, Share2,
  Upload, Phone, Mail, CreditCard, FileText, MapPin, Lock,
  CheckCircle, AlertCircle, RefreshCw,
} from "lucide-react";
import axios from "axios";

const stepLabels = ["Personal", "Contact", "Address", "Bank", "Shares"];

export default function AddConsumerPage() {

  const [step, setStep] = useState(1);

  // Step 1
  const [photo, setPhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);
  const [fullName, setFullName] = useState("");
  const [fatherName, setFatherName] = useState("");
  const [dob, setDob] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [maritalStatus, setMaritalStatus] = useState("");

  // Step 2
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [aadhaar, setAadhaar] = useState("");
  const [pan, setPan] = useState("");
  const [nationality, setNationality] = useState("Indian");
  const [password, setPassword] = useState("");

  // Step 3
  const [presentAddress, setPresentAddress] = useState("");
  const [sameAddress, setSameAddress] = useState(false);
  const [permanentAddress, setPermanentAddress] = useState("");
  const [city, setCity] = useState("");
  const [stateVal, setStateVal] = useState("");
  const [pincode, setPincode] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [pincodeLoading, setPincodeLoading] = useState(false);
  const [pincodeError, setPincodeError] = useState("");

  // Step 4
  const [bankName, setBankName] = useState("");
  const [accountHolder, setAccountHolder] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [ifsc, setIfsc] = useState("");
  const [branchName, setBranchName] = useState("");

  // Step 5
  const [allotmentDate, setAllotmentDate] = useState("");
  const [numShares, setNumShares] = useState("");
  const [shareValue, setShareValue] = useState("");
  const [generatedNumber, setGeneratedNumber] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Success Modal States
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [successData, setSuccessData] = useState(null);

  // ── Helpers ──────────────────────────────────────
  const calcAge = (val) => {
    if (!val || val.length < 10) return "";
    const [dd, mm, yyyy] = val.split("/");
    if (!dd || !mm || !yyyy || yyyy.length < 4) return "";
    const birth = new Date(`${yyyy}-${mm}-${dd}`);
    if (isNaN(birth)) return "";
    return Math.floor((Date.now() - birth.getTime()) / (1000 * 60 * 60 * 24 * 365.25)).toString();
  };

  const handleDobChange = (e) => {
    let val = e.target.value.replace(/\D/g, "");
    if (val.length >= 3 && val.length <= 4) val = val.slice(0, 2) + "/" + val.slice(2);
    else if (val.length > 4) val = val.slice(0, 2) + "/" + val.slice(2, 4) + "/" + val.slice(4, 8);
    setDob(val);
    setAge(calcAge(val));
  };

  const handleAllotmentDateChange = (e) => {
    let val = e.target.value.replace(/\D/g, "");
    if (val.length >= 3 && val.length <= 4) val = val.slice(0, 2) + "/" + val.slice(2);
    else if (val.length > 4) val = val.slice(0, 2) + "/" + val.slice(2, 4) + "/" + val.slice(4, 8);
    setAllotmentDate(val);
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPhoto(file);
      setPhotoPreview(URL.createObjectURL(file));
    }
  };

  const fetchPincode = async (pin) => {
    if (pin.length !== 6) { setPincodeError("Please enter a valid 6-digit PIN code"); return; }
    setPincodeLoading(true);
    setPincodeError("");
    try {
      const res = await fetch(`https://api.postalpincode.in/pincode/${pin}`);
      const data = await res.json();
      if (data[0].Status === "Success" && data[0].PostOffice?.length) {
        const po = data[0].PostOffice[0];
        setCity(po.Block || po.District || "");
        setStateVal(po.State || "");
        setPincodeError("");
      } else {
        setPincodeError("Invalid PIN code.");
        setCity(""); setStateVal("");
      }
    } catch {
      setPincodeError("Error fetching pincode.");
      setCity(""); setStateVal("");
    } finally {
      setPincodeLoading(false);
    }
  };

  const handlePincodeChange = (e) => {
    const val = e.target.value.replace(/\D/g, "").slice(0, 6);
    setPincode(val);
    if (val.length === 6) fetchPincode(val);
    else { setCity(""); setStateVal(""); setPincodeError(""); }
  };

  const handleNationalityChange = (val) => {
    setNationality(val);
    setCity(""); setStateVal(""); setPincode(""); setPostalCode(""); setPincodeError("");
  };

  const generateNumber = async () => {
    setGeneratedNumber("PENDING — Will be assigned by server");
  };

  // ── Reset Form Function ──
  const resetForm = () => {
    setStep(1);
    setFullName("");
    setFatherName("");
    setDob("");
    setAge("");
    setGender("");
    setMaritalStatus("");
    setMobile("");
    setEmail("");
    setAadhaar("");
    setPan("");
    setPassword("");
    setPresentAddress("");
    setPermanentAddress("");
    setCity("");
    setStateVal("");
    setPincode("");
    setBankName("");
    setAccountHolder("");
    setAccountNumber("");
    setIfsc("");
    setBranchName("");
    setAllotmentDate("");
    setNumShares("");
    setShareValue("");
    setGeneratedNumber("");
    setPhoto(null);
    setPhotoPreview(null);
    setShowSuccessModal(false);
    setSuccessData(null);
  };

  // ── SUBMIT - CORRECT FormData with EXACT field names ──
  const handleSubmit = async () => {
    setSubmitting(true);
    try {
        
      const formData = new FormData();
      console.log(formData)
      
      // Photo
      if (photo) {
        formData.append("photo", photo);
      }
      
      // Personal - EXACT field names
      formData.append("name", fullName);
      formData.append("father", fatherName);
      formData.append("dob", dob);
      formData.append("age", age);
      formData.append("gender", gender);
      formData.append("merital", maritalStatus);
      formData.append("password", password);
      
      // Contact - EXACT field names
      formData.append("phone", mobile);
      formData.append("email", email);
      formData.append("aadhar", aadhaar);
      formData.append("pan", pan);
      formData.append("nationality", nationality.toUpperCase());
      
      // Address - EXACT field names
      formData.append("present_address", presentAddress);
      formData.append("city", city);
      formData.append("state", stateVal);
      formData.append("pincode", nationality === "Indian" ? pincode : postalCode);
      
      // Bank - EXACT field names
      formData.append("bank", bankName);
      formData.append("accountholder", accountHolder);
      formData.append("accountno", accountNumber);
      formData.append("ifsc", ifsc);
      formData.append("branch", branchName);
      
      // Shares - EXACT field names
      formData.append("doa", allotmentDate);
      formData.append("nos", numShares);
      formData.append("share_value", shareValue);

      console.log("📤 Sending FormData with fields:");
      for (let pair of formData.entries()) {
        console.log("  ", pair[0], "=", pair[1]);
      }

      const res = await axios.post("https://glbpay-master.onrender.com/api/home/add-consumer", formData)
    
      if (res.status === 201) {
        // ✅ Show success modal instead of alert
        setSuccessData(res.data);
        setShowSuccessModal(true);
      } else {
        alert("Registration failed. Please try again.");
      }
    } catch (error) {
      console.error("❌ Submit error:", error);
      const errorMsg = error.response?.data?.message || "Something went wrong. Please try again.";
      alert(errorMsg);
    } finally {
      setSubmitting(false);
    }
  };

  // ── Input class ──────────────────────────────────
  const inputCls = "w-full bg-white/5 border border-cyan-300/15 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-400 outline-none focus:border-teal-300 focus:bg-cyan-400/5 transition-all";
  const labelCls = "block text-xs font-medium text-slate-400 mb-1.5";

  return (
    <div className="flex flex-col gap-5 fin-enter">
      {/* Header */}
      <div className="fin-surface border border-cyan-300/10 rounded-[18px] p-5 sm:p-6">
        <h2 className="font-bold text-white text-lg mb-2">Add New Consumer</h2>
        <p className="text-sm text-slate-400">
          Register a new consumer with complete personal, address, and bank details.
        </p>
      </div>

      {/* Steps Card */}
      <div className="fin-surface border border-cyan-300/10 rounded-[18px] p-5 sm:p-6">

        {/* Step Indicators */}
        <div className="fin-steps grid grid-cols-5 sm:flex sm:items-center sm:gap-4 mb-6 overflow-x-auto pb-2">
          {stepLabels.map((label, i) => (
            <div key={i} className="flex flex-col sm:flex-row items-center gap-2 flex-shrink-0">
              <button aria-label={label} aria-current={step === i + 1 ? "step" : undefined} onClick={() => setStep(i + 1)}
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                  step === i + 1 ? "fin-ocean text-white"
                  : step > i + 1 ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                  : "bg-white/5 text-slate-400 border border-cyan-300/10"
                }`}>
                {step > i + 1 ? <Check size={14} /> : i + 1}
              </button>
              <span className={`text-xs font-medium ${step === i + 1 ? "text-white" : "text-slate-400"}`}>{label}</span>
              {i < 4 && <div className={`hidden sm:block w-6 h-px ${step > i + 1 ? "bg-emerald-500/30" : "bg-cyan-400/10"}`} />}
            </div>
          ))}
        </div>

        {/* ── Step 1: Personal ── */}
        {step === 1 && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <UserCircle size={20} className="text-cyan-300" />
              <h3 className="font-semibold text-white text-base">Personal Information</h3>
            </div>
            <p className="text-xs text-slate-400 mb-4">Basic details and photo of the consumer</p>

            {/* Photo Upload */}
            <div className="border-2 border-dashed border-cyan-300/20 rounded-xl p-6 text-center hover:border-teal-300/40 transition-all">
              {photoPreview ? (
                <img src={photoPreview} alt="preview" className="w-24 h-24 rounded-xl object-cover mx-auto mb-2" />
              ) : (
                <>
                  <Upload size={32} className="text-slate-400 mx-auto mb-2" />
                  <p className="text-sm text-slate-400">Click to Upload</p>
                  <p className="text-xs text-slate-400 mt-1">Passport size, JPG/PNG, Max 2MB</p>
                </>
              )}
              <input type="file" className="hidden" id="photo-upload" accept="image/*" onChange={handlePhotoChange} />
              <label htmlFor="photo-upload"
                className="mt-3 inline-block px-4 py-2 bg-cyan-400/10 border border-cyan-300/20 rounded-lg text-xs text-cyan-300 cursor-pointer hover:bg-cyan-400/20 transition-all">
                {photoPreview ? "Change Photo" : "Choose File"}
              </label>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>Full Name <span className="text-red-400">*</span></label>
                <input type="text" placeholder="Enter full name" value={fullName} onChange={(e) => setFullName(e.target.value)} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Father's Name <span className="text-red-400">*</span></label>
                <input type="text" placeholder="Enter father's name" value={fatherName} onChange={(e) => setFatherName(e.target.value)} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Date of Birth <span className="text-red-400">*</span></label>
                <input type="text" placeholder="DD/MM/YYYY" value={dob} onChange={handleDobChange} maxLength={10} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Age</label>
                <input type="text" placeholder="Auto-calculated" value={age} disabled className={`${inputCls} cursor-not-allowed opacity-50`} />
              </div>
              <div>
                <label className={labelCls}>Gender <span className="text-red-400">*</span></label>
                <select value={gender} onChange={(e) => setGender(e.target.value)} className={inputCls}>
                  <option value="" className="bg-[#0b222e]">Select Gender</option>
                  <option value="Male" className="bg-[#0b222e]">Male</option>
                  <option value="Female" className="bg-[#0b222e]">Female</option>
                  <option value="Other" className="bg-[#0b222e]">Other</option>
                </select>
              </div>
              <div>
                <label className={labelCls}>Marital Status <span className="text-red-400">*</span></label>
                <select value={maritalStatus} onChange={(e) => setMaritalStatus(e.target.value)} className={inputCls}>
                  <option value="" className="bg-[#0b222e]">Select Status</option>
                  <option value="Single" className="bg-[#0b222e]">Single</option>
                  <option value="Married" className="bg-[#0b222e]">Married</option>
                  <option value="Divorced" className="bg-[#0b222e]">Divorced</option>
                  <option value="Widowed" className="bg-[#0b222e]">Widowed</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* ── Step 2: Contact ── */}
        {step === 2 && (
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-cyan-400/15 border border-cyan-300/20 flex items-center justify-center">
                <PhoneCall size={22} className="text-cyan-300" />
              </div>
              <div>
                <h3 className="font-semibold text-white text-lg">Contact Information</h3>
                <p className="text-xs text-slate-400">Contact details & identification information</p>
              </div>
            </div>
            <div className="border-t border-cyan-300/10 pt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="flex items-center gap-2 text-xs font-semibold text-slate-300 mb-2">
                    <Phone size={14} className="text-cyan-300" /> Mobile Number <span className="text-red-400">*</span>
                  </label>
                  <input type="tel" maxLength={10} placeholder="Enter 10-digit mobile number" value={mobile} onChange={(e) => setMobile(e.target.value)} className={inputCls} />
                </div>
                <div>
                  <label className="flex items-center gap-2 text-xs font-semibold text-slate-300 mb-2">
                    <Mail size={14} className="text-cyan-300" /> Email Address
                  </label>
                  <input type="email" placeholder="Enter email address" value={email} onChange={(e) => setEmail(e.target.value)} className={inputCls} />
                </div>
                <div>
                  <label className="flex items-center gap-2 text-xs font-semibold text-slate-300 mb-2">
                    <CreditCard size={14} className="text-cyan-300" /> Aadhaar Number <span className="text-red-400">*</span>
                  </label>
                  <input type="text" maxLength={12} placeholder="Enter 12-digit Aadhaar number" value={aadhaar} onChange={(e) => setAadhaar(e.target.value)} className={inputCls} />
                </div>
                <div>
                  <label className="flex items-center gap-2 text-xs font-semibold text-slate-300 mb-2">
                    <FileText size={14} className="text-cyan-300" /> PAN Number
                  </label>
                  <input type="text" placeholder="Enter PAN Number" value={pan} onChange={(e) => setPan(e.target.value.toUpperCase())} className={inputCls} />
                </div>
                <div>
                  <label className="flex items-center gap-2 text-xs font-semibold text-slate-300 mb-2">
                    <MapPin size={14} className="text-cyan-300" /> Nationality <span className="text-red-400">*</span>
                  </label>
                  <select value={nationality} onChange={(e) => handleNationalityChange(e.target.value)} className={inputCls}>
                    <option value="Indian" className="bg-[#0b222e]">🇮🇳 Indian</option>
                    <option value="Nepali" className="bg-[#0b222e]">🇳🇵 Nepali</option>
                  </select>
                  <p className="text-[10px] text-slate-400 mt-2">
                    {nationality === "Indian" ? "Indian citizens can use PIN Code auto address." : "Nepali users will enter address manually."}
                  </p>
                </div>
                <div>
                  <label className="flex items-center gap-2 text-xs font-semibold text-slate-300 mb-2">
                    <Lock size={14} className="text-cyan-300" /> Password <span className="text-red-400">*</span>
                  </label>
                  <input type="password" maxLength={6} placeholder="Enter 6-digit password" value={password} onChange={(e) => setPassword(e.target.value)} className={inputCls} />
                  <p className="text-[10px  ] text-slate-400 mt-2">Minimum 6 characters required.</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── Step 3: Address ── */}
        {step === 3 && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <MapPinHouse size={20} className="text-cyan-300" />
              <h3 className="font-semibold text-white text-base">Address Information</h3>
            </div>
            <p className="text-xs text-slate-400 mb-4">Current and permanent address details</p>

            <div className="space-y-4">
              <div>
                <label className={labelCls}>Present Address <span className="text-red-400">*</span></label>
                <textarea rows="3" placeholder="Enter complete present address" value={presentAddress}
                  onChange={(e) => setPresentAddress(e.target.value)}
                  className="w-full bg-white/5 border border-cyan-300/15 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-400 outline-none focus:border-teal-300 focus:bg-cyan-400/5 transition-all resize-none" />
              </div>

              <label className="flex items-center gap-2.5 cursor-pointer group">
                <input type="checkbox" checked={sameAddress}
                  onChange={(e) => { setSameAddress(e.target.checked); if (e.target.checked) setPermanentAddress(presentAddress); }}
                  className="w-4 h-4 rounded border border-cyan-300/30 bg-white/5 accent-teal-400 cursor-pointer" />
                <span className="text-xs text-slate-400 group-hover:text-slate-300 transition-colors">
                  Permanent address is same as present address
                </span>
              </label>

              <div>
                <label className={labelCls}>Permanent Address <span className="text-red-400">*</span></label>
                <textarea rows="3" placeholder="Enter complete permanent address"
                  value={sameAddress ? presentAddress : permanentAddress}
                  disabled={sameAddress}
                  onChange={(e) => setPermanentAddress(e.target.value)}
                  className={`w-full bg-white/5 border border-cyan-300/15 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-400 outline-none focus:border-teal-300 focus:bg-cyan-400/5 transition-all resize-none ${sameAddress ? "opacity-40 cursor-not-allowed" : ""}`} />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>City <span className="text-red-400">*</span></label>
                  <input type="text" placeholder={nationality === "Indian" ? "Auto-filled from PIN code" : "Enter city"}
                    value={city} onChange={(e) => setCity(e.target.value)} className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>{nationality === "Nepali" ? "Province / State" : "State"} <span className="text-red-400">*</span></label>
                  <input type="text" placeholder={nationality === "Indian" ? "Auto-filled from PIN code" : "Enter province/state"}
                    value={stateVal} onChange={(e) => setStateVal(e.target.value)} className={inputCls} />
                </div>
              </div>

              {nationality === "Indian" ? (
                <div>
                  <label className={labelCls}>Pin Code <span className="text-red-400">*</span></label>
                  <div className="relative max-w-xs">
                    <input type="text" placeholder="Enter 6-digit pin code" maxLength="6"
                      value={pincode} onChange={handlePincodeChange}
                      className={`w-full bg-white/5 border ${pincodeError ? "border-red-500/50" : "border-cyan-300/15"} rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-400 outline-none focus:border-teal-300 focus:bg-cyan-400/5 transition-all pr-10`} />
                    {pincodeLoading && (
                      <div className="absolute right-3 top-1/2 -translate-y-1/2">
                        <div className="w-4 h-4 border-2 border-teal-300 border-t-transparent rounded-full animate-spin" />
                      </div>
                    )}
                    {!pincodeLoading && city && (
                      <div className="absolute right-3 top-1/2 -translate-y-1/2">
                        <CheckCircle size={14} className="text-emerald-400" />
                      </div>
                    )}
                  </div>
                  {pincodeError && <p className="text-xs text-red-400 mt-1">{pincodeError}</p>}
                  {!pincodeError && <p className="text-[10px] text-cyan-300/60 mt-1">City & state will auto-fill on valid PIN</p>}
                </div>
              ) : (
                <div>
                  <label className={labelCls}>Postal Code <span className="text-red-400">*</span></label>
                  <input type="text" placeholder="Enter postal code" maxLength="10"
                    value={postalCode} onChange={(e) => setPostalCode(e.target.value)}
                    className={`${inputCls} max-w-xs`} />
                </div>
              )}
            </div>
          </div>
        )}

        {/* ── Step 4: Bank ── */}
        {step === 4 && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <Building2 size={20} className="text-cyan-300" />
              <h3 className="font-semibold text-white text-base">Bank Details</h3>
            </div>
            <p className="text-xs text-slate-400 mb-4">Bank account information for transactions</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>Bank Name <span className="text-red-400">*</span></label>
                <input type="text" placeholder="Enter bank name" value={bankName} onChange={(e) => setBankName(e.target.value)} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Account Holder Name <span className="text-red-400">*</span></label>
                <input type="text" placeholder="Enter account holder name" value={accountHolder} onChange={(e) => setAccountHolder(e.target.value)} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Account Number <span className="text-red-400">*</span></label>
                <input type="text" placeholder="Enter account number" value={accountNumber} onChange={(e) => setAccountNumber(e.target.value)} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>IFSC Code <span className="text-red-400">*</span></label>
                <input type="text" placeholder="Enter IFSC code" value={ifsc} onChange={(e) => setIfsc(e.target.value.toUpperCase())} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Branch Name</label>
                <input type="text" placeholder="Enter branch name" value={branchName} onChange={(e) => setBranchName(e.target.value)} className={inputCls} />
              </div>
            </div>
          </div>
        )}

        {/* ── Step 5: Shares ── */}
        {step === 5 && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <Share2 size={20} className="text-cyan-300" />
              <h3 className="font-semibold text-white text-base">Share Details</h3>
            </div>
            <p className="text-xs text-slate-400 mb-4">Share allocation information</p>

            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Date of Allotment <span className="text-red-400">*</span></label>
                  <input type="text" placeholder="DD/MM/YYYY" maxLength={10} value={allotmentDate} onChange={handleAllotmentDateChange} className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>Number of Shares <span className="text-red-400">*</span></label>
                  <input type="number" placeholder="Enter number of shares" value={numShares} onChange={(e) => setNumShares(e.target.value)} className={inputCls} />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Share Value (₹) <span className="text-red-400">*</span></label>
                  <input type="number" placeholder="Enter value per share" value={shareValue} onChange={(e) => setShareValue(e.target.value)} className={inputCls} />
                </div>
              </div>

              {/* Membership Number Card */}
              <div className="mt-2 rounded-2xl border border-cyan-300/30 bg-cyan-400/5 overflow-hidden">
                <div className="flex items-center justify-center gap-2.5 py-3 border-b border-cyan-300/20 bg-cyan-300/[0.08]">
                  <CreditCard size={16} className="text-cyan-300" />
                  <p className="text-xs font-extrabold tracking-[2px] text-teal-200 uppercase">Generated Membership Number</p>
                </div>
                <div className="px-5 py-5">
                  <div className="bg-white/5 border border-cyan-300/15 rounded-xl px-6 py-4 text-center min-h-[56px] flex items-center justify-center">
                    {generatedNumber ? (
                      <span className="font-mono font-bold text-lg text-teal-200 tracking-widest">{generatedNumber}</span>
                    ) : (
                      <span className="font-mono font-bold text-xl text-cyan-300/50 tracking-[6px]">— — — — — — — —</span>
                    )}
                  </div>
                  <div className="flex items-center justify-center gap-3 mt-4">
                    <button type="button" onClick={generateNumber}
                      className="flex items-center gap-2 px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-white font-semibold text-sm rounded-xl transition-all">
                      <RefreshCw size={14} /> Generate Number
                    </button>
                    <button type="button" onClick={() => generatedNumber && navigator.clipboard.writeText(generatedNumber)}
                      className="flex items-center gap-2 px-5 py-2.5 fin-ocean text-white font-semibold text-sm rounded-xl transition-all">
                      <Upload size={14} className="rotate-180" /> Copy Number
                    </button>
                  </div>
                  <div className="flex items-start gap-2 mt-4 px-3 py-2.5 bg-emerald-500/8 border border-emerald-500/20 rounded-xl">
                    <AlertCircle size={14} className="text-emerald-400 flex-shrink-0 mt-0.5" />
                    <p className="text-xs text-emerald-400/80">A unique 10-digit membership number will be generated upon submission</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="flex items-center justify-between mt-6 pt-4 border-t border-cyan-300/10">
          <button onClick={() => setStep(Math.max(1, step - 1))} disabled={step === 1}
            className={`px-6 py-2.5 rounded-xl text-sm font-medium transition-all ${
              step === 1 ? "bg-white/5 text-slate-400 cursor-not-allowed" : "bg-white/10 text-white hover:bg-white/20"
            }`}>Previous</button>
          <button
            onClick={() => step === 5 ? handleSubmit() : setStep(Math.min(5, step + 1))}
            disabled={submitting}
            className="px-6 py-2.5 fin-ocean text-white font-bold rounded-xl hover:-translate-y-0.5 hover:shadow-xl transition-all text-sm disabled:opacity-50">
            {step === 5 ? (submitting ? "Registering..." : "Register Consumer") : "Next"}
          </button>
        </div>
      </div>

      {/* ── SUCCESS MODAL ── */}
      {showSuccessModal && successData && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4 fin-enter">
          <div className="fin-dialog border border-emerald-500/20 rounded-2xl max-w-md w-full p-6 shadow-2xl relative">
            
            {/* Close Button */}
            <button
              onClick={resetForm}
              className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors text-xl"
            >
              ✕
            </button>

            {/* Header */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center flex-shrink-0">
                <CheckCircle size={28} className="text-emerald-400" />
              </div>
              <div>
                <h3 className="text-white font-bold text-lg">Registration Successful!</h3>
                <p className="text-xs text-slate-400">Consumer has been added successfully</p>
              </div>
            </div>

            {/* Membership Number - Highlight */}
            <div className="bg-gradient-to-r from-emerald-500/10 to-cyan-400/10 border border-emerald-500/20 rounded-xl p-4 mb-6 text-center">
              <p className="text-xs text-slate-400 mb-1">Membership Number</p>
              <p className="font-mono text-2xl font-bold text-emerald-400 tracking-wider">
                {successData.membership_no || successData.data?.membership_no || 'N/A'}
              </p>
            </div>

            {/* Consumer Details Summary */}
            <div className="space-y-2.5 mb-6">
              <div className="flex justify-between text-sm border-b border-cyan-300/10 pb-2">
                <span className="text-slate-400">Name</span>
                <span className="text-white font-medium">{successData.data?.name || 'N/A'}</span>
              </div>
              <div className="flex justify-between text-sm border-b border-cyan-300/10 pb-2">
                <span className="text-slate-400">Phone</span>
                <span className="text-white font-medium">{successData.data?.phone || 'N/A'}</span>
              </div>
              <div className="flex justify-between text-sm border-b border-cyan-300/10 pb-2">
                <span className="text-slate-400">Email</span>
                <span className="text-white font-medium">{successData.data?.email || 'N/A'}</span>
              </div>
              <div className="flex justify-between text-sm border-b border-cyan-300/10 pb-2">
                <span className="text-slate-400">Shares</span>
                <span className="text-white font-medium">{successData.data?.nos || 0} shares</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Status</span>
                <span className="text-emerald-400 font-medium flex items-center gap-1">
                  <CheckCircle size={12} /> Active
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={resetForm}
                className="flex-1 fin-ocean text-white font-semibold py-3 rounded-xl hover:-translate-y-0.5 transition-all text-sm"
              >
                Add Another Consumer
              </button>
              <button
                onClick={() => {
                  window.dispatchEvent(new CustomEvent('navigate', { detail: 'consumers' }));
                }}
                className="flex-1 bg-white/10 text-white font-semibold py-3 rounded-xl hover:bg-white/20 transition-all border border-cyan-300/20 text-sm"
              >
                View All Consumers
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}