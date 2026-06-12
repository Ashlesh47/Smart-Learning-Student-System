const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");

const {
  getDashboard,
  getStudents,
  getTrainers,
  addStudent,
  updateStudentStatus,
  removeStudent
} = require("../controllers/trainerController");

router.get("/dashboard", auth, role("trainer"), getDashboard);
router.get("/students", auth, role("trainer"), getStudents);
router.get("/trainers", auth, role("trainer"), getTrainers);
router.post("/students", auth, role("trainer"), addStudent);
router.put("/students/:id/status", auth, role("trainer"), updateStudentStatus);
router.delete("/students/:id", auth, role("trainer"), removeStudent);

module.exports = router;
