import { useState } from "react";

import { useSettings } from "../../hooks/useSettings";
import { useTabulation } from "../../hooks/useUpdateVotes";
import { useGroups } from "../../hooks/useGroup";

type ViewMode = 'student' | 'teacher' | 'combined';

const AdminDashboard = () => {
  const [mode, setMode] = useState<ViewMode>('student');
  const { settings } = useSettings();
  const { data: results, isFetching } = useTabulation();
  const {groups:Couple,isLoading}=useGroups();
  if(isLoading || !Couple){
    <p>...Loading</p>
  }
  // Sort logic based on active mode
  const sortData = (data: any[]) => {
    return [...data].sort((a, b) => {
      if (mode === 'student') return b.student_score_percentage - a.student_score_percentage;
      if (mode === 'teacher') return b.teacher_score - a.teacher_score;
      return b.combined_total - a.combined_total;
    });
  };

  const kings = sortData(results?.filter(r => r.gender === "male") || []);
  const queens = sortData(results?.filter(r => r.gender === "female") || []);

  return (
    <div className="w-full h-full flex flex-col bg-white overflow-hidden font-sans">
      
      {/* --- TOP BAR: VIEW CONTROLS --- */}
      <div className="px-8 py-4 border-b border-blue-50 bg-[#F8FAFC] flex justify-between items-center">
        <div className="flex bg-blue-100/40 p-1.5 rounded-2xl border border-blue-100/50">
          {(['student', 'teacher', 'combined'] as ViewMode[]).map((view) => (
            <button
              key={view}
              onClick={() => setMode(view)}
              className={`px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-300 ${
                mode === view 
                ? "bg-white text-[#1A365D] shadow-sm ring-1 ring-blue-100" 
                : "text-[#5A9BD5] hover:text-[#1A365D]"
              }`}
            >
              {view}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-6">
          <div className="flex flex-col items-end">
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Weights</span>
            <span className="text-[11px] font-black text-[#1A365D]">
              S:{settings?.student_weight}% · T:{settings?.teacher_weight}%
            </span>
          </div>
          <div className={`w-3 h-3 rounded-full ${isFetching ? 'bg-blue-400 animate-ping' : 'bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.5)]'}`}></div>
        </div>
      </div>

      {/* --- MAIN TABLES --- */}
      <div className="flex-1 overflow-y-auto p-8 space-y-12 scrollbar-hide">
        <DynamicTable title="King Race" data={kings} mode={mode} />
        <DynamicTable title="Queen Race" data={queens} mode={mode} />
        <CoupleResults Couple={Couple}/> 
      </div>
    </div>
  );
};
const CoupleResults = ({ Couple }: { Couple: any[] }) => {
  // Sort couples by vote count descending
  const sortedCouples = [...(Couple || [])].sort((a, b) => (b.total_votes || 0) - (a.total_votes || 0));
  
  // Calculate total votes for percentage calculation
  const totalCoupleVotes = sortedCouples.reduce((acc, curr) => acc + (curr.total_votes || 0), 0);

  return (
    <section className="animate-in fade-in slide-in-from-bottom-2 duration-700">
      <div className="flex items-center gap-4 mb-4 px-4">
        <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] italic">
          Best Couple Race
        </h3>
        <div className="h-px flex-1 bg-linear-to-r from-slate-100 to-transparent"></div>
      </div>

      <div className="border border-indigo-100/50 rounded-4xl overflow-hidden bg-white shadow-xl shadow-indigo-900/5">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-[#F5F3FF]/70 text-[#7C3AED] text-[9px] font-black uppercase tracking-widest border-b border-indigo-50">
              <th className="px-8 py-5">Rank & Group Name</th>
              <th className="px-6 py-5 text-center">Vote Share</th>
              <th className="px-8 py-5 text-right">Total Raw Votes</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-indigo-50/50">
            {sortedCouples.map((c: any, idx: number) => {
              const voteCount = c.total_votes|| 0;
              const percentage = totalCoupleVotes > 0 ? (voteCount / totalCoupleVotes) * 100 : 0;

              return (
                <tr key={c.id} className="hover:bg-indigo-50/30 transition-all duration-200 group">
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-4">
                      <span className="text-indigo-200 font-black text-xs tabular-nums group-hover:text-indigo-400 transition-colors">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="font-bold text-[#1A365D] text-sm tracking-tight">
                        {c.group_name}
                      </span>
                    </div>
                  </td>

                  <td className="px-6 py-5">
                    <div className="flex flex-col items-center gap-1">
                      <div className="w-24 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-indigo-500 transition-all duration-1000" 
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                      <span className="text-[10px] font-black text-indigo-400 tabular-nums">
                        {percentage.toFixed(1)}%
                      </span>
                    </div>
                  </td>

                  <td className="px-8 py-5 text-right">
                    <span className="text-lg font-black text-[#1A365D] tabular-nums tracking-tighter">
                      {voteCount.toLocaleString()}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
};
const DynamicTable = ({ title, data, mode }: any) => (
  <section className="animate-in fade-in slide-in-from-bottom-2 duration-500">
    <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] px-4 mb-4 italic">{title}</h3>
    <div className="border border-blue-100/50 rounded-4xl overflow-hidden bg-white shadow-xl shadow-blue-900/5">
      <table className="w-full text-left">
        <thead>
          <tr className="bg-[#F0F4F8]/70 text-[#5A9BD5] text-[9px] font-black uppercase tracking-widest border-b border-blue-50">
            <th className="px-8 py-5">Rank & Candidate</th>
            {(mode === 'student' || mode === 'combined') && <th className="px-6 py-5 text-center">Student Breakdown</th>}
            {(mode === 'teacher' || mode === 'combined') && <th className="px-6 py-5 text-center">Teacher Score</th>}
            <th className="px-8 py-5 text-right">Running Total</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-blue-50/50">
          {data.map((r: any, idx: number) => (
            <tr key={r.candidate_id} className="hover:bg-blue-50/30 transition-all duration-200 group">
              <td className="px-8 py-5">
                <div className="flex items-center gap-4">
                  <span className="text-blue-200 font-black text-xs tabular-nums group-hover:text-blue-400 transition-colors">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="font-bold text-[#1A365D] text-sm tracking-tight">{r.name}</span>
                </div>
              </td>

              {(mode === 'student' || mode === 'combined') && (
                <td className="px-6 py-5 text-center">
                  <div className="flex flex-col items-center">
                    <span className="text-sm font-bold text-slate-700">{r.student_score_percentage.toFixed(2)}%</span>
                    <span className="text-[10px] font-bold text-blue-500/80 uppercase tabular-nums">
                      {r.raw_vote_count.toLocaleString()} Votes
                    </span>
                  </div>
                </td>
              )}

              {(mode === 'teacher' || mode === 'combined') && (
                <td className="px-6 py-5 text-center">
                  <span className="text-sm font-black text-indigo-500 tabular-nums">
                    {r.teacher_score.toFixed(2)}
                  </span>
                </td>
              )}

              <td className="px-8 py-5 text-right">
                <span className="text-lg font-black text-[#1A365D] tabular-nums tracking-tighter">
                  {mode === 'student' ? r.student_score_percentage.toFixed(2) : 
                   mode === 'teacher' ? r.teacher_score.toFixed(2) : 
                   r.combined_total.toFixed(2)}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </section>
);

export default AdminDashboard;