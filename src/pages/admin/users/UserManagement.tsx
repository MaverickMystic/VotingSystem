import { useState } from "react";

const UserManagement = () => {
  const [role, setRole] = useState("Judge"); // Default Role

  return (
    <div className="max-w-7xl mx-auto py-4 px-2 space-y-12">
      
      {/* --- PAGE HEADER --- */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 px-2">
        <div>
          <h1 className="text-4xl font-black text-[#1E293B] tracking-tight">
            User Registration
          </h1>
          <p className="text-[#64748B] mt-2 font-medium text-lg">
            Onboard new officials and assign administrative privileges.
          </p>
        </div>
        <div className="px-5 py-2.5 bg-[#F0F7FF] border border-[#D1E5FF] rounded-2xl">
          <span className="text-[11px] font-bold text-[#1E40AF] uppercase tracking-[0.2em] flex items-center gap-3">
            🔐 Secure Access Provision
          </span>
        </div>
      </div>

      {/* --- REGISTRATION FORM GRID --- */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* LEFT: PRIMARY CREDENTIALS (7 cols) */}
        <div className="lg:col-span-7">
          <div className="p-10 bg-[#F8FAFC] border border-[#E2E8F0] rounded-[2.5rem] space-y-10">
            <h3 className="text-xl font-bold text-[#334155] flex items-center gap-4">
              <span className="p-3 bg-white rounded-2xl shadow-sm text-2xl">👤</span>
              Account Details
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Username */}
              <div className="space-y-3">
                <label className="text-xs font-black text-[#94A3B8] uppercase tracking-widest ml-1">Username</label>
                <input 
                  type="text" 
                  placeholder="e.g. royal_jury_01"
                  className="w-full p-5 bg-white border border-[#CBD5E1] rounded-[1.25rem] text-[#1E293B] font-semibold placeholder:text-slate-300 focus:ring-4 focus:ring-blue-100 focus:border-[#3B82F6] outline-none transition-all shadow-sm" 
                />
              </div>

              {/* Email */}
              <div className="space-y-3">
                <label className="text-xs font-black text-[#94A3B8] uppercase tracking-widest ml-1">Email Address</label>
                <input 
                  type="email" 
                  placeholder="official@university.edu"
                  className="w-full p-5 bg-white border border-[#CBD5E1] rounded-[1.25rem] text-[#1E293B] font-semibold placeholder:text-slate-300 focus:ring-4 focus:ring-blue-100 focus:border-[#3B82F6] outline-none transition-all shadow-sm" 
                />
              </div>

              {/* Password */}
              <div className="space-y-3 md:col-span-2">
                <label className="text-xs font-black text-[#94A3B8] uppercase tracking-widest ml-1">Access Password</label>
                <input 
                  type="password" 
                  placeholder="••••••••••••"
                  className="w-full p-5 bg-white border border-[#CBD5E1] rounded-[1.25rem] text-[#1E293B] font-semibold placeholder:text-slate-300 focus:ring-4 focus:ring-blue-100 focus:border-[#3B82F6] outline-none transition-all shadow-sm" 
                />
                <p className="text-[10px] text-slate-400 ml-2 italic">Requires minimum 8 characters with specialized symbols.</p>
              </div>
            </div>

            <div className="pt-6">
              <button className="w-full py-5 bg-[#3B82F6] hover:bg-[#2563EB] text-white rounded-2xl font-bold text-lg shadow-xl shadow-blue-200 transition-all active:scale-[0.98]">
                Create User Account
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT: ROLE ATTRIBUTION (5 cols) */}
        <div className="lg:col-span-5">
          <div className="h-full p-10 bg-[#F0F7FF] border border-[#D1E5FF] rounded-[2.5rem] space-y-8">
            <h3 className="text-xl font-bold text-[#1E40AF] flex items-center gap-4">
              <span className="p-3 bg-white rounded-2xl shadow-sm text-2xl">🛡️</span>
              Role Attribution
            </h3>

            <div className="space-y-4">
              <p className="text-sm font-medium text-[#64748B] px-2 leading-relaxed">
                Select the level of authority this user will hold within the Selection System.
              </p>

              {/* Role Options */}
              <div className="space-y-4 pt-4">
                {[
                  { name: "Admin", desc: "Full system control & user management", icon: "⚙️" },
                  { name: "Judge", desc: "Access to candidate scoring & live voting", icon: "⚖️" },
                  { name: "Staff", desc: "View-only access to analytics", icon: "📋" }
                ].map((item) => (
                  <button
                    key={item.name}
                    onClick={() => setRole(item.name)}
                    className={`w-full p-5 rounded-2xl border-2 flex items-center gap-4 transition-all ${
                      role === item.name 
                      ? "bg-white border-[#3B82F6] shadow-md translate-x-2" 
                      : "bg-white/40 border-transparent hover:border-[#BFDBFE] grayscale opacity-70"
                    }`}
                  >
                    <span className="text-2xl">{item.icon}</span>
                    <div className="text-left">
                      <p className={`font-bold ${role === item.name ? "text-[#3B82F6]" : "text-slate-600"}`}>{item.name}</p>
                      <p className="text-[10px] text-slate-500 font-medium">{item.desc}</p>
                    </div>
                  </button>
                ))}
              </div>

              <div className="mt-10 p-6 bg-blue-100/50 rounded-2xl border border-blue-200/50">
                <p className="text-[11px] text-[#1E40AF] font-bold text-center italic">
                  Note: Role permissions are applied immediately upon account activation.
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default UserManagement;