const jwt = require("jsonwebtoken");
const User = require("../models/User");

module.exports = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({
      message: "No Token"
    });
  }

  const token = authHeader.startsWith("Bearer ")
    ? authHeader.slice(7)
    : authHeader;

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id).select("role status");

    if (!user) {
      return res.status(401).json({
        message: "User not found"
      });
    }

    if (user.status === "blocked") {
      return res.status(403).json({
        message: "Your account has been blocked"
      });
    }

    req.user = {
      id: decoded.id,
      role: user.role || decoded.role
    };

    next();
  } catch (error) {
    res.status(401).json({
      message: "Invalid Token"
    });
  }
};
