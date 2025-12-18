import { Outlet } from "react-router-dom";

function TeacherLayout() {
      
  return (
   <div className="w-full h-screen">
   <Outlet/>
   </div>
  )
}

export default TeacherLayout