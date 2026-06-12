const fs = require("fs");
const path = require("path");
const Course = require("../models/Course");

exports.createCourse = async (req, res) => {
  try {
    const { title, description, mediaType, link } = req.body;

    const data = {
      title,
      description,
      trainer: req.user.id,
    };

    if (mediaType === "upload") {
      if (!req.file) {
        return res.status(400).json({ message: "Please upload a video file" });
      }
      data.mediaType = "upload";
      data.videoFile = `/uploads/courses/${req.file.filename}`;
      data.link = undefined;
    } else if (link?.trim()) {
      data.mediaType = "link";
      data.link = link.trim();
      data.videoFile = undefined;
    }

    const course = await Course.create(data);
    res.status(201).json(course);
  } catch (error) {
    res.status(500).json({ message: error.message || "Failed to create course" });
  }
};

exports.deleteCourse = async (req, res) => {
  try {
    const course = await Course.findOneAndDelete({
      _id: req.params.id,
      trainer: req.user.id,
    });

    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    if (course.videoFile) {
      const filePath = path.join(__dirname, "..", course.videoFile.replace(/^\//, ""));
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    res.json({ message: "Course removed" });
  } catch (error) {
    res.status(500).json({ message: error.message || "Failed to delete course" });
  }
};

exports.getCourses = async (req, res) => {
  try {
    const filter =
      req.user?.role === "trainer"
        ? { trainer: req.user.id }
        : {};

    const courses = await Course.find(filter)
      .populate("trainer", "name email")
      .populate("students", "name email status");

    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: error.message || "Failed to load courses" });
  }
};

exports.getCourseById = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id)
      .populate("trainer", "name email")
      .populate("students", "name email");

    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    res.json(course);
  } catch (error) {
    res.status(500).json({ message: error.message || "Failed to load course" });
  }
};

exports.enrollCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);

    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    const studentId = req.user.id.toString();
    const alreadyEnrolled = course.students.some(
      (id) => id.toString() === studentId
    );

    if (!alreadyEnrolled) {
      course.students.push(req.user.id);
      await course.save();
    }

    const updated = await Course.findById(course._id)
      .populate("trainer", "name email")
      .populate("students", "name email");

    res.json({
      message: "Enrolled Successfully",
      course: updated,
    });
  } catch (error) {
    res.status(500).json({ message: error.message || "Failed to enroll" });
  }
};
