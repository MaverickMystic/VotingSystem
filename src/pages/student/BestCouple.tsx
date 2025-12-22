import { useEffect, useState } from "react";
import { useAuth } from "../../hooks/useAuth";
import { useSettings } from "../../hooks/useSettings";
import { StatusCard } from "../../components/StatusCard";
import couplelogo from "../../assets/couple.png";
import { useGroups } from "../../hooks/useGroup";
import couplebg from "../../assets/simple_blue_bg.jpg";
import { BiChevronLeft, BiChevronRight } from "react-icons/bi";
import ConfirmVote from "../../components/ConfirmGroup";
const BestCouple = () => {
  const { profile } = useAuth();
  const { refetch: refreshSettings, settings } = useSettings();
  const { groups, isLoading, castVote } = useGroups();

  const [index, setIndex] = useState(0);
  const [fade, setFade] = useState(true);
  const [showConfirm, setShowConfirm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<"voted" | "locked" | "not_started" | null>(null);
  const [showStatusCard, setShowStatusCard] = useState(false);
useEffect(() => {
    if (profile?.has_couplevote) setStatus("voted");
  }, [profile]);
  
const handleVoteAttempt = async () => {
  setIsSubmitting(true);
  setShowStatusCard(false);
  try {
    const { data: latestSettings } = await refreshSettings();

   if (!latestSettings?.is_active) {
        setStatus("not_started");
        setShowStatusCard(true); 
        return;
      }
      if (latestSettings?.voting_locked || latestSettings?.has_ended) {
        setStatus("locked");
        setShowStatusCard(true); 
        return;
      }
      if (profile?.has_couplevote) {
        setStatus("voted");
        setShowStatusCard(true); 
        return;
      }

    setShowConfirm(true); 
  } catch (err) {
    alert("Could not verify server status. Please check your connection.");
  } finally {
    setIsSubmitting(false);
  }
};


const handleFinalVote = async () => {
  if (!currentGroup?.id || !profile?.id) return;
  
  setIsSubmitting(true);
  try {
    const result = await castVote(currentGroup.id, profile.id); 
    
    if (result.success) {
      setStatus("voted");
      setShowConfirm(false);
      
      await refreshSettings();
    } else {
      alert(result.message || "Vote failed.");
    }
  } catch (err) {
    alert("An error occurred while submitting your vote.");
  } finally {
    setIsSubmitting(false);
  }
};

  const handleNext = () => {
    setFade(false);
    setTimeout(() => {
      setIndex((prev) => (prev + 1) % groups.length);
      setFade(true);
    }, 200);
  };

  const handlePrevious = () => {
    setFade(false);
    setTimeout(() => {
      setIndex((prev) => (prev === 0 ? groups.length - 1 : prev - 1));
      setFade(true);
    }, 200);
  };


  if (isLoading) return (
    <div className="h-screen flex flex-col items-center justify-center bg-slate-50">
      <div className="w-12 h-12 border-4 border-[#4A6FA5] border-t-transparent rounded-full animate-spin mb-4" />
      <p className="text-[#4A6FA5] font-bold animate-pulse">Loading Candidates...</p>
    </div>
  );

  const currentGroup = groups[index];

  return (
    <div className="flex w-full justify-center min-h-screen bg-repeat relative" style={{ backgroundImage: `url(${couplebg})` }}>
      <div className="w-full max-w-lg px-4 flex flex-col items-center py-8">
        
        {/* Top Status Banner */}
        {showStatusCard && status && (
          <div className="fixed top-10 left-0 right-0 z-50 flex justify-center px-6 animate-in slide-in-from-top-4 duration-300">
             <div className="relative group">
                <StatusCard type={status} />
                <button 
                  onClick={() => setShowStatusCard(false)}
                  className="absolute -top-2 -right-2 bg-slate-800 text-white w-6 h-6 rounded-full text-[10px] flex items-center justify-center border-2 border-white shadow-lg"
                >
                  ✕
                </button>
             </div>
          </div>
        )}

        <img src={couplelogo} className="w-24 h-24 mb-2 object-contain" alt="Logo" />
        <h1 className="text-3xl font-black text-[#3F6FA6] mb-8 tracking-tight">Best Couple</h1>

        {/* Carousel Photo Container */}
        <div className="relative w-full flex justify-center items-center mb-8">
            <div className={`transition-opacity duration-300 w-full flex justify-center ${fade ? 'opacity-100' : 'opacity-0'}`}>
                <div className="bg-white rounded-4xl shadow-2xl overflow-hidden border-4 border-[#4A6FA5] w-64 h-96">
                    <img 
                      key={currentGroup?.id}
                      src={currentGroup?.group_photo} 
                      className="h-full w-full object-cover" 
                      alt={currentGroup?.group_name} 
                    />
                </div>
            </div>

            {/* Navigation Buttons */}
            <button 
              onClick={handlePrevious} 
              className="absolute left-2 bg-[#4A6FA5] w-12 h-12 rounded-full text-white shadow-lg active:scale-90 transition flex items-center justify-center"
            >
              <BiChevronLeft />
            </button>
            <button 
              onClick={handleNext} 
              className="absolute right-2 bg-[#4A6FA5] w-12 h-12 rounded-full text-white shadow-lg active:scale-90 transition flex items-center justify-center"
            >
              <BiChevronRight />
            </button>
        </div>

        {/* Candidate Info and Vote Action */}
        <div className="text-center w-full">
          <h2 className="text-2xl font-black text-[#4A6FA5] mb-6 drop-shadow-sm">
            {currentGroup?.group_name}
          </h2>
          
          <button 
            disabled={status === "voted" || isSubmitting}
  onClick={handleVoteAttempt}
            className={`px-14 py-4 rounded-full font-bold text-xl shadow-xl transition-all active:scale-95
              ${status 
                ? "bg-gray-200 text-gray-400 cursor-not-allowed border-none shadow-none" 
                : "bg-white border-2 border-[#4A6FA5] text-[#4A6FA5] hover:bg-[#4A6FA5] hover:text-white"}`}
          >
            {status === "voted" ? "Successfully Voted" : "Vote Now"}
          </button>
        </div>

        {/* Modal Overlay */}
       {showConfirm && (
  <ConfirmVote
    candidateName={currentGroup?.group_name} 
    onClose={() => setShowConfirm(false)} 
    onConfirm={handleFinalVote} // CALL THE FINAL VOTE, NOT ATTEMPT
    isSubmitting={isSubmitting}
  />
)}
      </div>
    </div>
  );
};

export default BestCouple;