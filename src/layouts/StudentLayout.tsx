import { Outlet } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

function StudentLayout() {
  const {signOut}=useAuth();
  return (
    <div className="realtive">
      <div>
        <button onClick={()=>signOut()} className="fixed top-10 right-1 flex items-center gap-2 px-5 py-2 bg-[#547bb4] hover:bg-[#1a2e4d] text-white text-[11px] font-bold tracking-widest rounded-xl shadow-md transition-all duration-300 active:scale-95 uppercase border border-white/10">
         
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
            />
          </svg>
        </button>
      </div>
      <Outlet />
    </div>
  );
}

export default StudentLayout;
