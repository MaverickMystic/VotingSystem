import crown from "../../assets/crown.png";
import { NavLink } from "react-router-dom";
import { useState } from "react";
const navItems = [
  { name: "Dashboard", path: "/admin" },
  {
    name: "Candidates",
    path: "/admin/candidates",
    children: [
      { name: "Candidate List", path: "/admin/candidates" },
      { name: "Add Candidate", path: "/admin/candidates/new" },
    ],
  },
  {
    name: "Categories",
    path: "/admin/categories",
    children: [
      { name: "Category List", path: "/admin/categories" },
      { name: "Add Category", path: "/admin/categories/new" },
    ],
  },
  { name: "Voting Control", path: "/admin/voting-control" },
  { name: "Users", path: "/admin/users" },
];
function SideBar() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const toggleMenu = (name: string) => {
    setOpenMenu(openMenu === name ? null : name);
  };
  const isParentActive = (path: string) => location.pathname.startsWith(path);
  return (
    <aside className="md:w-64 w-0 h-screen bg-blue-50 flex scrollbar-hide flex-col fixed top-0 left-0 overflow-hidden">
      {" "}
      {/* Profile card ... */}{" "}
      <div className="p-4">
        {" "}
        <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-3 shadow-sm cursor-pointer">
          {" "}
          <div className="flex items-center justify-center w-12 h-12 rounded-full bg-gray-50 backdrop-blur-lg border border-gray-200 shadow-sm">
            {" "}
            <img src={crown} alt="crown" className="w-9 h-9" />{" "}
          </div>{" "}
          <div className="flex flex-col">
            {" "}
            <h1 className="text-sm font-semibold text-gray-800">Admin</h1>{" "}
            <span className="text-xs text-gray-500">admin@gmail.com</span>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
      {/* Divider */}{" "}
      <div className="px-4">
        {" "}
        <div className="h-px bg-gray-200" />{" "}
      </div>
      <nav className="flex-1 px-4 py-4 space-y-3 overflow-y-auto">
        {" "}
        {navItems.map((item) => {
          if (item.children) {
            const isOpen = openMenu === item.name;
            const parentActive = isParentActive(item.path);
            return (
              <div key={item.name}>
                {" "}
                <button
                  onClick={() => toggleMenu(item.name)}
                  className={`w-full flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium cursor-pointer ${
                    parentActive
                      ? "bg-white border border-gray-200 text-black shadow-sm"
                      : "text-gray-700"
                  } `}
                >
                  {" "}
                  <span>{item.name}</span>{" "}
                  <svg
                    className={`w-4 h-4 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : "rotate-0"
                    }`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    {" "}
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19 9l-7 7-7-7"
                    ></path>{" "}
                  </svg>{" "}
                </button>{" "}
                {isOpen && (
                  <div className="ml-6 mt-2 flex flex-col space-y-1">
                    {" "}
                    {item.children.map((child) => (
                      <NavLink
                        key={child.name}
                        to={child.path}
                        end
                        className={({ isActive }) =>
                          `block rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
                            isActive
                              ? "bg-white border border-gray-200 text-black shadow-sm"
                              : "text-gray-700 hover:bg-gray-200 hover:shadow-sm"
                          }`
                        }
                      >
                        {" "}
                        {child.name}{" "}
                      </NavLink>
                    ))}{" "}
                  </div>
                )}{" "}
              </div>
            );
          } else {
            return (
              <NavLink
                key={item.name}
                to={item.path}
                end
                className={({ isActive }) =>
                  `block rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-white border border-gray-200 text-black shadow-sm"
                      : "text-gray-700 hover:bg-gray-200 hover:shadow-sm"
                  }`
                }
              >
                {" "}
                {item.name}{" "}
              </NavLink>
            );
          }
        })}{" "}
      </nav>{" "}
    </aside>
  );
}
export default SideBar;
