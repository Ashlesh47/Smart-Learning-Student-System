import { Navigate } from "react-router-dom";
import { getHomeRoute } from "../utils/authHelpers";

function RoleRoute({ roles, children }) {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "null");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (roles && !roles.includes(user?.role)) {
    return <Navigate to={getHomeRoute(user?.role)} replace />;
  }

  return children;
}

export default RoleRoute;
