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

const ChevronLeft = () => <span className="text-xl font-bold">&lt;</span>;
const ChevronRight = () => <span className="text-xl font-bold">&gt;</span>;

type Candidate = {
  id: string;
  name: string;
  gender: string;
  photo_url: string;
};

const Selection = () => {
  const [gender, setGender] = useState<string>("");
  const [fade, setFade] = useState(true); // For fade animation
  const location = useLocation();
  const currentPath = location.pathname;
  const path = currentPath.split("/").pop();

  useEffect(() => {
    if (path === "king-selections") {
      setGender("male");
    } else if (path === "queen-selections") {
      setGender("female");
    }
  }, [path]);

  const { data, isLoading } = useCandidateWithGender(
    gender
  ) as { data: Candidate[] | undefined; isLoading: boolean };
  const candidates = data ?? [];

  // Preload images
  useEffect(() => {
    if (!candidates.length) return;

    candidates.forEach(({ photo_url }) => {
      const img = new Image();
      img.src = photo_url;
    });
  }, [candidates]);

  const [index, setIndex] = useState(0);

  useEffect(() => {
    setIndex(0);
  }, [candidates.length]);

  const transitionDuration = 300; 

  const changeIndex = (newIndex: number) => {
    setFade(false); // Start fade-out

    setTimeout(() => {
      setIndex(newIndex);
      setFade(true); // Fade-in
    }, transitionDuration);
  };

  const next = () => {
    if (!candidates.length) return;
    changeIndex((index + 1) % candidates.length);
  };

  const prev = () => {
    if (!candidates.length) return;
    changeIndex(index === 0 ? candidates.length - 1 : index - 1);
  };

  if (isLoading) {
    return <p>Loading...</p>;
  }
  if (!candidates.length) {
    return <p>No candidates available</p>;
  }

  const candidate = candidates[index];

  return (
    <div className="w-full flex items-center justify-center">
      <div
        className="min-h-screen max-w-150 w-full flex justify-center bg-fixed bg-center"
        style={{ backgroundImage: `url(${gender === "male" ? kingbg : queenbg})` }}
      >
        <div className="w-full max-w-sm flex flex-col items-center py-5 px-4 relative">
          {/* Crown */}
          <img
            src={gender === "male" ? kingcrown : queencrown}
            className="w-24 h-24 mb-2"
            alt="King Crown"
          />

          {/* Title */}
          <div className="text-center mb-3">
            <h1
              className={`text-2xl font-bold ${
                gender === "male" ? "text-[#4F6F99]" : "text-[#C85F8A]"
              }`}
            >
              {gender === "male" ? "King Selections" : "Queen Selections"}
            </h1>
            <p className="text-xs text-gray-500">Review candidates and cast your vote</p>
          </div>

          {/* Candidate Card with fade animation */}
          <div
            style={{
              opacity: fade ? 1 : 0,
              transition: `opacity ${transitionDuration}ms ease-in-out`,
              width: "100%",
              display: "flex",
              justifyContent: "center",
            }}
          >
            <CandidateCard
              photoUrl={candidate.photo_url}
              border={gender === "male" ? kingborder : queenborder}
              name={candidate.name}
              gender={candidate.gender}
            />
          </div>

          {/* Carousel Buttons */}
          <div className="flex justify-between w-full px-10 absolute bottom-20 mb-3">
            <button
              onClick={prev}
              className="w-11 h-11 rounded-full flex items-center justify-center text-white shadow-md hover:scale-105 transition"
              style={{ backgroundColor: gender === "male" ? "#4A6FA5" : "#B0486E" }}
            >
              <ChevronLeft />
            </button>

            <button
              onClick={next}
              className="w-11 h-11 rounded-full flex items-center justify-center text-white shadow-md hover:scale-105 transition"
              style={{ backgroundColor: gender === "male" ? "#4A6FA5" : "#B0486E" }}
            >
              <ChevronRight />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Selection;
