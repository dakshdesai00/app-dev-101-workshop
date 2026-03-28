// @ts-nocheck
import { Navigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

// If user is not logged in, redirect to login page.
export default function ProtectedRoute({ children }) {
  const { isAuthenticated, isBooting } = useAuth();

  if (isBooting) {
    return (
      <main className="shell">
        <div className="card">Checking your session...</div>
      </main>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
