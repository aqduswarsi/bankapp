import { useState, useEffect } from "react";
import {
  User, Phone, Mail, MapPin, Building2, CreditCard, Calendar,
  Users, UserCheck, Briefcase, Wallet, Percent, FileText,
  Eye, EyeOff, CheckCircle, Shield
} from "lucide-react";

export default function ConsumerProfilePage({ consumer }) {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showAadhar, setShowAadhar] = useState(false);
  const [showPan, setShowPan] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, [consumer]);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("glbpay_consumer_token");
      
      const res = await fetch("https://glbpay-master.onrender.com/api/app/consumer-profile", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      console.log("📊 Consumer Profile:", data);
      
      if (data.data) {
        setProfile(data.data);
      } else {
        setProfile(consumer);
      }
    } catch (error) {
      console.error("Error fetching profile:", error);
      setProfile(consumer);
    } finally {
      setLoading(false);
    }
  };

  const maskId = (id) => {
    if (!id) return "—";
    const str = String(id);
    if (str.length <= 4) return str;
    return str.slice(0, 2) + "••••" + str.slice(-2);
  };

  const toggleAadhar = () => setShowAadhar(!showAadhar);
  const togglePan = () => setShowPan(!showPan);

  if (loading) {
    return (
      <div className="flex flex-col gap-5 animate-fade-up">
        <div className="bg-gradient-to-r from-[#E63946]/25 to-[#C1121F]/15 border border-[#E63946]/30 rounded-[18px] p-5 sm:p-6">
          <div className="flex items-center gap-3">
            <User size={28} className="text-[#E63946]" />
            <div>
              <h2 className="font-bold text-white text-xl">My Profile</h2>
              <p className="text-sm text-slate-400 mt-0.5">Loading profile...</p>
            </div>
          </div>
        </div>
        <div className="bg-[#140608] border border-[#E63946]/20 rounded-[18px] p-12 text-center">
          <div className="w-6 h-6 border-2 border-[#E63946] border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-slate-400 mt-3">Loading...</p>
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="flex flex-col gap-5 animate-fade-up">
        <div className="bg-gradient-to-r from-[#E63946]/25 to-[#C1121F]/15 border border-[#E63946]/30 rounded-[18px] p-5 sm:p-6">
          <User size={28} className="text-[#E63946]" />
          <div>
            <h2 className="font-bold text-white text-xl">My Profile</h2>
            <p className="text-sm text-slate-400 mt-0.5">Profile not found</p>
          </div>
        </div>
        <div className="bg-[#140608] border border-[#E63946]/20 rounded-[18px] p-12 text-center">
          <User size={48} className="text-slate-700 mx-auto mb-4" />
          <p className="text-slate-400">No profile data available.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-5 animate-fade-up">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#E63946]/25 via-[#1c080b] to-transparent border border-[#E63946]/30 rounded-[18px] p-5 sm:p-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-[#E63946]/20 border border-[#E63946]/30 flex items-center justify-center shadow-[0_0_15px_rgba(230,57,70,0.25)]">
            <User size={24} className="text-[#E63946]" />
          </div>
          <div>
            <h2 className="font-bold text-white text-xl">My Profile</h2>
            <p className="text-sm text-slate-400 mt-0.5">
              Consumer ID: {profile.membership_no || profile._id || "N/A"}
            </p>
          </div>
          <div className="ml-auto flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
            <CheckCircle size={12} /> Verified
          </div>
        </div>
      </div>

      {/* Profile Summary */}
      <div className="bg-[#140608] border border-[#E63946]/20 rounded-[18px] p-5">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#E63946] to-[#C1121F] flex items-center justify-center text-2xl font-bold text-white flex-shrink-0">
            {profile.name?.[0]?.toUpperCase() || "?"}
          </div>
          <div>
            <p className="text-lg font-bold text-white capitalize">{profile.name || "Unknown"}</p>
            <p className="text-sm text-slate-400">{profile.email || "No email"}</p>
          </div>
        </div>
      </div>

      {/* Personal Information */}
      <div className="bg-[#140608] border border-[#E63946]/20 rounded-[18px] overflow-hidden">
        <div className="px-5 py-4 border-b border-[#E63946]/15 bg-[#E63946]/5">
          <h3 className="font-semibold text-white flex items-center gap-2">
            <User size={16} className="text-[#E63946]" /> Personal Information
          </h3>
        </div>
        <div className="p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <div className="flex items-start gap-3 p-3 bg-white/3 border border-blue-500/10 rounded-xl">
            <User size={15} className="text-blue-400 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-[10px] text-slate-500 uppercase tracking-wider">Full Name</p>
              <p className="text-sm font-medium text-white capitalize">{profile.name || "—"}</p>
            </div>
          </div>
          <div className="flex items-start gap-3 p-3 bg-white/3 border border-blue-500/10 rounded-xl">
            <User size={15} className="text-blue-400 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-[10px] text-slate-500 uppercase tracking-wider">Father's Name</p>
              <p className="text-sm font-medium text-white capitalize">{profile.father || "—"}</p>
            </div>
          </div>
          <div className="flex items-start gap-3 p-3 bg-white/3 border border-blue-500/10 rounded-xl">
            <Calendar size={15} className="text-blue-400 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-[10px] text-slate-500 uppercase tracking-wider">Date of Birth</p>
              <p className="text-sm font-medium text-white">{profile.dob || "—"}</p>
            </div>
          </div>
          <div className="flex items-start gap-3 p-3 bg-white/3 border border-blue-500/10 rounded-xl">
            <User size={15} className="text-blue-400 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-[10px] text-slate-500 uppercase tracking-wider">Age</p>
              <p className="text-sm font-medium text-white">{profile.age || "—"}</p>
            </div>
          </div>
          <div className="flex items-start gap-3 p-3 bg-white/3 border border-blue-500/10 rounded-xl">
            <User size={15} className="text-blue-400 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-[10px] text-slate-500 uppercase tracking-wider">Gender</p>
              <p className="text-sm font-medium text-white capitalize">{profile.gender || "—"}</p>
            </div>
          </div>
          <div className="flex items-start gap-3 p-3 bg-white/3 border border-blue-500/10 rounded-xl">
            <User size={15} className="text-blue-400 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-[10px] text-slate-500 uppercase tracking-wider">Marital Status</p>
              <p className="text-sm font-medium text-white capitalize">{profile.merital || "—"}</p>
            </div>
          </div>
          <div className="flex items-start gap-3 p-3 bg-white/3 border border-blue-500/10 rounded-xl">
            <Phone size={15} className="text-blue-400 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-[10px] text-slate-500 uppercase tracking-wider">Phone</p>
              <p className="text-sm font-medium text-white">{profile.phone || "—"}</p>
            </div>
          </div>
          <div className="flex items-start gap-3 p-3 bg-white/3 border border-blue-500/10 rounded-xl">
            <Mail size={15} className="text-blue-400 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-[10px] text-slate-500 uppercase tracking-wider">Email</p>
              <p className="text-sm font-medium text-white">{profile.email || "—"}</p>
            </div>
          </div>
          
          {/* ✅ AADHAR — With Separate Eye */}
          <div className="flex items-start gap-3 p-3 bg-white/3 border border-blue-500/10 rounded-xl">
            <FileText size={15} className="text-blue-400 mt-0.5 flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-[10px] text-slate-500 uppercase tracking-wider">Aadhar</p>
              <div className="flex items-center gap-2">
                <p className="text-sm font-medium text-white font-mono">
                  {profile.aadhar ? (showAadhar ? profile.aadhar : maskId(profile.aadhar)) : "—"}
                </p>
                {profile.aadhar && (
                  <button onClick={toggleAadhar} className="p-1 rounded-lg hover:bg-white/10 transition-all">
                    {showAadhar ? <EyeOff size={14} className="text-slate-400" /> : <Eye size={14} className="text-slate-400" />}
                  </button>
                )}
              </div>
            </div>
          </div>
          
          {/* ✅ PAN — With Separate Eye */}
          <div className="flex items-start gap-3 p-3 bg-white/3 border border-blue-500/10 rounded-xl">
            <FileText size={15} className="text-blue-400 mt-0.5 flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-[10px] text-slate-500 uppercase tracking-wider">PAN</p>
              <div className="flex items-center gap-2">
                <p className="text-sm font-medium text-white font-mono">
                  {profile.pan ? (showPan ? profile.pan : maskId(profile.pan)) : "—"}
                </p>
                {profile.pan && (
                  <button onClick={togglePan} className="p-1 rounded-lg hover:bg-white/10 transition-all">
                    {showPan ? <EyeOff size={14} className="text-slate-400" /> : <Eye size={14} className="text-slate-400" />}
                  </button>
                )}
              </div>
            </div>
          </div>
          
          <div className="flex items-start gap-3 p-3 bg-white/3 border border-blue-500/10 rounded-xl">
            <Users size={15} className="text-blue-400 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-[10px] text-slate-500 uppercase tracking-wider">Nationality</p>
              <p className="text-sm font-medium text-white">{profile.nationality || "—"}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Address */}
      <div className="bg-[#140608] border border-[#E63946]/20 rounded-[18px] overflow-hidden">
        <div className="px-5 py-4 border-b border-[#E63946]/15 bg-[#E63946]/5">
          <h3 className="font-semibold text-white flex items-center gap-2">
            <MapPin size={16} className="text-[#E63946]" /> Address Information
          </h3>
        </div>
        <div className="p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <div className="flex items-start gap-3 p-3 bg-white/3 border border-blue-500/10 rounded-xl">
            <MapPin size={15} className="text-blue-400 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-[10px] text-slate-500 uppercase tracking-wider">Address</p>
              <p className="text-sm font-medium text-white">{profile.present_address || "—"}</p>
            </div>
          </div>
          <div className="flex items-start gap-3 p-3 bg-white/3 border border-blue-500/10 rounded-xl">
            <MapPin size={15} className="text-blue-400 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-[10px] text-slate-500 uppercase tracking-wider">City</p>
              <p className="text-sm font-medium text-white">{profile.city || "—"}</p>
            </div>
          </div>
          <div className="flex items-start gap-3 p-3 bg-white/3 border border-blue-500/10 rounded-xl">
            <MapPin size={15} className="text-blue-400 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-[10px] text-slate-500 uppercase tracking-wider">State</p>
              <p className="text-sm font-medium text-white">{profile.state || "—"}</p>
            </div>
          </div>
          <div className="flex items-start gap-3 p-3 bg-white/3 border border-blue-500/10 rounded-xl">
            <MapPin size={15} className="text-blue-400 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-[10px] text-slate-500 uppercase tracking-wider">Pincode</p>
              <p className="text-sm font-medium text-white">{profile.pincode || "—"}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Security Note */}
      <div className="flex items-center gap-3 px-5 py-4 bg-[#140608] border border-[#E63946]/15 rounded-[18px]">
        <Shield size={18} className="text-emerald-400 flex-shrink-0" />
        <p className="text-xs text-slate-400">
          Your personal information is securely stored and encrypted. We do not share your data with third parties.
        </p>
      </div>
    </div>
  );
}