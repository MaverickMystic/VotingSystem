import { Outlet } from "react-router-dom"
import SideBar from "../components/admin/SideBar"


function AdminLayout() {
  return (
    <div className="w-screen h-screen flex bg-blue-50 scrollbar-hide overflow-hidden " >
      <SideBar />
      <main className="md:ms-64 w-full h-full my-4  border border-gray-200 bg-gray-50 rounded-xl flex items-center justify-center">
        {/* Outlet takes full height, no scroll on whole page */}
        <Outlet />
      </main>
    </div>
  );
}

export default AdminLayout