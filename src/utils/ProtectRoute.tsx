import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";


type ProtectRouteProps = {
  roles?: string[];
  children: React.ReactNode;
};

const ProtectRoute: React.FC<ProtectRouteProps> = ({ roles, children }) => {
  const { user, profile, loading } = useAuth();

  if (loading) return <div>Loading...</div>;

  if (!user || !profile) {
    return <Navigate to="/login" replace />;
  }

  if (roles && !roles.includes(profile.role)) {
    return <Navigate to="/login" replace />; // Or show “Unauthorized” page
  }

  return <>{children}</>;
};

export default ProtectRoute;
