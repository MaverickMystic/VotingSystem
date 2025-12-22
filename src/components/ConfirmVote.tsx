
type ConfirmVoteProps = {
  candidateName: string;
  gender: string;
  onClose: () => void;
  onConfirm: () => void;
  isSubmitting?: boolean;
};

const ConfirmVote = ({
  candidateName,
  gender,
  onClose,
  onConfirm,
  isSubmitting,
}: ConfirmVoteProps) => {
  const isMale = gender === "male";
  
  const theme = isMale 
    ? {
        accent: "#4F6F99",
        border: "border-blue-200/50",
        shadow: "shadow-blue-500/20",
        btn: "bg-[#4F6F99]",
        cancelBtn: "text-blue-400 hover:bg-blue-50"
      }
    : {
        accent: "#C48BA3",
        border: "border-pink-200/50",
        shadow: "shadow-pink-500/20",
        btn: "bg-[#C48BA3]",
        cancelBtn: "text-pink-400 hover:bg-pink-50"
      };

  return (
    <div className="fixed inset-0 z-150 flex items-center justify-center p-4 bg-white/10 backdrop-blur-md animate-in fade-in zoom-in-95 duration-300">
      {/* Dynamic Background Glow */}
      <div className={`absolute w-72 h-72 rounded-full blur-[120px] opacity-40 ${isMale ? 'bg-blue-400' : 'bg-pink-400'}`} />

      <div className={`relative w-full max-w-sm rounded-[2.5rem] border ${theme.border} bg-white/90 p-8 shadow-[0_20px_60px_rgba(0,0,0,0.1)] ${theme.shadow} backdrop-blur-2xl text-center`}>
        
        <h2 className="text-[10px] uppercase tracking-[0.4em] text-gray-400 font-black mb-4">
          Final Selection
        </h2>
      
        <h1 className={`text-3xl font-black mb-10 tracking-tight leading-tight ${isMale ? 'text-[#4F6F99]' : 'text-[#C48BA3]'}`}>
          {candidateName}
        </h1>

        {/* Side by Side Buttons */}
        <div className="flex flex-row gap-3">
          <button
            disabled={isSubmitting}
            onClick={onClose}
            className={`flex-1  py-4 rounded-2xl font-bold text-sm transition-all duration-200 border border-gray-500 ${theme.cancelBtn} disabled:opacity-50`}
          >
            Cancel
          </button>

          <button
            disabled={isSubmitting}
            onClick={onConfirm}
            className={`flex-2 py-4 rounded-2xl ${theme.btn} text-white font-bold text-sm shadow-lg hover:scale-[1.02] active:scale-95 transition-all duration-200 disabled:opacity-50`}
          >
            {isSubmitting ? "Wait..." : "Confirm"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmVote;