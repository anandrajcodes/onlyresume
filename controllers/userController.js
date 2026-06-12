const User = require("../models/User");
const cloudinary = require("../config/cloudinary");

const getMyProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.userId).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({ user });
  } catch (error) {
    console.error("getMyProfile error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const updateProfile = async (req, res) => {
  try {
    if (req.body.username) {
      return res.status(400).json({ message: "Username cannot be changed" });
    }

    const { name, bio, skills } = req.body;

    // Safely handle skills - accept array or comma-separated string
    let parsedSkills = [];
    if (Array.isArray(skills)) {
      parsedSkills = skills.map((s) => s.trim()).filter(Boolean);
    } else if (typeof skills === "string") {
      parsedSkills = skills.split(",").map((s) => s.trim()).filter(Boolean);
    }

    const user = await User.findByIdAndUpdate(
      req.user.userId,
      { name, bio, skills: parsedSkills },
      { returnDocument: "after" }
    ).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({
      message: "Profile updated successfully",
      user,
    });
  } catch (error) {
    console.error("updateProfile error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
const uploadProfilePicture = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: "No image uploaded",
      });
    }

    const result = await new Promise((resolve, reject) => {
      cloudinary.uploader
        .upload_stream(
          {
            folder: "onlyresume/profile-pictures",
            resource_type: "image",
          },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        )
        .end(req.file.buffer);
    });

    const user = await User.findByIdAndUpdate(
      req.user.userId,
      {
        profilePicture: result.secure_url,
      },
      { returnDocument: "after" }
    );

    res.status(200).json({
      message: "Profile picture uploaded",
      profilePicture: user.profilePicture,
    });
  } catch (error) {
    console.error("uploadProfilePicture error:", error);

    res.status(500).json({
      message: "Failed to upload profile picture",
    });
  }
};

const uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    if (req.file.size > 5 * 1024 * 1024) {
      return res.status(400).json({ message: "File size must be under 5MB" });
    }

    // Fetch existing user to clean up old Cloudinary file
    const existingUser = await User.findById(req.user.userId).select("resumeUrl");
    if (existingUser?.resumeUrl) {
      try {
        // Extract public_id from the URL
        const urlParts = existingUser.resumeUrl.split("/");
        const uploadIndex = urlParts.indexOf("upload");
        if (uploadIndex !== -1) {
          // Skip version segment if present (v1234567890)
          let publicIdParts = urlParts.slice(uploadIndex + 1);
          if (publicIdParts[0] && publicIdParts[0].startsWith("v")) {
            publicIdParts = publicIdParts.slice(1);
          }
          const publicId = publicIdParts.join("/").replace(/\.[^/.]+$/, "");
          await cloudinary.uploader.destroy(publicId);
        }
      } catch (cleanupErr) {
        console.error("Old resume cleanup failed (non-fatal):", cleanupErr.message);
      }
    }

    const safeFilename = req.file.originalname.replace(/[^a-zA-Z0-9._-]/g, "_");
    const filenameWithoutExt = safeFilename.replace(/\.pdf$/i, "");

    const result = await new Promise((resolve, reject) => {
      cloudinary.uploader
        .upload_stream(
          {
            resource_type: "auto",
            folder: "onlyresume",
            public_id: `${req.user.userId}-${Date.now()}-${filenameWithoutExt}`,
          },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        )
        .end(req.file.buffer);
    });
    console.log("CLOUDINARY RESULT");
    console.log(result);

    const user = await User.findByIdAndUpdate(
      req.user.userId,
      {
        resumeUrl: result.secure_url,
        resumeOriginalName: req.file.originalname,
        resumeUploadedAt: new Date(),
      },
      { returnDocument: "after" }
    ).select("-password");

    res.status(200).json({
      message: "Resume uploaded successfully",
      resumeUrl: user.resumeUrl,
      resumeOriginalName: user.resumeOriginalName,
    });
  } catch (error) {
    console.error("uploadResume error:", error);
    res.status(500).json({ message: "Failed to upload resume. Please try again." });
  }
};

const getUserProfile = async (req, res) => {
  try {
    const requestingUserId = req.user?.userId?.toString();

    // Find user first to check if owner is viewing
    const user = await User.findOne({ username: req.params.username }).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const isOwner = requestingUserId && requestingUserId === user._id.toString();

    // Only increment views if not the owner
    if (!isOwner) {
      user.views = (user.views || 0) + 1;
      await User.findByIdAndUpdate(user._id, { $inc: { views: 1 } }, { returnDocument: "after" });
    }

    res.status(200).json({ user });
  } catch (error) {
    console.error("getUserProfile error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const searchUsers = async (req, res) => {
  try {
    const query = req.query.q;

    if (!query || !query.trim()) {
      // Return empty array for empty query instead of error
      return res.status(200).json([]);
    }

    // Escape regex special characters to prevent ReDoS
    const escaped = query.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    const users = await User.find({
      $or: [
        { username: { $regex: escaped, $options: "i" } },
        { name: { $regex: escaped, $options: "i" } },
        { bio: { $regex: escaped, $options: "i" } },
        { skills: { $regex: escaped, $options: "i" } },
      ],
    })
      .select("-password")
      .limit(50);

    res.status(200).json(users);
  } catch (error) {
    console.error("searchUsers error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const getRecentProfiles = async (req, res) => {
  try {
    const users = await User.find({})
      .sort({ createdAt: -1 })
      .limit(3)
      .select(
        "username name profilePicture"
      );

    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getMyProfile,
  updateProfile,
  uploadResume,
  uploadProfilePicture,
  getUserProfile,
  searchUsers,
  getRecentProfiles,
};
