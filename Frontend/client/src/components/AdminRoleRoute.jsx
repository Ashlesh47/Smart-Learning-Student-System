import { Navigate } from "react-router-dom";
import { getHomeRoute } from "../utils/authHelpers";

function AdminRoleRoute({ children }) {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "null");

  if (!token) {
    return <Navigate to="/admin/login" replace />;
  }

  if (user?.role !== "admin") {
    return <Navigate to={getHomeRoute(user?.role)} replace />;
  }

  return children;
}

export default AdminRoleRoute;
