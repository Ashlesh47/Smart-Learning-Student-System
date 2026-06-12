const User = require("../models/User");
const Course = require("../models/Course");
const bcrypt = require("bcryptjs");

exports.getDashboard = async (req, res) => {
  try {
    const [students, trainers, courses, admins] = await Promise.all([
      User.countDocuments({ role: "student" }),
      User.countDocuments({ role: "trainer" }),
      Course.countDocuments(),
      User.countDocuments({ role: "admin" }),
    ]);

    const recentStudents = await User.find({ role: "student" })
      .sort({ createdAt: -1 })
      .limit(5)
      .select("name email status createdAt");

    const recentTrainers = await User.find({ role: "trainer" })
      .sort({ createdAt: -1 })
      .limit(5)
      .select("name email status createdAt");

    res.json({
      stats: { students, trainers, courses, admins },
      recentStudents,
      recentTrainers,
    });
  } catch (error) {
    res.status(500).json({ message: error.message || "Failed to load admin dashboard" });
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
    const trainers = await User.find({ role: "trainer" })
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
      return res.status(400).json({ message: "User with this email already exists" });
    }

    const student = await User.create({
      name,
      email,
      password: await bcrypt.hash(password, 10),
      role: "student",
      authProvider: "local",
      status: "active",
    });

    res.status(201).json({
      _id: student._id,
      name: student.name,
      email: student.email,
      status: student.status,
      role: student.role,
    });
  } catch (error) {
    res.status(500).json({ message: error.message || "Failed to add student" });
  }
};

exports.addTrainer = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Name, email and password are required" });
    }

    const exists = await User.findOne({ email });
    if (exists) {
      return res.status(400).json({ message: "User with this email already exists" });
    }

    const trainer = await User.create({
      name,
      email,
      password: await bcrypt.hash(password, 10),
      role: "trainer",
      authProvider: "local",
      status: "active",
    });

    res.status(201).json({
      _id: trainer._id,
      name: trainer.name,
      email: trainer.email,
      status: trainer.status,
      role: trainer.role,
    });
  } catch (error) {
    res.status(500).json({ message: error.message || "Failed to add trainer" });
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
      student,
    });
  } catch (error) {
    res.status(500).json({ message: error.message || "Failed to update student" });
  }
};

exports.removeStudent = async (req, res) => {
  try {
    const student = await User.findOneAndDelete({
      _id: req.params.id,
      role: "student",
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

exports.removeTrainer = async (req, res) => {
  try {
    const trainer = await User.findOneAndDelete({
      _id: req.params.id,
      role: "trainer",
    });

    if (!trainer) {
      return res.status(404).json({ message: "Trainer not found" });
    }

    res.json({ message: "Trainer removed successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message || "Failed to remove trainer" });
  }
};
