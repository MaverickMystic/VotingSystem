import logo from "../../assets/nspu.png";
import bg from "../../assets/simple_blue_bg.jpg";
import king from "../../assets/malecrown.png";
import couple from "../../assets/couple.png"; // New import
import queen from "../../assets/female_crown.png";
import { useNavigate } from "react-router-dom";

const StudentDashboard = () => {
  const navigate = useNavigate();

  const navigatetoKingorQueen = (path: string) => {
    navigate(path);
  };

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center bg-cover bg-center overflow-hidden"
      // FIXED: Added backticks and ${} for the template literal
      style={{ backgroundImage: `url(${bg})` }}
    >
      <div className="w-full max-w-sm min-h-screen flex flex-col items-center justify-between py-6 px-4">
        
        {/* --- Logo & Welcome Text --- */}
        <div className="flex flex-col items-center gap-2">
          <img src={logo} className="w-20 h-20" alt="NSPU Logo" />
          <p className="font-bold text-xl text-center" style={{ color: "#9AB1D2" }}>
            2025 – 2026 Fresher Welcome
          </p>
        </div>

        {/* --- Voting Section --- */}
        <div className="flex flex-col items-center gap-6 w-full">
          
          {/* KING */}
          <div className="flex flex-col items-center">
            <img src={king} alt="King" className="h-58 object-contain" />
            <button 
              onClick={() => navigatetoKingorQueen("king-selections")}
              className="-mt-4 px-6 h-10 rounded-full text-white font-bold"
              style={{ backgroundColor: "#9AB1D2" }}
            >
              Tap to Vote KING
            </button>
          </div>

          {/* QUEEN */}
          <div className="flex flex-col items-center">
            <img src={queen} alt="Queen" className="h-52 object-contain" />
            <button 
              onClick={() => navigatetoKingorQueen("queen-selections")}
              className="mt-3 px-6 h-10 rounded-full text-white font-bold"
              style={{ backgroundColor: "#9AB1D2" }}
            >
              Tap to Vote QUEEN
            </button>
          </div>

          {/* BEST COUPLE */}
          <div className="flex flex-col items-center">
            <img src={couple} alt="Best Couple" className="h-52 object-contain" />
            <button 
              // FIXED: Changed path from "queen-selections" to "couple-selections"
              onClick={() => navigatetoKingorQueen("best-couple")}
              className="mt-3 px-6 h-10 rounded-full text-white font-bold"
              style={{ backgroundColor: "#9AB1D2" }}
            >
              Vote For BEST COUPLE
            </button>
          </div>
        </div>

        {/* --- Bottom Spacer --- */}
        <div className="h-6" />
      </div>
    </div>
  );
};

export default StudentDashboard;