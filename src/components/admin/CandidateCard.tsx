type CandidateCardProps = {
  id?: string;
  name?: string;
  photoUrl?: string;
};

function CandidateCard({ name, photoUrl }: CandidateCardProps) {
 
  return (
    <div className="w-full grid grid-cols-4 items-center bg-blue-50 border border-gray-200 rounded-xl px-6 py-2 shadow-sm font-sans cursor-pointer">
      {/* Photo */}
      <div className="flex justify-center">
        <img
          src={photoUrl}
          alt={name}
          className="w-20 h-20 rounded-full object-cover bg-gray-400"
        />
      </div>

      {/* Name & Age */}
      <div className="flex flex-col justify-center">
        <h1 className="font-semibold text-gray-800 text-lg leading-snug">
          {name}
        </h1>
      </div>
    </div>
  );
}

export default CandidateCard;
