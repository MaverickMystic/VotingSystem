import { useLocation, useNavigate} from "react-router-dom";
import { useState } from "react";

const DetailVoting = () => {
  const navigate = useNavigate();
const location=useLocation();
  const { maleCandidate, femaleCandidate,group_no } = location.state||null;

  // Scoring Categories
  const categories = ["Catwalk", "Confidence", "Performance", "Q & A"];

  // State to hold scores (e.g., { male: { Catwalk: 5 }, female: { Catwalk: 8 } })
  const [scores, setScores] = useState({
    male: { Catwalk: 0, Confidence: 0, Performance: 0, "Q & A": 0 },
    female: { Catwalk: 0, Confidence: 0, Performance: 0, "Q & A": 0 }
  });

  const handleScoreChange = (gender: 'male' | 'female', category: string, value: number) => {
    setScores(prev => ({
      ...prev,
      [gender]: { ...prev[gender], [category]: value }
    }));
  };

  if (!maleCandidate) return <div className="bg-[#050505] h-screen text-[#D4AF37] p-10">No Royal found.</div>;

  return (
    <div className="min-h-screen bg-[#050505] text-[#D4AF37] font-serif pb-20">
      
      {/* --- MINIMAL STICKY HEADER --- */}
      <header className="sticky top-0 z-50 bg-[#0a0a0a]/90 backdrop-blur-md p-4 border-b border-[#D4AF37]/20 flex justify-between items-center">
        <button onClick={() => navigate(-1)} className="text-[10px] uppercase tracking-widest text-[#D4AF37]/70">
          ← Back
        </button>
        <h1 className="text-sm font-bold tracking-[0.2em] uppercase ">Group {group_no}</h1>
        <div className="w-10"></div> {/* Spacer */}
      </header>

      <main className="px-4 mt-6 space-y-12">
        
        {/* --- MALE CANDIDATE SECTION --- */}
        <section className="space-y-6">
          <div className="flex items-center gap-4 border-l-2 border-[#D4AF37] pl-4">
            <img src={maleCandidate.photo_url} className="w-20 h-20 rounded-full object-cover border-2 border-[#D4AF37]" />
            <div>
              <span className="text-[10px] uppercase text-[#D4AF37]/50 tracking-tighter">King Candidate</span>
              <h2 className="text-xl text-white tracking-widest uppercase">{maleCandidate.name}</h2>
            </div>
          </div>

          <div className="bg-[#111] p-6 rounded-2xl border border-[#D4AF37]/10 space-y-8">
            {categories.map(cat => (
              <ScoreSlider 
                key={cat} 
                label={cat} 
                value={scores.male[cat as keyof typeof scores.male]} 
                onChange={(val) => handleScoreChange('male', cat, val)} 
              />
            ))}
          </div>
        </section>

        {/* --- FEMALE CANDIDATE SECTION --- */}
        <section className="space-y-6">
          <div className="flex items-center gap-4 border-r-2 border-[#D4AF37] pr-4 text-right justify-end">
             <div>
              <span className="text-[10px] uppercase text-[#D4AF37]/50 tracking-tighter">Queen Candidate</span>
              <h2 className="text-xl text-white tracking-widest uppercase">{femaleCandidate.name}</h2>
            </div>
            <img src={femaleCandidate.photo_url} className="w-20 h-20 rounded-full object-cover border-2 border-[#D4AF37]" />
          </div>

          <div className="bg-[#111] p-6 rounded-2xl border border-[#D4AF37]/10 space-y-8">
            {categories.map(cat => (
              <ScoreSlider 
                key={cat} 
                label={cat} 
                value={scores.female[cat as keyof typeof scores.female]} 
                onChange={(val) => handleScoreChange('female', cat, val)} 
              />
            ))}
          </div>
        </section>

        {/* --- SUBMIT BUTTON --- */}
        <button className="w-full py-5 rounded-xl bg-linear-to-r from-[#BF953F] via-[#FCF6BA] to-[#B38728] text-black font-black uppercase tracking-[0.3em] text-xs shadow-[0_10px_30px_rgba(212,175,55,0.2)]">
          Seal Scores
        </button>
      </main>
    </div>
  );
};

/* --- SLIDER COMPONENT --- */
const ScoreSlider = ({ label, value, onChange }: { label: string, value: number, onChange: (v: number) => void }) => (
  <div className="space-y-3">
    <div className="flex justify-between items-center">
      <label className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37]/80">{label}</label>
      <span className="text-white font-bold text-lg">{value}</span>
    </div>
    <input 
      type="range" min="0" max="10" step="1"
      value={value}
      onChange={(e) => onChange(parseInt(e.target.value))}
      className="w-full h-1 bg-[#222] rounded-lg appearance-none cursor-pointer accent-[#D4AF37]"
    />
  </div>
);

export default DetailVoting;