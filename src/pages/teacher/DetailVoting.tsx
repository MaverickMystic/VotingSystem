import { useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { useAuth } from "../../hooks/useAuth";
import { useCategories } from "../../hooks/useCategories";
import { useSubmitTeacherVotes } from "../../hooks/useSubmitTeacherVote";

const DetailVoting = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { profile } = useAuth();
  
  const { categories, isLoading: categoriesLoading } = useCategories();
  const { mutate: submitVotes, isPending: isSubmitting } = useSubmitTeacherVotes();

  const { maleCandidate, femaleCandidate, group_no } = location.state || {};

  const [scores, setScores] = useState<Record<string, Record<string, number>>>({});
  
  // NEW: State for elegant feedback
  const [showSuccess, setShowSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (categories && maleCandidate && femaleCandidate) {
      const initialScores: Record<string, Record<string, number>> = {
        [maleCandidate.id]: {},
        [femaleCandidate.id]: {},
      };
      categories.forEach((cat) => {
        initialScores[maleCandidate.id][cat.id] = 0;
        initialScores[femaleCandidate.id][cat.id] = 0;
      });
      setScores(initialScores);
    }
  }, [categories, maleCandidate, femaleCandidate]);

  const handleScoreChange = (candidateId: string, categoryId: string, value: number) => {
    setScores((prev) => ({
      ...prev,
      [candidateId]: { ...prev[candidateId], [categoryId]: value },
    }));
  };

  const handleSealScores = () => {
    if (!profile || !maleCandidate || !femaleCandidate || !categories) return;

    const votesPayload: any[] = [];
    [maleCandidate, femaleCandidate].forEach(candidate => {
      Object.entries(scores[candidate.id]).forEach(([catId, scoreValue]) => {
        votesPayload.push({
          teacher_id: profile.id,
          candidate_id: candidate.id,
          category_id: catId,
          score: scoreValue,
        });
      });
    });

    submitVotes(votesPayload, {
      onSuccess: () => {
        setShowSuccess(true); // Trigger golden success modal
      },
      onError: (err: any) => {
        // Human-friendly error mapping
        if (err.message?.includes("unique") || err.code === "23505") {
          setErrorMsg("This ballot has already been recorded in the registry.");
        } else {
          setErrorMsg("The registry is currently unavailable. Please try again later.");
        }
      }
    });
  };

  if (!maleCandidate || !femaleCandidate) return <div className="bg-[#050505] h-screen text-[#D4AF37] p-10 font-serif">No Royal found.</div>;
  if(categoriesLoading)<p>...Loading</p>
  return (
    <div className="min-h-screen bg-[#050505] text-[#D4AF37] font-serif pb-20 relative">
      <header className="sticky top-0 z-50 bg-[#0a0a0a]/90 backdrop-blur-md p-4 border-b border-[#D4AF37]/20 flex justify-between items-center">
        <button onClick={() => navigate(-1)} className="text-[10px] uppercase tracking-widest text-[#D4AF37]/70">← Back</button>
        <h1 className="text-sm font-bold tracking-[0.2em] uppercase">Group {group_no}</h1>
        <div className="w-10"></div>
      </header>

      <main className="px-4 mt-6 space-y-12 max-w-2xl mx-auto">
        {/* --- Candidate Sections --- */}
        {[
          { data: maleCandidate, label: "King", border: "border-l-2" },
          { data: femaleCandidate, label: "Queen", border: "border-r-2 flex-row-reverse text-right" }
        ].map((section, idx) => (
          <section key={idx} className="space-y-6">
            <div className={`flex items-center gap-4 ${section.border} border-[#D4AF37] ${idx === 1 ? 'pr-4' : 'pl-4'}`}>
              <img src={section.data.photo_url} className="w-20 h-20 rounded-full object-cover border-2 border-[#D4AF37]" />
              <div>
                <span className="text-[10px] uppercase text-[#D4AF37]/50 tracking-widest">{section.label} Candidate</span>
                <h2 className="text-xl text-white tracking-widest uppercase">{section.data.name}</h2>
              </div>
            </div>
            <div className="bg-[#111] p-6 rounded-2xl border border-[#D4AF37]/10 space-y-8">
              {categories?.map((cat) => (
                <ScoreSlider 
                  key={cat.id} 
                  label={cat.name} 
                  maxScore={cat.max_score || 5}
                  value={scores[section.data.id]?.[cat.id] || 0} 
                  onChange={(val:any) => handleScoreChange(section.data.id, cat.id, val)} 
                />
              ))}
            </div>
          </section>
        ))}

        <button 
          onClick={handleSealScores}
          disabled={isSubmitting}
          className="w-full py-5 rounded-xl bg-linear-to-r from-[#BF953F] via-[#FCF6BA] to-[#B38728] text-black font-black uppercase tracking-[0.3em] text-xs shadow-[0_10px_30px_rgba(212,175,55,0.2)] active:scale-95 transition-all disabled:opacity-50"
        >
          {isSubmitting ? "Sealing in Registry..." : "Seal Scores"}
        </button>
      </main>

      {/* --- SUCCESS MODAL --- */}
      {showSuccess && (
        <div className="fixed inset-0 z-100 flex items-center justify-center bg-black/80 backdrop-blur-sm p-6">
          <div className="bg-[#0a0a0a] border border-[#D4AF37] p-8 rounded-4xl text-center max-w-sm w-full shadow-[0_0_50px_rgba(212,175,55,0.2)]">
           
            <h2 className="text-xl font-bold text-white uppercase tracking-[0.2em] mb-2">Ballot Sealed</h2>
            <p className="text-[#D4AF37]/60 text-sm mb-8 leading-relaxed italic">Your scores have been recorded in the Royal Registry successfully.</p>
            <button 
              onClick={() => navigate("/teacher-dashboard")}
              className="w-full py-3 bg-[#D4AF37] text-black font-bold rounded-xl uppercase tracking-widest text-xs"
            >
              Return to Court
            </button>
          </div>
        </div>
      )}

      {/* --- ERROR MODAL --- */}
      {errorMsg && (
        <div className="fixed inset-0 z-100 flex items-center justify-center bg-black/80 backdrop-blur-sm p-6">
          <div className="bg-[#0a0a0a] border border-red-500/50 p-8 rounded-4xl text-center max-w-sm w-full shadow-[0_0_50px_rgba(239,68,68,0.1)]">
            <div className="text-4xl mb-4">🚫</div>
            <h2 className="text-xl font-bold text-white uppercase tracking-[0.2em] mb-2">Access Denied</h2>
            <p className="text-gray-400 text-sm mb-8 leading-relaxed">{errorMsg}</p>
            <button 
              onClick={() => setErrorMsg(null)}
              className="w-full py-3 border border-red-500/50 text-red-500 font-bold rounded-xl uppercase tracking-widest text-xs"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const ScoreSlider = ({ label, value, onChange, maxScore }: any) => (
  <div className="space-y-3">
    <div className="flex justify-between items-center">
      <label className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37]/80">{label}</label>
      <div className="flex items-baseline gap-1">
        <span className="text-white font-bold text-lg">{value}</span>
        <span className="text-[10px] text-[#D4AF37]/40">/ {maxScore}</span>
      </div>
    </div>
    <input 
      type="range" min="0" max={maxScore} step="1" value={value}
      onChange={(e) => onChange(parseInt(e.target.value))}
      className="w-full h-1 bg-[#222] rounded-lg appearance-none cursor-pointer accent-[#D4AF37]"
    />
  </div>
);

export default DetailVoting;