const User = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const signup = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({
        message: "Username and password are required",
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        message: "Password must be at least 6 characters",
      });
    }

    const normalizedUsername = username.toLowerCase().trim();

    if (!/^[a-z0-9_]{3,20}$/.test(normalizedUsername)) {
      return res.status(400).json({
        message:
          "Username must be 3-20 characters. Only lowercase letters, numbers, and underscore (_) are allowed.",
      });
    }

    const existingUser = await User.findOne({ username: normalizedUsername });

    if (existingUser) {
      return res.status(400).json({
        message: "Username already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      username: normalizedUsername,
      password: hashedPassword,
    });

    return res.status(201).json({
      message: "User created successfully",
      username: user.username,
    });
  } catch (error) {
    console.error("Signup error:", error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({
        message: "Username and password are required",
      });
    }

    const normalizedUsername = username.toLowerCase().trim();

    const user = await User.findOne({ username: normalizedUsername });

    if (!user) {
      return res.status(400).json({
        message: "Invalid username or password",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid username or password",
      });
    }

    const token = jwt.sign(
      {
        userId: user._id,
        username: user.username,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      }
    );

    res.status(200).json({
      message: "Login successful",
      token,
      user: {
        _id: user._id,
        username: user.username,
        name: user.name,
        bio: user.bio,
        skills: user.skills,
        resumeUrl: user.resumeUrl,
        resumeOriginalName: user.resumeOriginalName,
        views: user.views,
      },
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({
      message: "Internal server error",
    });
  }
};

const checkUsername = async (req, res) => {
  try {
    if (!req.params.username) {
      return res.status(400).json({ available: false, message: "Username required" });
    }
    const normalizedUsername = req.params.username.toLowerCase().trim();

    if (!/^[a-z0-9_]{3,20}$/.test(normalizedUsername)) {
      return res.status(400).json({
        available: false,
        message:
          "Username must be 3-20 characters. Only lowercase letters, numbers, and underscore (_) are allowed.",
      });
    }

    const existingUser = await User.findOne({ username: normalizedUsername });

    res.status(200).json({
      available: !existingUser,
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal server error",
    });
  }
};

module.exports = {
  signup,
  login,
  checkUsername,
};
