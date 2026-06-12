import { Link, useLocation } from "react-router-dom";
import { FaExclamationTriangle, FaArrowLeft } from "react-icons/fa";

function TechnicalError() {
  const location = useLocation();
  const trainerName = location.state?.trainerName || "your trainer";

  return (
    <div className="technical-error-page">
      <div className="technical-error-card">
        <div className="technical-error-icon">
          <FaExclamationTriangle />
        </div>
        <h1>Technical Error</h1>
        <p className="technical-error-message">
          Technical error please contact your Trainer <strong>{trainerName}</strong>
        </p>
        <Link to="/dashboard" className="technical-error-back">
          <FaArrowLeft /> Back to Dashboard
        </Link>
      </div>
    </div>
  );
}

export default TechnicalError;
