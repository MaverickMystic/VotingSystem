import React from "react";

interface ConfirmVoteProps {
  candidateName: string;
  onClose: () => void;
  onConfirm: () => void;
  isSubmitting: boolean;
}

const ConfirmVote: React.FC<ConfirmVoteProps> = ({
  candidateName,
  onClose,
  onConfirm,
  isSubmitting,
}) => {
  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm">
      <div className="bg-white rounded-[2.5rem] p-8 text-center max-w-xs w-full shadow-2xl animate-in fade-in zoom-in duration-300">
        <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-2xl">🗳️</span>
        </div>
        
        <h2 className="text-xl font-bold text-gray-800 mb-1">Confirm Vote</h2>
        <p className="text-gray-500 text-sm mb-6">
          Cast your vote for <br />
          <span className="font-bold text-[#4A6FA5] text-lg">"{candidateName}"</span>?
        </p>

        <div className="flex flex-col gap-2">
          <button
            onClick={onConfirm}
            disabled={isSubmitting}
            className="w-full py-4 rounded-2xl font-bold text-white shadow-lg bg-[#4A6FA5] active:scale-95 transition disabled:bg-gray-400"
          >
            {isSubmitting ? "Processing..." : "Confirm Vote"}
          </button>
          
          <button
            onClick={onClose}
            className="w-full py-2 text-gray-400 text-sm font-semibold"
          >
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmVote;