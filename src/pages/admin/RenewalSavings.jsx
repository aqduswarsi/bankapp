import { useState, useEffect } from "react";
import { 
  RefreshCw, User, Building2, Phone, CreditCard, 
  Calendar, Wallet, TrendingUp, CheckCircle, AlertCircle,
  RotateCcw, FileText, Search, UserCheck, Loader
} from "lucide-react";

export default function RenewalSavings() {
  // ✅ localStorage se data restore karo
  const getSavedData = () => {
    try {
      const saved = localStorage.getItem("renewal_savings_form");
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error("Error parsing saved data:", e);
    }
    return null;
  };

  const savedData = getSavedData();

  const [formData, setFormData] = useState({
    associateCode: savedData?.associateCode || "",
    associateName: savedData?.associateName || "",
    accountNumber: savedData?.accountNumber || "",
    holderName: savedData?.holderName || "",
    phoneNumber: savedData?.phoneNumber || "",
    branchName: savedData?.branchName || "",
    deposit: savedData?.deposit || "",
    depositBy: savedData?.depositBy || "bank",
    renewalDate: savedData?.renewalDate || new Date().toLocaleDateString('en-IN', { 
      day: '2-digit', month: '2-digit', year: 'numeric' 
    })
  });

  const [fetchingAgent, setFetchingAgent] = useState(false);
  const [fetchingAccount, setFetchingAccount] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [agentFound, setAgentFound] = useState(() => {
    const saved = getSavedData();
    return saved?.agentFound || false;
  });
  const [accountFound, setAccountFound] = useState(() => {
    const saved = getSavedData();
    return saved?.accountFound || false;
  });

  // ✅ Har change par localStorage mein save karo
  useEffect(() => {
    const dataToSave = {
      ...formData,
      agentFound,
      accountFound
    };
    localStorage.setItem("renewal_savings_form", JSON.stringify(dataToSave));
  }, [formData, agentFound, accountFound]);

  // ✅ Fetch agent details when associateCode changes
  useEffect(() => {
    if (formData.associateCode.length >= 4) {
      fetchAgentDetails();
    } else {
      setFormData(prev => ({ ...prev, associateName: "" }));
      setAgentFound(false);
      setError("");
    }
  }, [formData.associateCode]);

  // ✅ Fetch account details when accountNumber changes
  useEffect(() => {
    if (formData.accountNumber.length >= 4) {
      fetchAccountDetails();
    } else {
      setFormData(prev => ({ 
        ...prev, 
        holderName: "",
        phoneNumber: "",
        branchName: ""
      }));
      setAccountFound(false);
    }
  }, [formData.accountNumber]);

  const fetchAgentDetails = async () => {
    if (formData.associateCode.length < 4) return;
    
    setFetchingAgent(true);
    setError("");
    
    try {
      const token = localStorage.getItem("glbpay_admin_token");
      const res = await fetch(`https://glbpay.onrender.com/api/home/fetch-agent/${formData.associateCode}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      
      if (res.ok && data.name) {
        setFormData(prev => ({ 
          ...prev, 
          associateName: data.name 
        }));
        setAgentFound(true);
        setError("");
      } else {
        setFormData(prev => ({ ...prev, associateName: "" }));
        setAgentFound(false);
        setError(data.msg || "Agent not found");
      }
    } catch (error) {
      console.error("Error fetching agent:", error);
      setFormData(prev => ({ ...prev, associateName: "" }));
      setAgentFound(false);
      setError("Network error. Please try again.");
    } finally {
      setFetchingAgent(false);
    }
  };

  const fetchAccountDetails = async () => {
    if (formData.accountNumber.length < 4) return;
    
    setFetchingAccount(true);
    setError("");
    
    try {
      const token = localStorage.getItem("glbpay_admin_token");
      const res = await fetch(`https://glbpay.onrender.com/api/home/fetch-accounts/${formData.accountNumber}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      
      if (res.ok && data.holder) {
        setFormData(prev => ({ 
          ...prev, 
          holderName: data.holder || "",
          phoneNumber: data.phone || "",
          branchName: data.branch || ""
        }));
        setAccountFound(true);
        setError("");
      } else {
        setFormData(prev => ({ 
          ...prev, 
          holderName: "",
          phoneNumber: "",
          branchName: ""
        }));
        setAccountFound(false);
        setError(data.msg || "Account not found");
      }
    } catch (error) {
      console.error("Error fetching account:", error);
      setFormData(prev => ({ 
        ...prev, 
        holderName: "",
        phoneNumber: "",
        branchName: ""
      }));
      setAccountFound(false);
      setError("Network error. Please try again.");
    } finally {
      setFetchingAccount(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.associateCode) {
      setError("Please enter Associate Code");
      return;
    }
    if (!formData.accountNumber) {
      setError("Please enter Account Number");
      return;
    }
    if (!formData.deposit || parseFloat(formData.deposit) <= 0) {
      setError("Please enter valid Deposit amount");
      return;
    }

    setProcessing(true);
    setError("");
    
    try {
      const token = localStorage.getItem("glbpay_admin_token");
      
      // ✅ Payload as per your API
      const payload = {
        accountno: formData.accountNumber,
        holdername: formData.holderName,
        phone: formData.phoneNumber,
        branch: formData.branchName,
        deposit_amount: parseFloat(formData.deposit),
        deposit_by: formData.depositBy.toUpperCase()
      };

      console.log("📤 Sending payload:", payload);

      const res = await fetch("https://glbpay.onrender.com/api/home/renuwal-saving", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      
      if (res.ok) {
        setSuccess(true);
        setTimeout(() => {
          setFormData({
            associateCode: "",
            associateName: "",
            accountNumber: "",
            holderName: "",
            phoneNumber: "",
            branchName: "",
            deposit: "",
            depositBy: "bank",
            renewalDate: new Date().toLocaleDateString('en-IN', { 
              day: '2-digit', month: '2-digit', year: 'numeric' 
            })
          });
          setAgentFound(false);
          setAccountFound(false);
          localStorage.removeItem("renewal_savings_form");
        }, 3000);
      } else {
        setError(data.msg || "Renewal failed. Please try again.");
      }
    } catch (error) {
      console.error("Renewal error:", error);
      setError("Something went wrong. Please try again.");
    } finally {
      setProcessing(false);
    }
  };

  const handleReset = () => {
    setFormData({
      associateCode: "",
      associateName: "",
      accountNumber: "",
      holderName: "",
      phoneNumber: "",
      branchName: "",
      deposit: "",
      depositBy: "bank",
      renewalDate: new Date().toLocaleDateString('en-IN', { 
        day: '2-digit', month: '2-digit', year: 'numeric' 
      })
    });
    setError("");
    setSuccess(false);
    setAgentFound(false);
    setAccountFound(false);
    localStorage.removeItem("renewal_savings_form");
  };

  const inputCls = "w-full bg-white/5 border border-blue-500/15 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-600 outline-none focus:border-blue-400 focus:bg-blue-500/5 transition-all";
  const labelCls = "block text-xs font-medium text-slate-400 mb-1.5";

  return (
    <div className="flex flex-col gap-5 animate-fade-up">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-600/20 to-emerald-500/10 border border-emerald-500/20 rounded-[18px] p-5 sm:p-6">
        <div className="flex items-center gap-3">
          <RefreshCw size={28} className="text-emerald-400" />
          <div>
            <h2 className="font-bold text-white text-xl">Renewal Savings</h2>
            <p className="text-sm text-slate-400 mt-0.5">Renew savings account</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="bg-gradient-card border border-blue-500/10 rounded-[18px] overflow-hidden">
          <div className="flex items-center gap-2.5 px-5 sm:px-6 py-4 bg-white/3 border-b border-blue-500/10">
            <FileText size={18} className="text-white" />
            <h3 className="font-semibold text-white text-base">Associate & Basic Details For Renewal</h3>
          </div>

          <div className="p-5 sm:p-6 space-y-6">
            {/* Error Message */}
            {error && (
              <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/25 text-red-400 text-sm">
                <AlertCircle size={16} className="flex-shrink-0" />
                {error}
              </div>
            )}

            {/* Success Message */}
            {success && (
              <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-sm">
                <CheckCircle size={16} className="flex-shrink-0" />
                Renewal processed successfully!
              </div>
            )}

            {/* Associate Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="relative">
                <label className={labelCls}>Associate Code <span className="text-red-400">*</span></label>
                <div className="relative">
                  <CreditCard size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                  <input
                    type="text"
                    name="associateCode"
                    placeholder="Enter 10-digit Associate Code"
                    value={formData.associateCode}
                    onChange={handleChange}
                    className={`${inputCls} pl-10 ${agentFound ? 'border-emerald-500/50' : ''}`}
                    maxLength={10}
                  />
                  {fetchingAgent && (
                    <div className="absolute right-3 top-1/2 -translate-y-1/2">
                      <Loader size={16} className="animate-spin text-blue-400" />
                    </div>
                  )}
                  {agentFound && !fetchingAgent && (
                    <CheckCircle size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-emerald-400" />
                  )}
                </div>
                <p className="text-[10px] text-slate-500 mt-1">Enter associate/agent code to auto-fill name</p>
              </div>

              <div>
                <label className={labelCls}>Associate Name</label>
                <div className="relative">
                  <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                  <input
                    type="text"
                    name="associateName"
                    placeholder={agentFound ? "Associate Name will appear here" : "Enter Associate Code first"}
                    value={formData.associateName}
                    className={`${inputCls} pl-10 ${agentFound ? 'text-emerald-400 font-medium' : 'text-slate-500'} cursor-default`}
                    disabled
                  />
                </div>
              </div>
            </div>

            {/* Account Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="relative">
                <label className={labelCls}>Account Number <span className="text-red-400">*</span></label>
                <div className="relative">
                  <CreditCard size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                  <input
                    type="text"
                    name="accountNumber"
                    placeholder="Enter Account Number"
                    value={formData.accountNumber}
                    onChange={handleChange}
                    className={`${inputCls} pl-10 ${accountFound ? 'border-emerald-500/50' : ''}`}
                    required
                  />
                  {fetchingAccount && (
                    <div className="absolute right-3 top-1/2 -translate-y-1/2">
                      <Loader size={16} className="animate-spin text-blue-400" />
                    </div>
                  )}
                  {accountFound && !fetchingAccount && (
                    <CheckCircle size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-emerald-400" />
                  )}
                </div>
                <p className="text-[10px] text-slate-500 mt-1">Enter account number to auto-fill details</p>
              </div>

              <div>
                <label className={labelCls}>Holder Name</label>
                <div className="relative">
                  <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                  <input
                    type="text"
                    name="holderName"
                    placeholder={accountFound ? "Holder name will appear here" : "Enter Account Number first"}
                    value={formData.holderName}
                    className={`${inputCls} pl-10 ${accountFound ? 'text-emerald-400 font-medium' : 'text-slate-500'} cursor-default`}
                    disabled
                  />
                </div>
              </div>
            </div>

            {/* Phone & Branch */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>Phone Number</label>
                <div className="relative">
                  <Phone size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                  <input
                    type="tel"
                    name="phoneNumber"
                    placeholder={accountFound ? "Phone will appear here" : "Enter Account Number first"}
                    value={formData.phoneNumber}
                    className={`${inputCls} pl-10 ${accountFound ? 'text-emerald-400 font-medium' : 'text-slate-500'} cursor-default`}
                    disabled
                  />
                </div>
              </div>

              <div>
                <label className={labelCls}>Branch Name</label>
                <div className="relative">
                  <Building2 size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                  <input
                    type="text"
                    name="branchName"
                    placeholder={accountFound ? "Branch will appear here" : "Enter Account Number first"}
                    value={formData.branchName}
                    className={`${inputCls} pl-10 ${accountFound ? 'text-emerald-400 font-medium' : 'text-slate-500'} cursor-default`}
                    disabled
                  />
                </div>
              </div>
            </div>

            {/* Account Details */}
            <div className="border-t border-blue-500/10 pt-6 mt-4">
              <div className="flex items-center gap-2.5 mb-4">
                <Wallet size={18} className="text-emerald-400" />
                <h4 className="font-semibold text-white text-base">Account Details</h4>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Deposit (₹) <span className="text-red-400">*</span></label>
                  <input
                    type="number"
                    name="deposit"
                    placeholder="Enter deposit amount"
                    value={formData.deposit}
                    onChange={handleChange}
                    className={inputCls}
                    required
                  />
                </div>

                <div>
                  <label className={labelCls}>Deposit By <span className="text-red-400">*</span></label>
                  <select
                    name="depositBy"
                    value={formData.depositBy}
                    onChange={handleChange}
                    className={inputCls}
                    required
                  >
                    <option value="bank" className="bg-[#08122a]">Bank</option>
                    <option value="online" className="bg-[#08122a]">Online</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center gap-2 mt-4 text-sm text-slate-400">
                <Calendar size={16} className="text-blue-400" />
                <span>Renewal Date: <strong className="text-white">{formData.renewalDate}</strong></span>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap gap-3 pt-4 border-t border-blue-500/10">
              <button
                type="button"
                onClick={handleReset}
                className="flex items-center gap-2 px-6 py-2.5 bg-white/10 text-white font-medium rounded-xl hover:bg-white/20 transition-all text-sm"
              >
                <RotateCcw size={16} /> Reset Form
              </button>
              <button
                type="submit"
                disabled={processing}
                className="flex items-center gap-2 px-6 py-2.5 bg-gradient-brand text-white font-bold rounded-xl shadow-blue hover:-translate-y-0.5 hover:shadow-xl transition-all text-sm disabled:opacity-50"
              >
                {processing ? (
                  <><Loader size={16} className="animate-spin" /> Processing...</>
                ) : (
                  <><RefreshCw size={16} /> Process Renewal</>
                )}
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}