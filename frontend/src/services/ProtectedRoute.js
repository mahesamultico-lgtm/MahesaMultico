
import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import api from "./api";

export default function ProtectedRoute({ children }) {
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let active = true;

    const verify = async () => {
      const token = localStorage.getItem("mahesa_token");

      if (!token) {
        if (active) setStatus("unauthorized");
        return;
      }

      try {
        await api.get("/auth/profile");
        if (active) setStatus("authorized");
      } catch {
        localStorage.removeItem("mahesa_token");
        localStorage.removeItem("mahesa_user");

        if (active) setStatus("unauthorized");
      }
    };

    verify();

    return () => {
      active = false;
    };
  }, []);

  if (status === "loading") {
    return (
      <div className="admin-loading">
        Memeriksa autentikasi...
      </div>
    );
  }

  if (status === "unauthorized") {
    return <Navigate to="/admin/login" replace />;
  }

  return children;
}
