const User = require("../models/User");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { OAuth2Client } = require("google-auth-library");

const isDatabaseConnected = () => mongoose.connection.readyState === 1;

const createAuthToken = (user) =>
  jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );

const sanitizeUser = (user) => {
  const data = user.toObject ? user.toObject() : { ...user };
  delete data.password;
  return data;
};

const sendAuthResponse = (res, user) =>
  res.json({
    token: createAuthToken(user),
    user: sanitizeUser(user)
  });

exports.register = async(req,res)=>{

    try{
        if (!isDatabaseConnected()) {
            return res.status(503).json({
                message:"Database not connected. Add your current IP address in MongoDB Atlas Network Access, then restart the backend."
            });
        }

        const {name,email,password,role,adminCode}=req.body;

        if (!password) {
            return res.status(400).json({
                message:"Password is required"
            });
        }

        if (role === "admin") {
            const expectedCode = process.env.ADMIN_CODE || "00000";
            if (adminCode !== expectedCode) {
                return res.status(403).json({
                    message: "Invalid admin verification code"
                });
            }
        }

        const exist = await User.findOne({email});

        if(exist){
            return res.status(400).json({
                message:"User Already Exists"
            });
        }

        const hashPassword = await bcrypt.hash(password,10);

        const user = await User.create({
            name,
            email,
            password:hashPassword,
            role,
            authProvider:"local"
        });

        res.status(201).json(sanitizeUser(user));

    }
    catch(error){
        res.status(500).json({
            message:error.message || "Registration Failed"
        });
    }
    
}

exports.changePassword = async (req, res) => {
  try {
    if (!isDatabaseConnected()) {
      return res.status(503).json({
        message: "Database not connected."
      });
    }

    const { currentPassword, newPassword } = req.body;
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (!user.password) {
      return res.status(400).json({
        message: "This account uses Google sign-in. Password cannot be changed here."
      });
    }

    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Current password is incorrect" });
    }

    user.password = await bcrypt.hash(newPassword, 10);
    await user.save();

    res.json({ message: "Password changed successfully" });
  } catch (error) {
    res.status(500).json({
      message: error.message || "Failed to change password"
    });
  }
};

exports.login = async (req, res) => {
  try {
    if (!isDatabaseConnected()) {
      return res.status(503).json({
        message:"Database not connected. Add your current IP address in MongoDB Atlas Network Access, then restart the backend."
      });
    }

    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        message: "User Not Found"
      });
    }

    if (user.status === "blocked") {
      return res.status(403).json({
        message: "Your account has been blocked. Contact your trainer."
      });
    }

    if (!user.password) {
      return res.status(400).json({
        message: "This account uses Google sign-in. Please continue with Google."
      });
    }

    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid Credentials"
      });
    }

    sendAuthResponse(res, user);

  } catch (error) {
    console.log(error);
    res.status(500).json({
      message:error.message || "Login Failed"
    });
  }
};

exports.googleAuth = async (req, res) => {
  try {
    if (!isDatabaseConnected()) {
      return res.status(503).json({
        message:"Database not connected. Add your current IP address in MongoDB Atlas Network Access, then restart the backend."
      });
    }

    if (!process.env.GOOGLE_CLIENT_ID) {
      return res.status(500).json({
        message: "Google login is not configured on the server."
      });
    }

    const { credential, role } = req.body;

    if (role === "admin") {
      return res.status(400).json({
        message: "Admin accounts must be created via admin registration"
      });
    }

    if (!credential) {
      return res.status(400).json({
        message: "Google credential is required"
      });
    }

    const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);
    const ticket = await client.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID
    });

    const payload = ticket.getPayload();
    const googleId = payload.sub;
    const email = payload.email;
    const name = payload.name || email.split("@")[0];

    let user = await User.findOne({ $or: [{ googleId }, { email }] });

    if (user) {
      if (!user.googleId) {
        user.googleId = googleId;
        user.authProvider = "google";
        await user.save();
      }
    } else {
      user = await User.create({
        name,
        email,
        googleId,
        authProvider: "google",
        role: role || "student"
      });
    }

    sendAuthResponse(res, user);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: error.message || "Google sign-in failed"
    });
  }
};
