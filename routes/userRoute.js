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
  uploadProfilePicture,
  searchUsers,
  getRecentProfiles,
  deleteAccount,
} = require("../controllers/userController");

router.post("/upload-resume", authMiddleware, upload.single("resume"), uploadResume);
router.post(
  "/upload-profile-picture",
  authMiddleware,
  upload.single("image"),
  uploadProfilePicture
);
router.get("/me", authMiddleware, getMyProfile);
router.delete("/account", authMiddleware, deleteAccount);
router.get("/search", searchUsers);
router.get(
  "/recent-profiles",
  getRecentProfiles
);
router.get("/:username", optionalAuth, getUserProfile);
router.put("/profile", authMiddleware, updateProfile);

module.exports = router;
