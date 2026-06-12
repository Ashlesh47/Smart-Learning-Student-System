const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");

const {
  createTest,
  getTests,
  deleteTest
} = require("../controllers/testController");

router.get("/", auth, getTests);
router.post("/", auth, role("trainer", "admin"), createTest);
router.delete("/:id", auth, role("trainer", "admin"), deleteTest);

module.exports = router;
