const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");
const { chatWithChatey } = require("../controllers/chatController");

router.post("/", auth, role("student"), chatWithChatey);

module.exports = router;
