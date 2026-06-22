import { Navigate, Outlet } from "react-router-dom"; // ← أضف Outlet
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen"
        style={{ background: "#FFFCF3" }}>
        <div className="w-10 h-10 border-4 rounded-full animate-spin"
          style={{ borderColor: "#C19E61", borderTopColor: "transparent" }} />
      </div>
    );
  }

  if (!user) return <Navigate to="/login" replace />;

  return children ?? <Outlet />; 
};

export default ProtectedRoute;