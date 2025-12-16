type CandidateCardProps = {
  id?: string;
  name?: string;
  email?: string;
  age?: number;
  height?: number;
  photoUrl?: string;
};

function CandidateCard({ name, age, height, photoUrl }: CandidateCardProps) {
  const feet = Math.floor(Number(height));
  const inches = Math.round((Number(height) - feet) * 10);

  return (
    <div className="w-full grid grid-cols-4 items-center bg-blue-50 border border-gray-200 rounded-xl px-6 py-3 shadow-sm font-sans cursor-pointer">
      {/* Photo */}
      <div className="flex justify-center">
        <img
          src={photoUrl}
          alt={name}
          className="w-16 h-16 rounded-full object-cover"
        />
      </div>

      {/* Name & Age */}
      <div className="flex flex-col justify-center">
        <h1 className="font-semibold text-gray-800 text-lg leading-snug">
          {name}
        </h1>
      </div>

      <div className="flex  items-end justify-center text-blue-400 text-sm font-semibold">
      
          <span>Age:</span>
          <span>{age}</span>
      
      </div>
      {/* Height */}
      <div className="flex  items-end justify-center text-blue-400 text-sm font-semibold">
        <span>Height:</span>
        <span>
          {feet}'{inches}"
        </span>
      </div>
    </div>
  );
}

export default CandidateCard;
