import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";
import { AuthContext } from "../context/AuthContextValue";
import API, { getApiErrorMessage } from "../services/api";
import { getHomeRoute } from "../utils/authHelpers";

function GoogleLoginButton({ role, onError }) {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);
  const [loading, setLoading] = useState(false);

  const handleSuccess = async (response) => {
    setLoading(true);
    onError?.("");

    try {
      const res = await API.post("/auth/google", {
        credential: response.credential,
        role,
      });
      login(res.data);
      navigate(getHomeRoute(res.data.user?.role));
    } catch (err) {
      onError?.(getApiErrorMessage(err, "Google sign-in failed"));
    } finally {
      setLoading(false);
    }
  };

  const handleError = () => {
    onError?.("Google sign-in was cancelled or failed.");
  };

  if (!import.meta.env.VITE_GOOGLE_CLIENT_ID) {
    return (
      <p className="text-center text-xs text-gray-400">
        Add VITE_GOOGLE_CLIENT_ID in Frontend/client/.env to enable Google login.
      </p>
    );
  }

  return (
    <div className={`w-full flex justify-center ${loading ? "opacity-60 pointer-events-none" : ""}`}>
      <GoogleLogin
        onSuccess={handleSuccess}
        onError={handleError}
        theme="outline"
        size="large"
        text="continue_with"
        shape="pill"
      />
    </div>
  );
}

export default GoogleLoginButton;
