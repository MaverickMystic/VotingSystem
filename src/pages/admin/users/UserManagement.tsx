import { useState } from "react";

const UserManagement = () => {
  const [role, setRole] = useState("Judge");

  return (
    <div className="w-full h-full mx-auto px-2 space-y-8">

      {/* PAGE HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 px-2">
        <div>
          <h1 className="text-3xl font-extrabold text-[#1E293B]">
            User Registration
          </h1>
          <p className="text-[#64748B] mt-1 font-medium text-sm">
            Onboard new officials and assign privileges.
          </p>
        </div>

        <div className="px-4 py-2 bg-[#F0F7FF] border border-[#D1E5FF] rounded-xl">
          <span className="text-[10px] font-bold text-[#1E40AF] uppercase tracking-widest">
            Secure Access Provision
          </span>
        </div>
      </div>

      {/* FORM GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

        {/* LEFT */}
        <div className="lg:col-span-7">
          <div className="p-6 bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl space-y-6">
            <h3 className="text-lg font-bold text-[#334155]">
              Account Details
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Username */}
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-widest">
                  Username
                </label>
                <input
                  type="text"
                  placeholder="royal_jury_01"
                  className="w-full p-3 bg-white border border-[#CBD5E1] rounded-xl text-sm font-semibold focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none"
                />
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-widest">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="official@university.edu"
                  className="w-full p-3 bg-white border border-[#CBD5E1] rounded-xl text-sm font-semibold focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none"
                />
              </div>

              {/* Password */}
              <div className="space-y-2 md:col-span-2">
                <label className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-widest">
                  Access Password
                </label>
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full p-3 bg-white border border-[#CBD5E1] rounded-xl text-sm font-semibold focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none"
                />
                <p className="text-[10px] text-slate-400 italic">
                  Minimum 8 characters required.
                </p>
              </div>
            </div>

            <button className="w-full py-3.5 bg-[#3B82F6] hover:bg-[#2563EB] text-white rounded-xl font-bold text-sm shadow-md transition active:scale-95">
              Create User Account
            </button>
          </div>
        </div>

        {/* RIGHT */}
        <div className="lg:col-span-5">
          <div className="h-full p-6 bg-[#F0F7FF] border border-[#D1E5FF] rounded-2xl space-y-6">
            <h3 className="text-lg font-bold text-[#1E40AF]">
              Role Attribution
            </h3>

            <p className="text-xs text-[#64748B]">
              Select the authority level for this user.
            </p>

            <div className="space-y-3">
              {[
                { name: "Admin", desc: "Full system control" },
                { name: "Judge", desc: "Candidate scoring & voting" },
                { name: "Staff", desc: "View-only access" },
              ].map((item) => (
                <button
                  key={item.name}
                  onClick={() => setRole(item.name)}
                  className={`w-full p-4 rounded-xl border transition ${
                    role === item.name
                      ? "bg-white border-blue-500 shadow-sm"
                      : "bg-white/50 border-transparent hover:border-blue-200 opacity-70"
                  }`}
                >
                  <p className={`text-sm font-bold ${role === item.name ? "text-blue-600" : "text-slate-600"}`}>
                    {item.name}
                  </p>
                  <p className="text-[10px] text-slate-500">
                    {item.desc}
                  </p>
                </button>
              ))}
            </div>

            <div className="p-4 bg-blue-100/60 rounded-xl border border-blue-200">
              <p className="text-[10px] text-blue-700 font-semibold text-center italic">
                Role permissions apply immediately after activation.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default UserManagement;
