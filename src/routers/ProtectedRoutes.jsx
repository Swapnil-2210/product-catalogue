import { Navigate } from "react-router-dom";

export function Protected({ children }) {
  const auth = sessionStorage.getItem("auth");
  if (!auth) return <Navigate to="/" replace />;
  return children;
}