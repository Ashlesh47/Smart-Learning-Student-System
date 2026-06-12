const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");

const {
  getDashboard,
  getStudents,
  getTrainers,
  addStudent,
  addTrainer,
  updateStudentStatus,
  removeStudent,
  removeTrainer,
} = require("../controllers/adminController");

router.get("/dashboard", auth, role("admin"), getDashboard);
router.get("/students", auth, role("admin"), getStudents);
router.get("/trainers", auth, role("admin"), getTrainers);
router.post("/students", auth, role("admin"), addStudent);
router.post("/trainers", auth, role("admin"), addTrainer);
router.put("/students/:id/status", auth, role("admin"), updateStudentStatus);
router.delete("/students/:id", auth, role("admin"), removeStudent);
router.delete("/trainers/:id", auth, role("admin"), removeTrainer);

module.exports = router;
