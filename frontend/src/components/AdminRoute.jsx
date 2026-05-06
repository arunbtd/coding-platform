import { Navigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";

const AdminRoute = ({ children }) => {
  const { loading, isAdmin } = useAuth();

  if (loading) return <p>Loading...</p>;
  if (!isAdmin) return <Navigate to="/problems" replace />;

  return children;
};

export default AdminRoute;
