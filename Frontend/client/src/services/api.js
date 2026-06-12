import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "/api",
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

API.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status;
    const message = error?.response?.data?.message;

    if (status === 401 && message === "Invalid Token") {
      localStorage.clear();
      window.location.href = "/login";
    }

    return Promise.reject(error);
  }
);

export function getApiErrorMessage(error, fallback = "Request failed") {
  if (error?.response?.data?.message) {
    return error.response.data.message;
  }

  const status = error?.response?.status;

  if (status === 502 || status === 503 || status === 504) {
    return "Cannot reach the backend server. Open a terminal, run: cd Backend && npm run dev — then try again.";
  }

  if (error?.code === "ERR_NETWORK" || error?.message === "Network Error") {
    return "Cannot reach the server. Start the backend with: cd Backend && npm run dev";
  }

  if (status === 404) {
    return "API route not found. Restart the backend with: cd Backend && npm run dev";
  }

  return error?.message || fallback;
}

export default API;