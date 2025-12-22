import kingcrown from "../../assets/malecrown.png";
import kingbg from "../../assets/simple_blue_bg.jpg";
import queenbg from "../../assets/simple_pink_bg.jpg";
import kingborder from "../../assets/border.png";
import queenborder from "../../assets/female_border.png";
import queencrown from "../../assets/female_crown.png";
import CandidateCard from "../../components/CandidateCard";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { useCandidateWithGender } from "../../hooks/useCandidateWithGender";
import { useAuth } from "../../hooks/useAuth";
import ConfirmVote from "../../components/confirmVote";
import { useVoteMutation } from "../../hooks/useVote";
import { useSettings } from "../../hooks/useSettings";

const ChevronLeft = () => <span className="text-xl font-bold">&lt;</span>;
const ChevronRight = () => <span className="text-xl font-bold">&gt;</span>;

type Candidate = {
  id: string;
  name: string;
  gender: string;
  photo_url: string;
};

const Selection = () => {
  const { mutate: sendVote, isPending } = useVoteMutation();
  const { profile, loading: authLoading } = useAuth();
  const { isLoading: settingsLoading, refetch: refreshSettings } = useSettings();
  
  const [gender, setGender] = useState<string>("");
  const [fade, setFade] = useState(true); 
  const [index, setIndex] = useState(0);
  const [showConfirm, setShowConfirm] = useState(false);
  const [alreadyVotedError, setAlreadyVotedError] = useState(false);
  const [errorType, setErrorType] = useState<"voted" | "locked">("voted");

  const location = useLocation();
  const path = location.pathname.split("/").pop();

  // Determine gender from URL
  useEffect(() => {
    if (path === "king-selections") setGender("male");
    else if (path === "queen-selections") setGender("female");
  }, [path]);

  const { data, isLoading: dataLoading } = useCandidateWithGender(gender) as { 
    data: Candidate[] | undefined; 
    isLoading: boolean 
  };
  
  const candidates = data ?? [];

  // Preload images
  useEffect(() => {
    if (!candidates.length) return;
    candidates.forEach(({ photo_url }) => {
      const img = new Image();
      img.src = photo_url;
    });
  }, [candidates]);

  useEffect(() => { setIndex(0); }, [candidates.length]);

  /**
   * JUST-IN-TIME VALIDATION
   * Triggered when clicking "Vote" on the CandidateCard
   */
  const handleVoteAttempt = async () => {
    if (!profile) return;

    // 1. Fetch fresh settings immediately from DB
    const { data: latestSettings } = await refreshSettings();
    
    // 2. Check System Status (Pause/End)
    const isSystemLocked = latestSettings?.voting_locked || !latestSettings?.is_active || latestSettings?.has_ended;
    
    // 3. Check User Status
    const userId = profile.id;
    const dbVoted = gender === "male" ? profile.has_votemale : profile.has_votefemale;
    const localVoted = localStorage.getItem(`voted_${gender}_${userId}`) === "true";

    if (isSystemLocked) {
      setErrorType("locked");
      setAlreadyVotedError(true);
    } else if (dbVoted || localVoted) {
      setErrorType("voted");
      setAlreadyVotedError(true);
    } else {
      setShowConfirm(true);
    }
  };

  const handleFinalVote = async () => {
    if (!profile || !candidates[index]) return;

    sendVote({ 
      studentId: profile.id, 
      candidateId: candidates[index].id, 
      gender: gender 
    }, {
      onSuccess: () => {
        setShowConfirm(false);
        // localStorage is handled inside useVoteMutation onSuccess
      },
      onError: (error: any) => {
        if (error.message.includes("policy")) {
          // If RLS fails, double check if it was a lock or a double vote
          setAlreadyVotedError(true);
        }
        setShowConfirm(false);
      }
    });
  };

  // Pagination Logic
  const changeIndex = (newIndex: number) => {
    setFade(false); 
    setTimeout(() => {
      setIndex(newIndex);
      setFade(true); 
    }, 300);
  };

  const next = () => candidates.length && changeIndex((index + 1) % candidates.length);
  const prev = () => candidates.length && changeIndex(index === 0 ? candidates.length - 1 : index - 1);

  if (authLoading || dataLoading || settingsLoading) {
    return <div className="min-h-screen flex items-center justify-center text-white font-bold">Loading...</div>;
  }

  if (!candidates.length) {
    return <div className="min-h-screen flex items-center justify-center text-white">No candidates available</div>;
  }

  const candidate = candidates[index];

  return (
    <div className="w-full flex items-center justify-center">
      <div
        className="min-h-screen max-w-150 w-full flex justify-center bg-fixed bg-center relative"
        style={{ backgroundImage: `url(${gender === "male" ? kingbg : queenbg})` }}
      >
        <div className="w-full max-w-sm flex flex-col items-center py-5 px-4 relative">
          <img
            src={gender === "male" ? kingcrown : queencrown}
            className="w-24 h-24 mb-2"
            alt="Crown"
          />

          <div className="text-center mb-3">
            <h1 className={`text-2xl font-bold ${gender === "male" ? "text-[#4F6F99]" : "text-[#C85F8A]"}`}>
              {gender === "male" ? "King Selections" : "Queen Selections"}
            </h1>
            <p className="text-xs text-gray-500 font-medium tracking-tight">Select your choice and cast your vote</p>
          </div>

          <div className="w-full flex justify-center" style={{ opacity: fade ? 1 : 0, transition: `opacity 300ms ease-in-out` }}>
            <CandidateCard
              photoUrl={candidate.photo_url}
              border={gender === "male" ? kingborder : queenborder}
              name={candidate.name}
              gender={gender}
              onVoteClick={handleVoteAttempt} // Updated handler
            />
          </div>

          <div className="flex justify-between w-full px-10 absolute bottom-20">
            <button onClick={prev} className="w-11 h-11 rounded-full flex items-center justify-center text-white shadow-md active:scale-90 transition" style={{ backgroundColor: gender === "male" ? "#4A6FA5" : "#B0486E" }}><ChevronLeft /></button>
            <button onClick={next} className="w-11 h-11 rounded-full flex items-center justify-center text-white shadow-md active:scale-90 transition" style={{ backgroundColor: gender === "male" ? "#4A6FA5" : "#B0486E" }}><ChevronRight /></button>
          </div>
        </div>

        {/* DYNAMIC ERROR MODAL */}
        {alreadyVotedError && (
          <div className="fixed inset-0 z-200 flex items-center justify-center p-6 bg-black/70 backdrop-blur-md">
            <div className="bg-white rounded-[2.5rem] p-8 text-center max-w-xs shadow-2xl border-4 border-slate-100">
              <div className="text-4xl mb-4">{errorType === "locked" ? "🔒" : "🚫"}</div>
              <h2 className={`text-xl font-bold mb-2 ${errorType === "locked" ? "text-orange-600" : "text-red-600"}`}>
                {errorType === "locked" ? "Voting Paused" : "Access Denied"}
              </h2>
              <p className="text-gray-500 text-sm mb-6 leading-relaxed">
                {errorType === "locked" 
                  ? "The voting system has been temporarily locked by the administrator. Please wait for the resume." 
                  : "Our records show you have already cast your vote for this category."}
              </p>
              <button 
                onClick={() => setAlreadyVotedError(false)}
                className="w-full py-3 bg-gray-900 text-white rounded-2xl font-bold shadow-lg active:scale-95 transition"
              >
                Close
              </button>
            </div>
          </div>
        )}

        {showConfirm && (
          <ConfirmVote
            candidateName={candidate.name}
            gender={gender}
            onClose={() => setShowConfirm(false)}
            onConfirm={handleFinalVote}
            isSubmitting={isPending}
          />
        )}
      </div>
    </div>
  );
};

export default Selection;