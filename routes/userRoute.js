const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const { optionalAuth } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

const {
  getMyProfile,
  updateProfile,
  uploadResume,
  getUserProfile,
  searchUsers,
} = require("../controllers/userController");

router.post("/upload-resume", authMiddleware, upload.single("resume"), uploadResume);
router.get("/me", authMiddleware, getMyProfile);
router.get("/search", searchUsers);
router.get("/:username", optionalAuth, getUserProfile);
router.put("/profile", authMiddleware, updateProfile);

module.exports = router;
