import { useState } from "react";
import { useSettings } from "../../../hooks/useSettings";


const VotingController = () => {
  const { settings, isLoading, startVoting, stopVoting, toggleLock, isUpdating } = useSettings();
  const [showEndConfirm, setShowEndConfirm] = useState(false);

  if (isLoading || !settings) {
    return (
      <div className="w-full h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const isLive = settings.is_active && !settings.has_ended;
  const isLocked = settings.voting_locked;

  return (
    <div className="w-full min-h-screen bg-[#F8FAFC] p-10 font-sans">
      {/* Page Header */}
      <div className="max-w-6xl mx-auto mb-16">
        <h1 className="text-5xl font-black text-slate-900 tracking-tight mb-2">
          Voting Control
        </h1>
        <div className="flex items-center gap-3">
          <span className={`relative flex h-3 w-3`}>
            {isLive && !isLocked && (
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            )}
            <span className={`relative inline-flex rounded-full h-3 w-3 ${isLocked ? 'bg-orange-500' : isLive ? 'bg-green-500' : 'bg-slate-300'}`}></span>
          </span>
          <p className="text-slate-500 font-bold text-sm uppercase tracking-[0.2em]">
            {isLocked ? "System Locked" : isLive ? "Gate Open / Live" : "Session Terminated"}
          </p>
        </div>
      </div>

      {/* Main Controls */}
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12 py-10">
        
        {/* START BUTTON */}
        <div className="flex flex-col items-center gap-6">
          <button 
            onClick={startVoting}
            disabled={isLive && !isLocked || isUpdating}
            className={`w-44 h-44 rounded-full flex items-center justify-center text-center text-sm font-black transition-all duration-300 border-12 shadow-2xl active:scale-95
              ${isLive && !isLocked 
                ? "bg-slate-100 border-slate-200 text-slate-300 shadow-none grayscale cursor-not-allowed" 
                : "bg-white border-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white hover:border-blue-100 shadow-blue-100"}`}
          >
            START <br/> VOTING
          </button>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Open Session</p>
        </div>

        {/* PAUSE BUTTON */}
        <div className="flex flex-col items-center gap-6">
          <button 
            onClick={() => toggleLock(isLocked)}
            disabled={isUpdating}
            className={`w-44 h-44 rounded-full flex items-center justify-center text-center text-sm font-black transition-all duration-300 border-12 shadow-2xl active:scale-95
              ${isLocked 
                ? "bg-orange-500 border-orange-100 text-white shadow-orange-200" 
                : "bg-white border-orange-50 text-orange-500 hover:bg-orange-500 hover:text-white hover:border-orange-100 shadow-orange-100"}`}
          >
            {isLocked ? "RESUME" : "PAUSE"}
          </button>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Master Lock</p>
        </div>

        {/* END BUTTON */}
        <div className="flex flex-col items-center gap-6">
          <button 
            onClick={() => setShowEndConfirm(true)}
            disabled={(settings.has_ended && !settings.is_active) || isUpdating}
            className={`w-44 h-44 rounded-full flex items-center justify-center text-center text-sm font-black transition-all duration-300 border-12 shadow-2xl active:scale-95
              ${(settings.has_ended && !settings.is_active)
                ? "bg-slate-100 border-slate-200 text-slate-300 shadow-none grayscale cursor-not-allowed"
                : "bg-white border-red-50 text-red-600 hover:bg-red-600 hover:text-white hover:border-red-100 shadow-red-100"}`}
          >
            END <br/> VOTING
          </button>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Close Gate</p>
        </div>
      </div>

      {/* Confirmation Modal */}
      {showEndConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-6">
          <div className="bg-white rounded-4xl p-10 max-w-sm w-full shadow-2xl text-center">
            <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl">⚠️</div>
            <h3 className="text-2xl font-black text-slate-900 mb-2">Are you sure?</h3>
            <p className="text-slate-500 mb-8 font-medium">Ending the voting will lock the system and prepare results. This action is usually final.</p>
            <div className="flex gap-4">
              <button onClick={() => setShowEndConfirm(false)} className="flex-1 py-4 bg-slate-100 text-slate-600 rounded-2xl font-bold">Cancel</button>
              <button 
                onClick={() => { stopVoting(); setShowEndConfirm(false); }} 
                className="flex-1 py-4 bg-red-600 text-white rounded-2xl font-bold shadow-lg shadow-red-200"
              >
                Yes, End
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default VotingController;