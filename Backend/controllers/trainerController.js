const User = require("../models/User");
const Course = require("../models/Course");
const Assignment = require("../models/Assignment");
const Test = require("../models/Test");
const Job = require("../models/Job");
const bcrypt = require("bcryptjs");

exports.getDashboard = async (req, res) => {
  try {
    const [students, courses, assignments, tests, jobs] = await Promise.all([
      User.countDocuments({ role: "student" }),
      Course.countDocuments({ trainer: req.user.id }),
      Assignment.countDocuments(),
      Test.countDocuments({ trainer: req.user.id }),
      Job.countDocuments()
    ]);

    const recentStudents = await User.find({ role: "student" })
      .sort({ createdAt: -1 })
      .limit(5)
      .select("name email status createdAt");

    res.json({
      stats: { students, courses, assignments, tests, jobs },
      recentStudents
    });
  } catch (error) {
    res.status(500).json({ message: error.message || "Failed to load dashboard" });
  }
};

exports.getStudents = async (req, res) => {
  try {
    const students = await User.find({ role: "student" })
      .sort({ createdAt: -1 })
      .select("name email status role createdAt updatedAt");

    res.json(students);
  } catch (error) {
    res.status(500).json({ message: error.message || "Failed to load students" });
  }
};

exports.getTrainers = async (req, res) => {
  try {
    const trainers = await User.find({ role: { $in: ["trainer", "admin"] } })
      .sort({ createdAt: -1 })
      .select("name email status role createdAt updatedAt");

    res.json(trainers);
  } catch (error) {
    res.status(500).json({ message: error.message || "Failed to load trainers" });
  }
};

exports.addStudent = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Name, email and password are required" });
    }

    const exists = await User.findOne({ email });
    if (exists) {
      return res.status(400).json({ message: "Student with this email already exists" });
    }

    const student = await User.create({
      name,
      email,
      password: await bcrypt.hash(password, 10),
      role: "student",
      authProvider: "local",
      status: "active"
    });

    res.status(201).json({
      _id: student._id,
      name: student.name,
      email: student.email,
      status: student.status,
      role: student.role
    });
  } catch (error) {
    res.status(500).json({ message: error.message || "Failed to add student" });
  }
};

exports.updateStudentStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!["active", "blocked"].includes(status)) {
      return res.status(400).json({ message: "Status must be active or blocked" });
    }

    const student = await User.findOne({ _id: req.params.id, role: "student" });

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    student.status = status;
    await student.save();

    res.json({
      message: status === "blocked" ? "Student blocked" : "Student unblocked",
      student
    });
  } catch (error) {
    res.status(500).json({ message: error.message || "Failed to update student" });
  }
};

exports.removeStudent = async (req, res) => {
  try {
    const student = await User.findOneAndDelete({
      _id: req.params.id,
      role: "student"
    });

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    await Course.updateMany(
      { students: student._id },
      { $pull: { students: student._id } }
    );

    res.json({ message: "Student removed successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message || "Failed to remove student" });
  }
};
