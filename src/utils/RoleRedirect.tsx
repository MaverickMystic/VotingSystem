import React, { useEffect } from "react";
import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";

const RoleRedirect: React.FC = () => {
  const { profile, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading) {
      if (!profile ) {
        navigate("/login", { replace: true });
      } else {
        switch (profile.role) {
          case "admin":
            navigate("/admin", { replace: true });
            break;
          case "teacher":
            navigate("/teacher", { replace: true });
            break;
          case "student":
            navigate("/student", { replace: true });
            break;
          default:
            navigate("/login", { replace: true });
        }
      }
    }
  }, [profile, loading, navigate]);

  return <div>Redirecting...</div>;
};

export default RoleRedirect;
