const express = require("express");

const router = express.Router();

const {
  createCourse,
  getCourses,
  getCourseById,
  enrollCourse,
  deleteCourse
} = require("../controllers/courseController");

const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");
const uploadCourseVideo = require("../middleware/uploadCourseVideo");

router.post(
  "/",
  auth,
  role("admin", "trainer"),
  (req, res, next) => {
    uploadCourseVideo.single("video")(req, res, (err) => {
      if (err) {
        return res.status(400).json({ message: err.message || "Video upload failed" });
      }
      next();
    });
  },
  createCourse
);

router.get(
  "/",
  auth,
  getCourses
);

router.get(
  "/:id",
  auth,
  getCourseById
);

router.post(
  "/enroll/:id",
  auth,
  role("student"),
  enrollCourse
);

router.delete(
  "/:id",
  auth,
  role("trainer", "admin"),
  deleteCourse
);

module.exports = router;