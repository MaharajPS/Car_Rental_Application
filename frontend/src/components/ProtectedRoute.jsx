import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children, role }) {
  const user = JSON.parse(localStorage.getItem("user"));

  // Not logged in
  if (!user) return <Navigate to="/login" replace />;

  // Role-based restriction (Owner routes)
  if (role && user.role !== role) return <Navigate to="/cars" replace />;

  return children;
}
