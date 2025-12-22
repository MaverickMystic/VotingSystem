import React from "react";

type CandidateCardProps = {
  id?: string;
  photoUrl?: string;
  name?: string;
  group?:number;
  border?: string;
  gender?: string;
  onVoteClick: () => void;
};

const CandidateCard = React.memo(
  ({
    photoUrl,
    name,
    group,
    border,
    gender,

    onVoteClick,
  }: CandidateCardProps) => {
    return (
      <div className="flex flex-col  justify-center w-full">
        <div className="flex justify-center items-center ">
          <div className="relative w-100 h-110">
            {/* PHOTO (under) */}
            <img
              src={photoUrl}
              alt="Student"
              className="absolute inset-0 mt-7 m-auto w-70 h-90 object-cover rounded-[80%/80%] z-10"
            />

            {/* BORDER (over) */}
            <div
              className="absolute -mt-10 inset-0 bg-no-repeat bg-center bg-cover z-20 pointer-events-none"
              style={{ backgroundImage: `url(${border})` }}
            />
          </div>
        </div>
        <div className="w-full flex justify-center  items-center">
          <div
            className={`rounded-4xl w-15 h-15 flex justify-center text-center items-center border-white ${
              gender === "male" ? "text-[#4F6F99]" : "text-[#C48BA3]"
            } font-extrabold text-4xl bg-blue-100  border`}
          >
            {group}
          </div>
        </div>
        <div
          className={`text-lg font-extrabold text-center mt-4 ${
            gender === "male" ? "text-[#4F6F99]" : "text-[#C48BA3]"
          }`}
        >
          {name}
        </div>

        {/* Department */}
   

        {/* Vote button */}
        <div className="flex justify-center mt-6">
          <button
            onClick={onVoteClick}
            className="border px-8 py-2 rounded-full bg-gray-200 font-bold"
            style={{ color: gender === "male" ? "#4F6F99" : "#C48BA3" }}
          >
            Vote
          </button>
        </div>
      </div>
    );
  }
);

export default CandidateCard;
