export function getHomeRoute(role) {
  if (role === "admin") {
    return "/admin/dashboard";
  }
  if (role === "trainer") {
    return "/trainer/dashboard";
  }
  return "/dashboard";
}

export function getLoginRoute(role) {
  if (role === "admin") {
    return "/admin/login";
  }
  return "/login";
}

export function getAuthHeaders() {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
}
