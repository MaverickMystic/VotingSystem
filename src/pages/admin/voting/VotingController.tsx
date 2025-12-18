import { useState } from "react";

const VotingController = () => {
  const [studentWeight, setStudentWeight] = useState(40);
  const [judgeWeight, setJudgeWeight] = useState(60);

  return (
    <div className="max-w-6xl mx-auto space-y-10 ms-3">
      {/* Page Header */}
      <div className="w -full flex justify-between items-center">
        <div className="w-full items-center">
          <h1 className="text-3xl  font-extrabold text-[#1E293B] tracking-normal">System Configuration</h1>
       
        </div>
        
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT: TEMPORAL MANAGEMENT (6 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="p-8 bg-[#F8FAFC] border border-[#E2E8F0] rounded-3xl space-y-8">
            <h3 className="text-lg font-bold text-[#334155] flex items-center gap-3">
              
              Voting Window
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-[#64748B] uppercase ml-1">Open at</label>
                <input type="datetime-local" className="w-full p-4 bg-white border border-[#CBD5E1] rounded-2xl text-[#1E293B] focus:ring-4 focus:ring-[#E1EFFE] focus:border-[#3B82F6] outline-none transition-all" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-[#64748B] uppercase ml-1">Close at</label>
                <input type="datetime-local" className="w-full p-4 bg-white border border-[#CBD5E1] rounded-2xl text-[#1E293B] focus:ring-4 focus:ring-[#E1EFFE] focus:border-[#3B82F6] outline-none transition-all" />
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <button className="flex-1 py-4 bg-[#3B82F6] hover:bg-[#2563EB] text-white rounded-2xl font-bold shadow-lg shadow-blue-100 transition-all">
                Activate Schedule
              </button>
              <button className="px-6 py-4 bg-white border-2 border-[#d8341e] text-[#da2f2f] hover:bg-[#af1f1f] hover:text-white rounded-2xl font-bold transition-all">
                END NOW
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT: INFLUENCE SCALING (5 cols) */}
        <div className="lg:col-span-5">
          <div className="h-full p-8 bg-[#F0F7FF] border border-[#D1E5FF] rounded-3xl space-y-8">
            <h3 className="text-lg font-bold text-[#1E40AF] flex items-center gap-3">
             
              Vote Ratio
            </h3>

            <div className="space-y-10">
              {/* Student Visual */}
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-[#1E40AF]">Student</span>
                  <span className="px-3 py-1 bg-white rounded-lg text-sm font-black text-[#3B82F6] shadow-sm">{studentWeight}%</span>
                </div>
                <input 
                  type="range" value={studentWeight} 
                  onChange={(e) => {setStudentWeight(Number(e.target.value)); setJudgeWeight(100 - Number(e.target.value))}}
                  className="w-full h-3 bg-[#BFDBFE] rounded-lg appearance-none cursor-pointer accent-[#3B82F6]" 
                />
              </div>

              {/* Judge Visual */}
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-[#1E40AF]">Judges</span>
                  <span className="px-3 py-1 bg-white rounded-lg text-sm font-black text-[#6366F1] shadow-sm">{judgeWeight}%</span>
                </div>
                <div className="flex h-4 w-full bg-[#E0E7FF] rounded-full overflow-hidden p-1">
                  <div className="h-full bg-[#3B82F6] rounded-full transition-all duration-500" style={{ width: `${studentWeight}%` }}></div>
                </div>
              </div>

              <div className="bg-white/50 p-4 rounded-2xl border border-white">
                <p className="text-[11px] text-[#64748B] font-medium leading-relaxed italic text-center">
                  Current Ratio: 1 Student vote is worth {(studentWeight/judgeWeight).toFixed(2)} units of a Judge's score.
                </p>
              </div>

              <button className="w-full py-4 bg-white text-[#1E40AF] border-2 border-[#BFDBFE] rounded-2xl font-bold hover:shadow-md transition-all">
                Update Weights
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default VotingController;