const express = require("express");

const router = express.Router();

const {
  register,
  login,
  googleAuth,
  changePassword
} = require("../controllers/authController");

const authMiddleware = require("../middleware/authMiddleware");

router.post("/register",register);

router.post("/login",login);

router.post("/google", googleAuth);

router.put("/change-password", authMiddleware, changePassword);

module.exports = router;