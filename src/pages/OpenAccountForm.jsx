import { useState, useRef } from 'react';
import {
  ArrowLeft, ArrowRight, CheckCircle, User, Phone, Mail,
  MapPin, FileText, Shield, AlertCircle, Loader2, Eye,
  EyeOff, Upload, Check, ChevronDown, Home, Building2,
  Calendar, CreditCard, Users, BadgeCheck, X
} from 'lucide-react';

// ── India PIN Code API ───────────────────────────
async function fetchPincode(pin) {
  const res = await fetch(`https://api.postalpincode.in/pincode/${pin}`);
  const data = await res.json();
  if (data[0].Status === 'Success' && data[0].PostOffice?.length) {
    const po = data[0].PostOffice[0];
    return {
      district: po.District,
      state: po.State,
      city: po.Block,
      country: po.Country,
    };
  }
  throw new Error('Invalid PIN code');
}

// ── Steps config ─────────────────────────────────
const STEPS = [
  { id: 1, label: 'Personal Info',   icon: User        },
  { id: 2, label: 'Contact',         icon: Phone       },
  { id: 3, label: 'Address',         icon: MapPin      },
  { id: 4, label: 'Account Type',    icon: CreditCard  },
  { id: 5, label: 'KYC & Nominee',   icon: FileText    },
  { id: 6, label: 'Review',          icon: CheckCircle },
];

// ── Shared Components ─────────────────────────────
function Label({ children, required }) {
  return (
    <label className="block text-xs font-semibold text-slate-400 tracking-wide mb-1.5">
      {children} {required && <span className="text-red-400">*</span>}
    </label>
  );
}

function Input({ icon: Icon, rightIcon, error, success, hint, className = '', ...props }) {
  return (
    <div>
      <div className="relative">
        {Icon && <Icon size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none"/>}
        <input
          {...props}
          className={`bank-input ${Icon ? 'pl-10' : ''} ${rightIcon ? 'pr-10' : ''} ${error ? 'border-red-500/50 focus:border-red-400' : ''} ${success ? 'border-emerald-500/50' : ''} ${className}`}
        />
        {rightIcon && <span className="absolute right-3.5 top-1/2 -translate-y-1/2">{rightIcon}</span>}
      </div>
      {error && <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1"><AlertCircle size={11}/>{error}</p>}
      {success && !error && <p className="mt-1.5 text-xs text-emerald-400 flex items-center gap-1"><Check size={11}/>{success}</p>}
      {hint && !error && !success && <p className="mt-1.5 text-xs text-slate-600">{hint}</p>}
    </div>
  );
}

function Select({ icon: Icon, error, children, ...props }) {
  return (
    <div>
      <div className="relative">
        {Icon && <Icon size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none"/>}
        <select
          {...props}
          className={`bank-select ${Icon ? 'pl-10' : ''} ${error ? 'border-red-500/50' : ''} text-white`}
        >
          {children}
        </select>
      </div>
      {error && <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1"><AlertCircle size={11}/>{error}</p>}
    </div>
  );
}

function FieldGroup({ children, cols = 1 }) {
  return (
    <div className={`grid gap-5 ${cols === 2 ? 'md:grid-cols-2' : cols === 3 ? 'md:grid-cols-3' : ''}`}>
      {children}
    </div>
  );
}

function SectionHead({ icon: Icon, title, desc }) {
  return (
    <div className="flex items-start gap-3 mb-7 pb-5 border-b border-blue-500/10">
      <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
        <Icon size={19} className="text-blue-400"/>
      </div>
      <div>
        <h3 className="text-base font-bold text-white">{title}</h3>
        <p className="text-xs text-slate-500 mt-0.5">{desc}</p>
      </div>
    </div>
  );
}

// ── Logo ──────────────────────────────────────────
function Logo() {
  return (
    <div className="flex items-center gap-2.5">
      <div className="w-9 h-9 rounded-xl bg-gradient-brand flex items-center justify-center font-display font-black text-white text-lg shadow-blue animate-glow">G</div>
      <div>
        <p className="font-display font-extrabold text-white text-base leading-none">GLB <span className="gradient-text">Pay</span></p>
        <p className="text-[8px] font-bold tracking-[2px] text-slate-500 mt-0.5">DIGITAL BANKING</p>
      </div>
    </div>
  );
}

// ── Step Progress Bar ─────────────────────────────
function StepBar({ current }) {
  return (
    <div className="flex items-center justify-center gap-0 overflow-x-auto pb-2">
      {STEPS.map((s, i) => {
        const Icon = s.icon;
        const done = current > s.id;
        const active = current === s.id;
        return (
          <div key={s.id} className="flex items-center">
            <div className="flex flex-col items-center gap-1.5">
              <div className={`w-9 h-9 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                done   ? 'border-emerald-500 bg-emerald-500/20 text-emerald-400' :
                active ? 'border-blue-400 bg-blue-500/20 text-blue-300 shadow-[0_0_14px_rgba(41,121,255,0.4)]' :
                         'border-white/10 bg-white/5 text-slate-600'
              }`}>
                {done ? <Check size={15}/> : <Icon size={15}/>}
              </div>
              <span className={`text-[10px] font-semibold whitespace-nowrap hidden sm:block ${active ? 'text-blue-300' : done ? 'text-emerald-400' : 'text-slate-600'}`}>
                {s.label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div className={`h-[2px] w-10 md:w-16 mx-1 mb-5 transition-all duration-500 ${done ? 'bg-emerald-500' : 'bg-white/8'}`}/>
            )}
          </div>
        );
      })}
    </div>
  );
}

// ═══════════════════════════════════════════════
// MAIN FORM COMPONENT
// ═══════════════════════════════════════════════
const initForm = {
  // Step 1 – Personal
  title: '', firstName: '', middleName: '', lastName: '',
  dob: '', gender: '', maritalStatus: '',
  fatherName: '', motherName: '', spouseName: '',
  nationality: 'Indian',

  // Step 2 – Contact
  mobile: '', alternateMobile: '', email: '', alterEmail: '',

  // Step 3 – Address
  addressLine1: '', addressLine2: '', landmark: '',
  pincode: '', city: '', district: '', state: '', country: 'India',
  // Permanent address (if different)
  sameAddress: true,
  pAddressLine1: '', pAddressLine2: '', pPincode: '',
  pCity: '', pDistrict: '', pState: '',

  // Step 4 – Account
  membershipId: '', accountType: 'savings', branchPref: '', currency: 'INR',
  operatingMode: 'self', initialDeposit: '',

  // Step 5 – KYC & Nominee
  panNumber: '', aadhaarNumber: '',
  occupation: '', annualIncome: '',
  nomineeFirstName: '', nomineeLastName: '', nomineeRelation: '',
  nomineeDob: '', nomineeMobile: '',

  // Consents
  termsAccepted: false, marketingConsent: false,
};

export default function OpenAccountForm({ onBack, onSuccess }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState(initForm);
  const [errors, setErrors] = useState({});
  const [pinLoading, setPinLoading] = useState(false);
  const [pinError, setPinError] = useState('');
  const [pinSuccess, setPinSuccess] = useState('');
  const [pPinLoading, setPPinLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const topRef = useRef(null);

  const set = (field, value) => setForm(f => ({ ...f, [field]: value }));
  const err = (field) => errors[field];

  // ── PIN Code fetch ────────────────────────────
  const handlePincode = async (val, isPermanent = false) => {
    const field = isPermanent ? 'pPincode' : 'pincode';
    set(field, val);
    if (isPermanent) { setPPinLoading(false); }
    else { setPinSuccess(''); setPinError(''); }

    if (val.length === 6) {
      if (isPermanent) setPPinLoading(true); else setPinLoading(true);
      try {
        const data = await fetchPincode(val);
        if (isPermanent) {
          setForm(f => ({ ...f, pCity: data.city, pDistrict: data.district, pState: data.state }));
          setPPinLoading(false);
        } else {
          setForm(f => ({ ...f, city: data.city, district: data.district, state: data.state, country: data.country || 'India' }));
          setPinLoading(false);
          setPinSuccess(`${data.city}, ${data.district}, ${data.state}`);
          setPinError('');
        }
      } catch {
        if (isPermanent) {
          setPPinLoading(false);
          setForm(f => ({ ...f, pCity: '', pDistrict: '', pState: '' }));
        } else {
          setPinLoading(false);
          setPinError('Invalid PIN code — please check and retry');
          setPinSuccess('');
          setForm(f => ({ ...f, city: '', district: '', state: '' }));
        }
      }
    } else {
      if (!isPermanent) { setPinSuccess(''); setPinError(''); }
    }
  };

  // ── Validation ────────────────────────────────
  const validate = () => {
    const e = {};
    if (step === 1) {
      if (!form.title)        e.title = 'Required';
      if (!form.firstName.trim()) e.firstName = 'First name is required';
      if (!form.lastName.trim())  e.lastName = 'Last name is required';
      if (!form.dob)          e.dob = 'Date of birth is required';
      else {
        const age = (new Date() - new Date(form.dob)) / (1000*60*60*24*365.25);
        if (age < 18) e.dob = 'You must be at least 18 years old';
      }
      if (!form.gender)       e.gender = 'Required';
      if (!form.fatherName.trim()) e.fatherName = "Father's name is required";
      if (!form.motherName.trim()) e.motherName = "Mother's name is required";
    }
    if (step === 2) {
      if (!form.mobile || !/^[6-9]\d{9}$/.test(form.mobile)) e.mobile = 'Enter valid 10-digit mobile number';
      if (!form.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter valid email address';
    }
    if (step === 3) {
      if (!form.addressLine1.trim()) e.addressLine1 = 'Address is required';
      if (!form.pincode || form.pincode.length !== 6) e.pincode = 'Valid 6-digit PIN code required';
      if (!form.city)   e.city = 'City required — enter PIN code to auto-fill';
      if (!form.state)  e.state = 'State required';
    }
    if (step === 4) {
      if (!form.membershipId) e.membershipId = 'Enter consumer membership ID';
      if (!form.accountType)  e.accountType = 'Select account type';
      if (!form.initialDeposit || isNaN(form.initialDeposit)) e.initialDeposit = 'Enter initial deposit amount';
    }
    if (step === 5) {
      if (!form.panNumber || !/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(form.panNumber.toUpperCase())) e.panNumber = 'Enter valid PAN (e.g. ABCDE1234F)';
      if (!form.aadhaarNumber || !/^\d{12}$/.test(form.aadhaarNumber.replace(/\s/g,''))) e.aadhaarNumber = 'Enter valid 12-digit Aadhaar number';
      if (!form.occupation)   e.occupation = 'Select occupation';
      if (!form.annualIncome) e.annualIncome = 'Select annual income';
      if (!form.nomineeFirstName.trim()) e.nomineeFirstName = 'Nominee name required';
      if (!form.nomineeRelation)         e.nomineeRelation = 'Select relation';
      if (!form.termsAccepted)           e.termsAccepted = 'You must accept the terms';
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => {
    if (!validate()) { topRef.current?.scrollIntoView({ behavior: 'smooth' }); return; }
    setStep(s => Math.min(s + 1, 6));
    topRef.current?.scrollIntoView({ behavior: 'smooth' });
  };
  const prev = () => { setStep(s => Math.max(s - 1, 1)); topRef.current?.scrollIntoView({ behavior:'smooth' }); };

  const handleSubmit = async () => {
    try {
      setSubmitting(true);
      const token = localStorage.getItem("glbpay_admin_token") || localStorage.getItem("glbpay_agent_token");

      // ✅ Agent code localStorage se lo
      const agentData = JSON.parse(localStorage.getItem("glbpay_agent_data") || "{}");
      const savedAgentPhone = localStorage.getItem("glbpay_agent_phone");
      const agentCode = agentData.agentcode || savedAgentPhone || "5217891313";

      // ✅ Payload prepare karo
      const payload = {
        branch: form.branchPref || "Main Branch",
        membership_id: parseInt(form.membershipId), // ✅ Form se membership_id
        account_holder: `${form.firstName} ${form.lastName}`.trim(),
        father_husband: form.fatherName || "",
        dob: form.dob || "",
        gender: form.gender || "",
        merital: form.maritalStatus || "",
        occupation: form.occupation || "",
        phone: form.mobile || "",
        email: form.email || "",
        city: form.city || "",
        state: form.state || "",
        pincode: form.pincode || "",
        address: form.addressLine1 || "",
        aadhar: form.aadhaarNumber?.replace(/\s/g, '') || "",
        pan: form.panNumber || "",
        voter: "",
        initital_d: form.initialDeposit || "0",
        minimum_d: "1000",
        interest: "7.2",
        opening_date: new Date().toISOString().split('T')[0],
        nominee_name: `${form.nomineeFirstName} ${form.nomineeLastName}`.trim(),
        relation: form.nomineeRelation || "",
        n_dob: form.nomineeDob || "",
        n_contact: form.nomineeMobile || "",
        a_name: "Admin",
        a_code: 1234,
        agent_code: String(agentCode)   // ✅ YEH IMPORTANT HAI!
      };

      console.log("📤 Sending payload:", payload);

      const res = await fetch("https://glbpay-master.onrender.com/api/home/open-saving-account", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      console.log("📥 Response:", data);

      if (res.ok) {
        setSubmitted(true);
      } else {
        alert(data.msg || data.message || "Failed to open account");
      }

    } catch (error) {
      console.error("Error:", error);
      alert("Something went wrong while connecting to the server");
    } finally {
      setSubmitting(false);
    }
  };

  // ── SUCCESS SCREEN ────────────────────────────
  if (submitted) {
    return (
      <div className="min-h-screen bg-[#04080f] flex items-center justify-center px-6">
        <div className="max-w-md w-full bg-gradient-card border border-emerald-500/25 rounded-3xl p-10 text-center shadow-[0_24px_80px_rgba(0,0,0,0.7)]">
          <div className="w-20 h-20 rounded-full bg-emerald-500/15 border-2 border-emerald-500 flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={40} className="text-emerald-400"/>
          </div>
          <h2 className="font-display text-3xl font-black text-white mb-3">Application Submitted!</h2>
          <p className="text-slate-400 text-sm leading-relaxed mb-2">
            Your account opening application has been successfully submitted.
          </p>
          <div className="my-6 px-5 py-4 bg-blue-500/8 border border-blue-500/20 rounded-2xl text-left">
            <p className="text-xs text-slate-500 mb-1">Application Reference Number</p>
            <p className="font-mono font-bold text-blue-300 text-lg">GLB-APP-{Date.now().toString().slice(-8)}</p>
          </div>
          <p className="text-xs text-slate-500 mb-7">
            Our team will verify your KYC documents and activate your account within <strong className="text-white">24–48 hours</strong>. You will receive an SMS & email confirmation at <strong className="text-blue-300">{form.mobile}</strong>.
          </p>
          <button onClick={onSuccess} className="w-full py-3.5 bg-gradient-brand text-white font-bold rounded-xl shadow-blue hover:-translate-y-0.5 hover:shadow-xl transition-all">
            Proceed to Login
          </button>
          <button onClick={onBack} className="w-full mt-3 py-3 text-sm text-slate-500 hover:text-white transition-colors">
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#04080f] text-white" ref={topRef}>
      {/* blobs */}
      <div className="fixed -top-20 -left-16 w-[500px] h-[500px] rounded-full bg-blue-700/8 blur-[130px] pointer-events-none"/>
      <div className="fixed bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-emerald-500/5 blur-[120px] pointer-events-none"/>

      {/* ── Navbar ── */}
      <nav className="sticky top-0 z-50 flex items-center justify-between px-8 py-4 border-b border-blue-500/10 bg-[#04080f]/90 backdrop-blur-xl">
        <button onClick={onBack} className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors font-medium">
          <ArrowLeft size={16}/> Back
        </button>
        <Logo/>
        <div className="text-right hidden sm:block">
          <p className="text-xs font-semibold text-white">Open Account</p>
          <p className="text-[10px] text-slate-500">Step {step} of {STEPS.length}</p>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 py-8 relative z-10">

        {/* Page Heading */}
        <div className="text-center mb-8">
          <span className="inline-block px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-[11px] font-extrabold tracking-[2px] mb-3">ACCOUNT OPENING FORM</span>
          <h1 className="font-display text-3xl font-black text-white">Open Your GLB Pay Account</h1>
          <p className="text-slate-500 text-sm mt-1.5">Fill in your details carefully. All fields marked * are mandatory.</p>
        </div>

        {/* Step Bar */}
        <div className="mb-8"><StepBar current={step}/></div>

        {/* Form Card */}
        <div className="bg-gradient-card border border-blue-500/10 rounded-3xl p-7 md:p-10 shadow-card">

          {/* ─── STEP 1: Personal Info ─────────────────── */}
          {step === 1 && (
            <div className="flex flex-col gap-6 animate-fade-up">
              <SectionHead icon={User} title="Personal Information" desc="Enter your full legal name as on Aadhaar / PAN card"/>
              <FieldGroup>
                <div>
                  <Label required>Title</Label>
                  <Select icon={User} value={form.title} onChange={e=>set('title',e.target.value)} error={err('title')}>
                    <option value="">Select Title</option>
                    {['Mr.','Mrs.','Ms.','Dr.','CA','Adv.'].map(t=><option key={t} value={t}>{t}</option>)}
                  </Select>
                </div>
              </FieldGroup>

              <FieldGroup cols={3}>
                <div>
                  <Label required>First Name</Label>
                  <Input icon={User} placeholder="First name" value={form.firstName} onChange={e=>set('firstName',e.target.value)} error={err('firstName')}/>
                </div>
                <div>
                  <Label>Middle Name</Label>
                  <Input placeholder="Middle name (optional)" value={form.middleName} onChange={e=>set('middleName',e.target.value)}/>
                </div>
                <div>
                  <Label required>Last Name</Label>
                  <Input placeholder="Last name" value={form.lastName} onChange={e=>set('lastName',e.target.value)} error={err('lastName')}/>
                </div>
              </FieldGroup>

              <FieldGroup cols={2}>
                <div>
                  <Label required>Date of Birth</Label>
                  <Input icon={Calendar} type="date" max={new Date(new Date().setFullYear(new Date().getFullYear()-18)).toISOString().split('T')[0]} value={form.dob} onChange={e=>set('dob',e.target.value)} error={err('dob')} hint="Must be 18+ years"/>
                </div>
                <div>
                  <Label required>Gender</Label>
                  <Select value={form.gender} onChange={e=>set('gender',e.target.value)} error={err('gender')}>
                    <option value="">Select Gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other / Prefer not to say</option>
                  </Select>
                </div>
              </FieldGroup>

              <FieldGroup cols={2}>
                <div>
                  <Label>Marital Status</Label>
                  <Select value={form.maritalStatus} onChange={e=>set('maritalStatus',e.target.value)}>
                    <option value="">Select Status</option>
                    <option value="single">Single</option>
                    <option value="married">Married</option>
                    <option value="divorced">Divorced</option>
                    <option value="widowed">Widowed</option>
                  </Select>
                </div>
                <div>
                  <Label>Nationality</Label>
                  <Input value={form.nationality} onChange={e=>set('nationality',e.target.value)} hint="Default: Indian"/>
                </div>
              </FieldGroup>

              <FieldGroup cols={2}>
                <div>
                  <Label required>Father's Full Name</Label>
                  <Input icon={User} placeholder="Father's name" value={form.fatherName} onChange={e=>set('fatherName',e.target.value)} error={err('fatherName')}/>
                </div>
                <div>
                  <Label required>Mother's Full Name</Label>
                  <Input icon={User} placeholder="Mother's name" value={form.motherName} onChange={e=>set('motherName',e.target.value)} error={err('motherName')}/>
                </div>
              </FieldGroup>

              {form.maritalStatus === 'married' && (
                <div>
                  <Label>Spouse's Full Name</Label>
                  <Input icon={User} placeholder="Spouse's name" value={form.spouseName} onChange={e=>set('spouseName',e.target.value)}/>
                </div>
              )}
            </div>
          )}

          {/* ─── STEP 2: Contact ───────────────────────── */}
          {step === 2 && (
            <div className="flex flex-col gap-6 animate-fade-up">
              <SectionHead icon={Phone} title="Contact Details" desc="These will be used for OTP, alerts, and correspondence"/>
              <FieldGroup cols={2}>
                <div>
                  <Label required>Mobile Number</Label>
                  <Input icon={Phone} type="tel" maxLength={10} placeholder="10-digit mobile number" value={form.mobile} onChange={e=>set('mobile',e.target.value.replace(/\D/,''))} error={err('mobile')} hint="Must be linked to Aadhaar"/>
                </div>
                <div>
                  <Label>Alternate Mobile</Label>
                  <Input icon={Phone} type="tel" maxLength={10} placeholder="Alternate number (optional)" value={form.alternateMobile} onChange={e=>set('alternateMobile',e.target.value.replace(/\D/,''))}/>
                </div>
              </FieldGroup>
              <FieldGroup cols={2}>
                <div>
                  <Label required>Email Address</Label>
                  <Input icon={Mail} type="email" placeholder="your@email.com" value={form.email} onChange={e=>set('email',e.target.value)} error={err('email')}/>
                </div>
                <div>
                  <Label>Alternate Email</Label>
                  <Input icon={Mail} type="email" placeholder="alternate@email.com (optional)" value={form.alterEmail} onChange={e=>set('alterEmail',e.target.value)}/>
                </div>
              </FieldGroup>

              {/* Info Box */}
              <div className="flex items-start gap-3 px-5 py-4 bg-blue-500/6 border border-blue-500/15 rounded-2xl">
                <Shield size={16} className="text-blue-400 flex-shrink-0 mt-0.5"/>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Your contact details are secured and will only be used for banking alerts, OTP verification, and important notifications. We do not share your information with third parties.
                </p>
              </div>
            </div>
          )}

          {/* ─── STEP 3: Address ───────────────────────── */}
          {step === 3 && (
            <div className="flex flex-col gap-6 animate-fade-up">
              <SectionHead icon={Home} title="Current / Residential Address" desc="Enter your current address (where you receive mail)"/>

              <div>
                <Label required>Address Line 1</Label>
                <Input icon={Home} placeholder="House No., Building Name, Floor" value={form.addressLine1} onChange={e=>set('addressLine1',e.target.value)} error={err('addressLine1')}/>
              </div>
              <div>
                <Label>Address Line 2</Label>
                <Input placeholder="Street, Lane, Colony (optional)" value={form.addressLine2} onChange={e=>set('addressLine2',e.target.value)}/>
              </div>
              <div>
                <Label>Landmark</Label>
                <Input icon={MapPin} placeholder="Near landmark (optional)" value={form.landmark} onChange={e=>set('landmark',e.target.value)}/>
              </div>

              <FieldGroup cols={2}>
                {/* ── Pincode with API ── */}
                <div>
                  <Label required>PIN Code</Label>
                  <div className="relative">
                    <MapPin size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none"/>
                    <input
                      type="text" maxLength={6} inputMode="numeric"
                      placeholder="6-digit PIN code"
                      value={form.pincode}
                      onChange={e => handlePincode(e.target.value.replace(/\D/,''))}
                      className={`bank-input pl-10 pr-10 ${err('pincode') ? 'border-red-500/50' : pinSuccess ? 'border-emerald-500/50' : ''}`}
                    />
                    <span className="absolute right-3.5 top-1/2 -translate-y-1/2">
                      {pinLoading
                        ? <Loader2 size={15} className="text-blue-400 animate-spin"/>
                        : pinSuccess
                          ? <Check size={15} className="text-emerald-400"/>
                          : null}
                    </span>
                  </div>
                  {pinError   && <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1"><AlertCircle size={11}/>{pinError}</p>}
                  {pinSuccess && <p className="mt-1.5 text-xs text-emerald-400 flex items-center gap-1"><Check size={11}/>Auto-filled: {pinSuccess}</p>}
                  {err('pincode') && !pinError && <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1"><AlertCircle size={11}/>{err('pincode')}</p>}
                  {!pinSuccess && !pinError && <p className="mt-1.5 text-xs text-slate-600">City & State will auto-fill</p>}
                </div>

                <div>
                  <Label required>City / Post Office</Label>
                  <Input
                    icon={Building2} placeholder="Auto-filled from PIN code"
                    value={form.city} onChange={e=>set('city',e.target.value)}
                    error={err('city')}
                    className={pinLoading ? 'opacity-60' : ''}
                  />
                </div>
              </FieldGroup>

              <FieldGroup cols={3}>
                <div>
                  <Label>District</Label>
                  <Input placeholder="District" value={form.district} onChange={e=>set('district',e.target.value)} className={pinLoading?'opacity-60':''}/>
                </div>
                <div>
                  <Label required>State</Label>
                  <Input placeholder="Auto-filled from PIN code" value={form.state} onChange={e=>set('state',e.target.value)} error={err('state')} className={pinLoading?'opacity-60':''}/>
                </div>
                <div>
                  <Label>Country</Label>
                  <Input value={form.country} onChange={e=>set('country',e.target.value)}/>
                </div>
              </FieldGroup>

              {/* Same address toggle */}
              <div className="flex items-center gap-3 mt-2 cursor-pointer" onClick={()=>set('sameAddress',!form.sameAddress)}>
                <div className={`w-[18px] h-[18px] rounded border-2 flex items-center justify-center flex-shrink-0 transition-all ${form.sameAddress ? 'bg-blue-500 border-blue-500' : 'border-white/20 bg-transparent'}`}>
                  {form.sameAddress && <Check size={11} className="text-white"/>}
                </div>
                <span className="text-sm text-slate-300 font-medium">Permanent address is same as current address</span>
              </div>

              {/* Permanent address */}
              {!form.sameAddress && (
                <div className="flex flex-col gap-5 mt-2 p-5 bg-white/3 rounded-2xl border border-blue-500/10">
                  <p className="text-sm font-semibold text-slate-300">Permanent Address</p>
                  <div>
                    <Label>Address Line 1</Label>
                    <Input placeholder="Permanent address" value={form.pAddressLine1} onChange={e=>set('pAddressLine1',e.target.value)}/>
                  </div>
                  <div>
                    <Label>Address Line 2</Label>
                    <Input placeholder="Street, Colony (optional)" value={form.pAddressLine2} onChange={e=>set('pAddressLine2',e.target.value)}/>
                  </div>
                  <FieldGroup cols={2}>
                    <div>
                      <Label>PIN Code</Label>
                      <div className="relative">
                        <MapPin size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none"/>
                        <input
                          type="text" maxLength={6} inputMode="numeric"
                          placeholder="Permanent PIN code"
                          value={form.pPincode}
                          onChange={e => handlePincode(e.target.value.replace(/\D/,''), true)}
                          className="bank-input pl-10 pr-10"
                        />
                        {pPinLoading && <Loader2 size={15} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-blue-400 animate-spin"/>}
                      </div>
                    </div>
                    <div>
                      <Label>City</Label>
                      <Input placeholder="Auto-filled" value={form.pCity} onChange={e=>set('pCity',e.target.value)}/>
                    </div>
                  </FieldGroup>
                  <FieldGroup cols={2}>
                    <div><Label>District</Label><Input placeholder="District" value={form.pDistrict} onChange={e=>set('pDistrict',e.target.value)}/></div>
                    <div><Label>State</Label><Input placeholder="Auto-filled" value={form.pState} onChange={e=>set('pState',e.target.value)}/></div>
                  </FieldGroup>
                </div>
              )}
            </div>
          )}

          {/* ─── STEP 4: Account Type ──────────────────── */}
          {step === 4 && (
            <div className="flex flex-col gap-6 animate-fade-up">
              <SectionHead icon={CreditCard} title="Account Details" desc="Choose the type of account and your preferences"/>

              {/* ✅ NAYA FIELD — Consumer Membership ID */}
              <div>
                <Label required>Consumer Membership ID</Label>
                <Input
                  icon={User}
                  type="number"
                  placeholder="Enter consumer 10-digit membership ID"
                  value={form.membershipId || ""}
                  onChange={(e) => set("membershipId", e.target.value)}
                  error={err("membershipId")}
                  hint="Consumer ka membership number (e.g. 6352904730)"
                />
              </div>

              <div>
                <Label required>Account Type</Label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-1">
                  {[
                    { val:'savings',  label:'Savings Account',   rate:'7.2% p.a.',  badge:'Zero Balance',  desc:'Perfect for individuals' },
                    { val:'premium',  label:'Premium Savings',   rate:'8.5% p.a.',  badge:'Best Returns',  desc:'Higher interest & benefits' },
                    { val:'current',  label:'Current Account',   rate:'3.5% p.a.',  badge:'For Business',  desc:'For businesses & firms' },
                  ].map(a => (
                    <div key={a.val} onClick={()=>set('accountType',a.val)}
                      className={`cursor-pointer rounded-2xl p-5 border-2 transition-all ${form.accountType===a.val ? 'border-blue-400 bg-blue-500/10 shadow-[0_0_20px_rgba(41,121,255,0.2)]' : 'border-white/10 hover:border-blue-500/30 hover:bg-white/3'}`}>
                      <div className="flex justify-between items-start mb-3">
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${form.accountType===a.val ? 'border-blue-400 bg-blue-500' : 'border-white/20'}`}>
                          {form.accountType===a.val && <div className="w-2 h-2 rounded-full bg-white"/>}
                        </div>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-500/15 text-blue-300 border border-blue-500/25">{a.badge}</span>
                      </div>
                      <p className="font-bold text-white text-sm mb-0.5">{a.label}</p>
                      <p className="font-display font-black text-xl text-blue-400 mb-1">{a.rate}</p>
                      <p className="text-xs text-slate-500">{a.desc}</p>
                    </div>
                  ))}
                </div>
                {err('accountType') && <p className="mt-2 text-xs text-red-400 flex items-center gap-1"><AlertCircle size={11}/>{err('accountType')}</p>}
              </div>

              <FieldGroup cols={2}>
                <div>
                  <Label required>Initial Deposit Amount (₹)</Label>
                  <Input icon={CreditCard} type="number" min="0" placeholder="e.g. 10000" value={form.initialDeposit} onChange={e=>set('initialDeposit',e.target.value)} error={err('initialDeposit')} hint={form.accountType==='savings'?'Minimum ₹0 (Zero balance)':form.accountType==='premium'?'Minimum ₹25,000':'Minimum ₹10,000'}/>
                </div>
                <div>
                  <Label>Account Currency</Label>
                  <Select value={form.currency} onChange={e=>set('currency',e.target.value)}>
                    <option value="INR">INR — Indian Rupee</option>
                    <option value="USD">USD — US Dollar</option>
                    <option value="GBP">GBP — British Pound</option>
                    <option value="EUR">EUR — Euro</option>
                  </Select>
                </div>
              </FieldGroup>

              <FieldGroup cols={2}>
                <div>
                  <Label>Preferred Branch (Optional)</Label>
                  <Input icon={Building2} placeholder="Enter branch city or IFSC" value={form.branchPref} onChange={e=>set('branchPref',e.target.value)}/>
                </div>
                <div>
                  <Label>Account Operating Mode</Label>
                  <Select value={form.operatingMode} onChange={e=>set('operatingMode',e.target.value)}>
                    <option value="self">Self</option>
                    <option value="jointly">Jointly</option>
                    <option value="either">Either or Survivor</option>
                    <option value="guardian">Guardian</option>
                  </Select>
                </div>
              </FieldGroup>
            </div>
          )}

          {/* ─── STEP 5: KYC & Nominee ─────────────────── */}
          {step === 5 && (
            <div className="flex flex-col gap-6 animate-fade-up">
              <SectionHead icon={FileText} title="KYC & Nominee Details" desc="Required for RBI compliance. All data is encrypted."/>

              <div className="grid gap-5">
                <p className="text-xs font-extrabold text-slate-500 tracking-[1.5px] uppercase">KYC Documents</p>
                <FieldGroup cols={2}>
                  <div>
                    <Label required>PAN Card Number</Label>
                    <Input icon={FileText} placeholder="ABCDE1234F" maxLength={10}
                      value={form.panNumber}
                      onChange={e=>set('panNumber',e.target.value.toUpperCase())}
                      error={err('panNumber')} hint="10-character PAN (e.g. ABCDE1234F)"/>
                  </div>
                  <div>
                    <Label required>Aadhaar Number</Label>
                    <Input icon={BadgeCheck} placeholder="1234 5678 9012" maxLength={14}
                      value={form.aadhaarNumber}
                      onChange={e=>{
                        const clean = e.target.value.replace(/\D/g,'').slice(0,12);
                        set('aadhaarNumber', clean.replace(/(.{4})/g,'$1 ').trim());
                      }}
                      error={err('aadhaarNumber')} hint="12-digit Aadhaar UID"/>
                  </div>
                </FieldGroup>

                <FieldGroup cols={2}>
                  <div>
                    <Label required>Occupation</Label>
                    <Select value={form.occupation} onChange={e=>set('occupation',e.target.value)} error={err('occupation')}>
                      <option value="">Select Occupation</option>
                      {['Salaried Employee','Self Employed / Business','Professional (CA/Doctor/Lawyer)','Student','Housewife','Retired','Agriculture','Others'].map(o=><option key={o} value={o}>{o}</option>)}
                    </Select>
                  </div>
                  <div>
                    <Label required>Annual Income (₹)</Label>
                    <Select value={form.annualIncome} onChange={e=>set('annualIncome',e.target.value)} error={err('annualIncome')}>
                      <option value="">Select Range</option>
                      <option value="below1">Below ₹1 Lakh</option>
                      <option value="1-3">₹1 Lakh – ₹3 Lakh</option>
                      <option value="3-5">₹3 Lakh – ₹5 Lakh</option>
                      <option value="5-10">₹5 Lakh – ₹10 Lakh</option>
                      <option value="10-25">₹10 Lakh – ₹25 Lakh</option>
                      <option value="above25">Above ₹25 Lakh</option>
                    </Select>
                  </div>
                </FieldGroup>
              </div>

              <div className="h-px bg-blue-500/10"/>

              {/* Nominee */}
              <div className="grid gap-5">
                <p className="text-xs font-extrabold text-slate-500 tracking-[1.5px] uppercase">Nominee Details</p>
                <FieldGroup cols={2}>
                  <div>
                    <Label required>Nominee First Name</Label>
                    <Input icon={Users} placeholder="Nominee's first name" value={form.nomineeFirstName} onChange={e=>set('nomineeFirstName',e.target.value)} error={err('nomineeFirstName')}/>
                  </div>
                  <div>
                    <Label>Nominee Last Name</Label>
                    <Input placeholder="Nominee's last name" value={form.nomineeLastName} onChange={e=>set('nomineeLastName',e.target.value)}/>
                  </div>
                </FieldGroup>
                <FieldGroup cols={3}>
                  <div>
                    <Label required>Relation</Label>
                    <Select value={form.nomineeRelation} onChange={e=>set('nomineeRelation',e.target.value)} error={err('nomineeRelation')}>
                      <option value="">Select Relation</option>
                      {['Spouse','Father','Mother','Son','Daughter','Brother','Sister','Grandparent','Other'].map(r=><option key={r} value={r}>{r}</option>)}
                    </Select>
                  </div>
                  <div>
                    <Label>Nominee Date of Birth</Label>
                    <Input icon={Calendar} type="date" value={form.nomineeDob} onChange={e=>set('nomineeDob',e.target.value)}/>
                  </div>
                  <div>
                    <Label>Nominee Mobile</Label>
                    <Input icon={Phone} type="tel" maxLength={10} placeholder="Nominee's number" value={form.nomineeMobile} onChange={e=>set('nomineeMobile',e.target.value.replace(/\D/,''))}/>
                  </div>
                </FieldGroup>
              </div>

              <div className="h-px bg-blue-500/10"/>

              {/* Consents */}
              <div className="flex flex-col gap-4">
                <div className="flex items-start gap-3 cursor-pointer" onClick={()=>set('termsAccepted',!form.termsAccepted)}>
                  <div className={`checkbox-box ${form.termsAccepted?'checked':''} mt-0.5`}>
                    {form.termsAccepted && <Check size={11} className="text-white"/>}
                  </div>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    I have read and agree to the <span className="text-blue-400 underline cursor-pointer">Terms & Conditions</span>, <span className="text-blue-400 underline cursor-pointer">Privacy Policy</span>, and <span className="text-blue-400 underline cursor-pointer">Account Opening Agreement</span> of GLB Pay Digital Banking. <span className="text-red-400">*</span>
                  </p>
                </div>
                {err('termsAccepted') && <p className="text-xs text-red-400 flex items-center gap-1 ml-7"><AlertCircle size={11}/>{err('termsAccepted')}</p>}

                <div className="flex items-start gap-3 cursor-pointer" onClick={()=>set('marketingConsent',!form.marketingConsent)}>
                  <div className={`checkbox-box ${form.marketingConsent?'checked':''} mt-0.5`}>
                    {form.marketingConsent && <Check size={11} className="text-white"/>}
                  </div>
                  <p className="text-sm text-slate-400 leading-relaxed">I agree to receive offers, promotions, and banking updates from GLB Pay via SMS, WhatsApp, and email. (Optional)</p>
                </div>
              </div>
            </div>
          )}

          {/* ─── STEP 6: Review ────────────────────────── */}
          {step === 6 && (
            <div className="flex flex-col gap-6 animate-fade-up">
              <SectionHead icon={CheckCircle} title="Review Your Application" desc="Please verify all details before submitting"/>

              {[
                {
                  title: 'Personal Information', icon: User,
                  rows: [
                    ['Full Name', `${form.title} ${form.firstName} ${form.middleName} ${form.lastName}`.replace(/\s+/g,' ').trim()],
                    ['Date of Birth', form.dob || '—'], ['Gender', form.gender || '—'],
                    ['Father', form.fatherName || '—'], ['Mother', form.motherName || '—'],
                    ['Nationality', form.nationality],
                  ]
                },
                {
                  title: 'Contact Details', icon: Phone,
                  rows: [
                    ['Mobile', form.mobile || '—'], ['Email', form.email || '—'],
                    ['Alternate Mobile', form.alternateMobile || '—'],
                  ]
                },
                {
                  title: 'Address', icon: MapPin,
                  rows: [
                    ['Address', [form.addressLine1, form.addressLine2, form.landmark].filter(Boolean).join(', ')],
                    ['PIN Code', form.pincode || '—'], ['City', form.city || '—'],
                    ['District', form.district || '—'], ['State', form.state || '—'],
                  ]
                },
                {
                  title: 'Account Details', icon: CreditCard,
                  rows: [
                    ['Account Type', form.accountType || '—'],
                    ['Initial Deposit', form.initialDeposit ? `₹${parseInt(form.initialDeposit).toLocaleString('en-IN')}` : '—'],
                    ['Currency', form.currency], ['Operating Mode', form.operatingMode],
                  ]
                },
                {
                  title: 'KYC & Nominee', icon: FileText,
                  rows: [
                    ['PAN Number', form.panNumber || '—'],
                    ['Aadhaar', form.aadhaarNumber ? '•••• •••• ' + form.aadhaarNumber.replace(/\s/g,'').slice(-4) : '—'],
                    ['Occupation', form.occupation || '—'],
                    ['Annual Income', form.annualIncome || '—'],
                    ['Nominee', `${form.nomineeFirstName} ${form.nomineeLastName}`.trim() || '—'],
                    ['Nominee Relation', form.nomineeRelation || '—'],
                  ]
                },
              ].map(({ title, icon: Icon, rows }) => (
                <div key={title} className="border border-blue-500/10 rounded-2xl overflow-hidden">
                  <div className="flex items-center gap-2.5 px-5 py-3.5 bg-blue-500/6 border-b border-blue-500/10">
                    <Icon size={15} className="text-blue-400"/>
                    <p className="text-sm font-semibold text-white">{title}</p>
                  </div>
                  <div className="px-5 py-4 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
                    {rows.map(([label, val]) => (
                      <div key={label}>
                        <p className="text-[10px] font-semibold text-slate-600 uppercase tracking-wide">{label}</p>
                        <p className="text-sm font-medium text-white mt-0.5">{val || '—'}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}

              <div className="flex items-start gap-3 px-5 py-4 bg-amber-500/6 border border-amber-500/20 rounded-2xl">
                <AlertCircle size={15} className="text-amber-400 flex-shrink-0 mt-0.5"/>
                <p className="text-xs text-slate-400">By submitting this application, you confirm that all the information provided is true and accurate. GLB Pay reserves the right to reject the application if any information is found to be incorrect or incomplete.</p>
              </div>
            </div>
          )}

          {/* ── Navigation Buttons ── */}
          <div className="flex justify-between items-center mt-10 pt-6 border-t border-blue-500/10">
            <button onClick={step===1?onBack:prev}
              className="flex items-center gap-2 px-6 py-3 text-sm font-semibold text-slate-400 hover:text-white border border-white/10 hover:border-blue-500/30 rounded-xl transition-all">
              <ArrowLeft size={16}/> {step===1 ? 'Back to Home' : 'Previous'}
            </button>

            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-600 hidden sm:block">Step {step}/{STEPS.length}</span>
              {step < 6 ? (
                <button onClick={next}
                  className="flex items-center gap-2 px-7 py-3 bg-gradient-brand text-white font-bold rounded-xl shadow-blue hover:-translate-y-0.5 hover:shadow-xl transition-all text-sm">
                  Next Step <ArrowRight size={16}/>
                </button>
              ) : (
                <button onClick={handleSubmit} disabled={submitting}
                  className="flex items-center gap-2 px-7 py-3 bg-gradient-to-r from-emerald-600 to-green-500 text-white font-bold rounded-xl shadow-[0_6px_20px_rgba(0,229,160,0.3)] hover:-translate-y-0.5 hover:shadow-xl transition-all text-sm disabled:opacity-60 disabled:cursor-not-allowed">
                  {submitting ? <><Loader2 size={16} className="animate-spin"/> Submitting...</> : <><CheckCircle size={16}/> Submit Application</>}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Security notice */}
        <div className="flex items-center justify-center gap-2 mt-5 text-xs text-slate-600">
          <Shield size={12}/> Secured by 256-bit SSL • Your data is encrypted and protected
        </div>
      </div>
    </div>
  );
}
