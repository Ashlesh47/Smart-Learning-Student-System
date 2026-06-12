import { useContext, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import BottomNav from "../components/BottomNav";
import API, { getApiErrorMessage } from "../services/api";
import { AuthContext } from "../context/AuthContextValue";
import { openResourceLink } from "../utils/openResourceLink";
import {
  getYouTubeEmbedUrl,
  hasCourseMedia,
  getUploadedVideoUrl,
} from "../utils/courseMedia";
import { FaArrowLeft, FaExternalLinkAlt, FaUserTie } from "react-icons/fa";

function CourseLearn() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadCourse = async () => {
      try {
        const res = await API.get(`/courses/${id}`);
        setCourse(res.data);
        setError("");
      } catch (err) {
        setError(getApiErrorMessage(err, "Failed to load course"));
      } finally {
        setLoading(false);
      }
    };

    loadCourse();
  }, [id]);

  const trainerName = course?.trainer?.name || "your trainer";
  const isEnrolled = course?.students?.some(
    (s) => (s._id || s).toString() === user?._id?.toString()
  );

  useEffect(() => {
    if (!loading && course && !hasCourseMedia(course)) {
      navigate("/technical-error", { state: { trainerName }, replace: true });
    }
  }, [loading, course, navigate, trainerName]);

  const renderMedia = () => {
    if (!course) return null;

    if (course.mediaType === "upload" && course.videoFile) {
      return (
        <div className="course-learn-player">
          <video controls playsInline preload="metadata" src={getUploadedVideoUrl(course.videoFile)}>
            Your browser does not support video playback.
          </video>
        </div>
      );
    }

    if (course.link) {
      const embedUrl = getYouTubeEmbedUrl(course.link);

      if (embedUrl) {
        return (
          <div className="course-learn-player embed">
            <iframe
              src={embedUrl}
              title={course.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        );
      }

      return (
        <div className="course-learn-external">
          <p>This course opens in an external link provided by your trainer.</p>
          <button
            type="button"
            className="course-btn"
            onClick={() => openResourceLink(course.link, trainerName, navigate)}
          >
            <FaExternalLinkAlt /> Open Course Link
          </button>
        </div>
      );
    }

    return null;
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="page-container">
          <p className="trainer-empty">Loading course...</p>
        </div>
        <BottomNav />
      </>
    );
  }

  if (error || !course) {
    return (
      <>
        <Navbar />
        <div className="page-container">
          <p className="trainer-alert error">{error || "Course not found"}</p>
          <Link to="/courses" className="course-learn-back">
            <FaArrowLeft /> Back to Courses
          </Link>
        </div>
        <BottomNav />
      </>
    );
  }

  if (!isEnrolled) {
    return (
      <>
        <Navbar />
        <div className="page-container">
          <p className="trainer-alert error">Please enroll in this course first.</p>
          <Link to="/courses" className="course-learn-back">
            <FaArrowLeft /> Back to Courses
          </Link>
        </div>
        <BottomNav />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="page-container screen-course-learn">
        <Link to="/courses" className="course-learn-back">
          <FaArrowLeft /> Back to Courses
        </Link>

        <header className="course-learn-header">
          <div>
            <h1>{course.title}</h1>
            <p>{course.description || "Course content"}</p>
            <p className="course-trainer">
              <FaUserTie /> Trainer: {trainerName}
            </p>
          </div>
        </header>

        {renderMedia()}
      </div>

      <BottomNav />
    </>
  );
}

export default CourseLearn;
