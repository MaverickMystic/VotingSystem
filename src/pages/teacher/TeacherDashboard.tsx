import { useAuth } from "../../hooks/useAuth";
import { useGetCandidateByGroup } from "../../hooks/useGetCandidatesByGroup";
import { useNavigate } from "react-router-dom";

type Candidate = {
  id: string;
  name: string;
  age: string;
  gender: string;
  group_no: number;
  height: string;
  photo_url: string;
};

const TeacherDashboard = () => {
  const navigate = useNavigate();
  const { signOut } = useAuth();
  const { data, isLoading } = useGetCandidateByGroup();

  const gotoDetailPage = (maleCandidate: Candidate, femaleCandidate: Candidate, group_no: string) => {
    navigate(`detail-voting/${group_no}`, {
      state: { maleCandidate, femaleCandidate, group_no }
    });
  };

  if (isLoading) {
    return (
      <div className="h-screen w-full flex flex-col items-center justify-center bg-[#050505]">
        <div className="w-16 h-16 border-2 border-[#D4AF37]/20 border-t-[#D4AF37] rounded-full animate-spin mb-4"></div>
        <p className="font-serif italic text-[#D4AF37] tracking-[0.3em] uppercase text-xs">Summoning the Court</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-[#050505] text-[#D4AF37] flex flex-col items-center overflow-x-hidden font-serif">
      
      {/* --- STICKY GOLDEN HEADER --- */}
      <header className="w-full py-4 px-6 flex justify-between items-center bg-[#0a0a0a]/90 backdrop-blur-md sticky top-0 z-50 border-b border-[#D4AF37]/30 shadow-[0_4px_20px_rgba(0,0,0,0.8)]">
        <div className="flex flex-col">
          <h1 className="text-[#D4AF37] text-lg tracking-[0.15em] uppercase font-bold">
            The <span className="text-white">CROWN</span> Selection
          </h1>
          <span className="text-[8px] text-[#D4AF37]/60 uppercase tracking-[0.4em]">NSPU | Fresher Welcome</span>
        </div>

        <button 
          onClick={() => signOut()}
          className="px-4 py-1.5 border border-[#D4AF37] text-[#D4AF37] rounded-md hover:bg-[#D4AF37] hover:text-black transition-all duration-300 text-[10px] tracking-widest uppercase"
        >
          Logout
        </button>
      </header>

      {/* --- MOBILE-FIRST MAIN GALLERY --- */}
      <main className="w-full max-w-md px-5 py-20 flex flex-col gap-y-32">
        {!data ? (
          <p className="text-center italic opacity-50">The Court is empty...</p>
        ) : (
          Object.entries(data).map(([group_no, candidates]: [string, Candidate[]]) => (
            <div 
              key={group_no} 
              className="relative bg-linear-to-b from-[#111] to-[#050505] rounded-t-[3rem] rounded-b-xl p-8 border border-[#D4AF37]/20 shadow-[0_0_40px_rgba(212,175,55,0.1)] flex flex-col items-center"
            >
              {/* --- OVERLAPPING CANDIDATE PORTRAITS --- */}
              <div className="absolute -top-16 inset-x-0 flex justify-center -space-x-6">
                {/* Male Candidate */}
                <div className="flex flex-col items-center">
                  <div className="p-1 bg-linear-to-tr from-[#866a21] via-[#D4AF37] to-[#866a21] rounded-full shadow-[0_10px_30px_rgba(0,0,0,0.8)]">
                    <img 
                      src={candidates[0]?.photo_url} 
                      alt={candidates[0]?.name} 
                      className="w-28 h-28 rounded-full object-cover border-2 border-[#050505]"
                    />
                  </div>
                  <span className="mt-2 text-[10px] font-bold text-white bg-[#D4AF37]/20 px-2 py-0.5 rounded backdrop-blur-sm">
                    {candidates[0]?.name}
                  </span>
                </div>

                {/* Female Candidate */}
                <div className="flex flex-col items-center">
                  <div className="p-1 bg-linear-to-tr from-[#866a21] via-[#D4AF37] to-[#866a21] rounded-full shadow-[0_10px_30px_rgba(0,0,0,0.8)]">
                    <img 
                      src={candidates[1]?.photo_url} 
                      alt={candidates[1]?.name} 
                      className="w-28 h-28 rounded-full object-cover border-2 border-[#050505]"
                    />
                  </div>
                  <span className="mt-2 text-[10px] font-bold text-white bg-[#D4AF37]/20 px-2 py-0.5 rounded backdrop-blur-sm">
                    {candidates[1]?.name}
                  </span>
                </div>
              </div>

              {/* --- CARD BODY --- */}
              <div className="mt-20 w-full text-center space-y-6">
                <div className="relative inline-block px-8 py-2">
                  <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-[#D4AF37]"></div>
                  <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-[#D4AF37]"></div>
                  <h2 className="text-3xl text-white font-black tracking-[0.2em] uppercase">
                    #{group_no}
                  </h2>
                </div>

                {/* <p className="text-[#D4AF37]/60 text-xs italic leading-relaxed px-4">
          
                </p> */}

                {/* --- GOLDEN BUTTON --- */}
                <button 
                  onClick={() => gotoDetailPage(candidates[0], candidates[1], group_no)} 
                  className="w-full py-4 rounded-lg bg-linear-to-r from-[#BF953F] via-[#FCF6BA] to-[#B38728] text-black font-bold uppercase tracking-[0.2em] text-xs shadow-[0_5px_20px_rgba(212,175,55,0.3)] active:scale-95 transition-transform"
                >
                  Enter Ballot
                </button>
              </div>
            </div>
          ))
        )}
      </main>

      {/* --- FOOTER --- */}
      <footer className="py-12 flex flex-col items-center gap-4 opacity-40">
        <div className="w-16 h-px bg-[#D4AF37]"></div>
        <p className="text-[#D4AF37] text-[8px] tracking-[0.5em] uppercase text-center">
          NSPU FRESHER WELCOME • MMXV<br/>THE ROYAL REGISTRY
        </p>
      </footer>
    </div>
  );
};

export default TeacherDashboard;