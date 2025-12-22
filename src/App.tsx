import { createHashRouter, RouterProvider, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Results from "./pages/Results";
import TeacherLayout from "./layouts/TeacherLayout";
import StudentLayout from "./layouts/StudentLayout";
import AdminDashboard from "./pages/admin/AdminDashboard";
import TeacherDashboard from "./pages/teacher/TeacherDashboard";
import StudentDashboard from "./pages/student/StudentDashboard";
import { CandidateForm, CandidateList } from "./pages/admin/candidates";
import ProtectRoute from "./utils/ProtectRoute"; 
import AdminLayout from "./layouts/AdminLayout";
import RoleRedirect from "./utils/RoleRedirect";
import { CategoryList } from "./pages/admin/categories";
import VotingController from "./pages/admin/voting/VotingController";
import UserManagement from "./pages/admin/users/UserManagement";
import Selection from "./pages/student/Selection";
import DetailVoting from "./pages/teacher/DetailVoting";
import AdminGroupPage from "./pages/admin/candidates/Group";
import BestCouple from "./pages/student/BestCouple";

const router = createHashRouter([
  {
    path: "/",
    element: (
      <ProtectRoute>
        <RoleRedirect />
      </ProtectRoute>
    ),
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/results",
    element: <Results />,
  },
  {
    path: "/admin",
    element: (
      <ProtectRoute roles={["admin"]}>
        <AdminLayout />
      </ProtectRoute>
    ),
    children: [
      { index: true, element: <AdminDashboard /> },
      //candidate routes
      { path: "candidates", element: <CandidateList /> },
      {path:"candidates/new", element:<CandidateForm/>},
      {path:"candidates/edit/:id", element:<CandidateForm/>},
      //category routes
      {path:"categories",element:<CategoryList/>},
      //voting controller
      {path:"voting-control",element:<VotingController/>},
      {path:"group",element:<AdminGroupPage/>},
      //users
      {path:"users",element:<UserManagement/>}
    ],
  },
  {
    path: "/teacher",
    element: (
      <ProtectRoute roles={["teacher"]}>
        <TeacherLayout />
      </ProtectRoute>
    ),
    children: [
      { index: true, element: <TeacherDashboard /> },
      {path:"detail-voting/:group-no",element:<DetailVoting/>}
    ],

  },
  {
    path: "/student",
    element: (
      <ProtectRoute roles={["student"]}>
        <StudentLayout />
      </ProtectRoute>
    ),
    children: [
      { index: true, element: <StudentDashboard /> },
      {path:"king-selections",element:<Selection/>},
      {path:"queen-selections",element:<Selection/>},
      {path:"best-couple",element:<BestCouple/>}
    ],
  },
  {
    path: "*",
    element: <Navigate to="/" replace />,
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
