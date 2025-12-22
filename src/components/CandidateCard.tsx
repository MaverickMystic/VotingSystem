import React from "react";

type CandidateCardProps = {
  id?: string;
  photoUrl?: string;
  name?: string;
  department?: string;
  border?: string;
  gender?: string;
  onVoteClick: () => void;
};

const CandidateCard = React.memo(
  ({ photoUrl, name, department, border, gender ,onVoteClick}: CandidateCardProps) => {
    
    return (
      <div className="flex flex-col items-center">
        {/* Photo Frame */}
        <div className="flex justify-center">
          <div
            className="relative w-92 h-92"
            style={{
              backgroundImage: `url(${border})`, // your SVG frame
              backgroundRepeat: "no-repeat",
              backgroundPosition: "center",
              width: "330px",
              backgroundSize: "cover",
              height: "430px",
            }}
          >
            {/* Student photo inside */}
            <img
              src={photoUrl}
              alt="Student"
              className="absolute top-1/2 left-1/2 w-53 pr-1 h-80 object-cover rounded-[60%/60%] -translate-x-1/2 -translate-y-1/2"
            />
          </div>
        </div>

        {/* Name */}
        <div
          className={`px-3 py-0 rounded-full text-lg font-extrabold text-center mt-4 ${
            gender === "male" ? "text-[#4F6F99]" : "text-[#C48BA3]"
          }`}
        >
          {name}
        </div>

        {/* Department */}
        <p
          className={`text-sm font-semibold text-center px-4 ${
            gender === "male" ? "text-[#4F6F99]" : "text-[#C48BA3]"
          }`}
        >
          {department}
        </p>
        <div className="w-full flex items-center justify-center mt-6 ">
          <button
           onClick={onVoteClick}
            className="border px-8 py-2 rounded-full bg-gray-200"
            style={{ borderColor: "#4F6F99" }}
          >
            <h1
              style={{ color: gender === "male" ? "#4F6F99" : "#C48BA3" }}
              className=" font-bold"
            >
              Vote
            </h1>
          </button>
        </div>
      </div>
    );
  }
);

export default CandidateCard;
