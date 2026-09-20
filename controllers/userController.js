const User = require("../models/User");
const cloudinary = require("../config/cloudinary");
const bcrypt = require("bcrypt");
const { PDFParse } = require("pdf-parse");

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
const validateResume = async (buffer) => {
  const parser = new PDFParse({ data: buffer });

  try {
    const result = await parser.getText();
    const text = result.text || "";

    // --------------------------------
    // NORMALIZE TEXT
    // --------------------------------

    const normalizedText = text
      .toLowerCase()
      .replace(/\s+/g, " ")
      .trim();

    // --------------------------------
    // CHECK MINIMUM TEXT
    // --------------------------------

    if (normalizedText.length < 100) {
      return {
        isResume: false,
        score: 0,
        message:
          "We couldn't find enough text in this PDF. Please upload a text-based resume PDF.",
      };
    }

    // --------------------------------
    // RESUME SECTIONS
    // --------------------------------

    const sections = [
      ["education", "academic", "qualification"],
      ["experience", "work experience", "employment"],
      ["skills", "technical skills", "skills & abilities"],
      ["projects", "project experience"],
      ["certifications", "certificates"],
      ["achievements", "accomplishments"],
      ["internship", "internships"],
      ["objective", "career objective", "professional objective"],
      ["summary", "professional summary", "profile summary"],
      ["languages", "language"],
    ];

    // --------------------------------
    // RESUME KEYWORDS
    // --------------------------------

    const keywords = [
      "developer",
      "engineer",
      "student",
      "intern",
      "software",
      "programming",
      "experience",
      "education",
      "university",
      "college",
      "degree",
      "project",
      "skills",
      "github",
      "linkedin",
      "certification",
      "achievement",
      "resume",
      "cv",
    ];

    // --------------------------------
    // COUNT SECTIONS
    // --------------------------------

    let sectionMatches = 0;

    for (const sectionGroup of sections) {
      const found = sectionGroup.some((keyword) =>
        normalizedText.includes(keyword)
      );

      if (found) {
        sectionMatches++;
      }
    }

    // --------------------------------
    // COUNT KEYWORDS
    // --------------------------------

    let keywordMatches = 0;

    for (const keyword of keywords) {
      if (normalizedText.includes(keyword)) {
        keywordMatches++;
      }
    }

    // --------------------------------
    // CONTACT INFORMATION
    // --------------------------------

    const hasEmail =
      /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/.test(text);

    const hasPhone =
      /(?:\+91[\s-]?)?[6-9]\d{9}/.test(text.replace(/\s/g, ""));

    let contactScore = 0;

    if (hasEmail) contactScore++;
    if (hasPhone) contactScore++;

    // --------------------------------
    // CALCULATE RESUME SCORE
    // --------------------------------

    const sectionScore = sectionMatches / sections.length;
    const keywordScore = keywordMatches / keywords.length;
    const contactScoreNormalized = contactScore / 2;

    const finalScore =
      sectionScore * 0.5 +
      keywordScore * 0.3 +
      contactScoreNormalized * 0.2;

    const percentage = Math.round(finalScore * 100);

    // --------------------------------
    // EXTRACT NAME
    // --------------------------------

    let extractedName = "";

    const lines = text
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);

    const ignoredNameWords = [
      "resume",
      "curriculum vitae",
      "cv",
      "profile",
      "contact",
      "email",
      "phone",
      "mobile",
      "linkedin",
      "github",
    ];

    for (const line of lines.slice(0, 10)) {
      const lowerLine = line.toLowerCase();

      // Skip obvious headings
      if (
        ignoredNameWords.some((word) =>
          lowerLine.includes(word)
        )
      ) {
        continue;
      }

      // Skip lines containing email/phone
      if (
        /@/.test(line) ||
        /\d{7,}/.test(line)
      ) {
        continue;
      }

      // Name should generally contain only letters, spaces, dots or hyphens
      if (
        /^[A-Za-z][A-Za-z .'-]{2,50}$/.test(line)
      ) {
        extractedName = line;
        break;
      }
    }

    // --------------------------------
    // EXTRACT SKILLS
    // --------------------------------

    const skillDictionary = [
      // Programming Languages
      "C",
      "C++",
      "C#",
      "Java",
      "Python",
      "JavaScript",
      "TypeScript",
      "Go",
      "Rust",
      "PHP",

      // Frontend
      "HTML",
      "CSS",
      "React",
      "React.js",
      "Next.js",
      "Angular",
      "Vue.js",
      "Tailwind CSS",
      "Bootstrap",

      // Backend
      "Node.js",
      "Express.js",
      "FastAPI",
      "Django",
      "Spring Boot",

      // Databases
      "MongoDB",
      "MySQL",
      "PostgreSQL",
      "SQLite",
      "Redis",

      // Tools
      "Git",
      "GitHub",
      "Docker",
      "AWS",
      "Firebase",
      "Supabase",

      // Data / AI
      "Machine Learning",
      "Deep Learning",
      "Artificial Intelligence",
      "Data Science",
      "Pandas",
      "NumPy",
      "TensorFlow",
      "PyTorch",
      "OpenCV",

      // CS / Other
      "Data Structures",
      "Algorithms",
      "DSA",
      "REST API",
      "REST APIs",
      "SQL",
    ];

    const extractedSkills = [];

    for (const skill of skillDictionary) {
      const skillRegex = new RegExp(
        `(^|[^a-zA-Z0-9])${skill.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?=$|[^a-zA-Z0-9])`,
        "i"
      );

      if (skillRegex.test(text)) {
        extractedSkills.push(skill);
      }
    }

    // --------------------------------
    // FINAL RESULT
    // --------------------------------

    return {
      isResume: finalScore >= 0.5,
      score: percentage,

      sectionsFound: sectionMatches,
      totalSections: sections.length,

      keywordsFound: keywordMatches,
      totalKeywords: keywords.length,

      hasEmail,
      hasPhone,

      extractedName,
      extractedSkills,
    };
  } finally {
    await parser.destroy();
  }
};

const uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: "No file uploaded",
      });
    }

    // --------------------------------
    // FILE SIZE CHECK
    // --------------------------------

    if (req.file.size > 5 * 1024 * 1024) {
      return res.status(400).json({
        message: "File size must be under 5MB",
      });
    }

    // --------------------------------
    // PDF CHECK
    // --------------------------------

    if (req.file.mimetype !== "application/pdf") {
      return res.status(400).json({
        message: "Only PDF files can be uploaded as resumes.",
      });
    }

    // --------------------------------
    // VALIDATE + EXTRACT RESUME DATA
    // --------------------------------

    const validation = await validateResume(req.file.buffer);

    console.log("Resume validation:", validation);

    if (!validation.isResume) {
      return res.status(400).json({
        message:
          validation.message ||
          `This does not appear to be a resume. Resume score: ${validation.score}%. Please upload a proper resume.`,
        score: validation.score,
      });
    }

    // --------------------------------
    // GET EXISTING USER
    // --------------------------------

    const existingUser = await User.findById(req.user.userId);

    if (!existingUser) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    // --------------------------------
    // DELETE OLD RESUME FROM CLOUDINARY
    // --------------------------------

    if (existingUser.resumeUrl) {
      try {
        const urlParts = existingUser.resumeUrl.split("/");
        const uploadIndex = urlParts.indexOf("upload");

        if (uploadIndex !== -1) {
          let publicIdParts = urlParts.slice(uploadIndex + 1);

          // Remove version number if present
          if (
            publicIdParts[0] &&
            publicIdParts[0].startsWith("v")
          ) {
            publicIdParts = publicIdParts.slice(1);
          }

          const publicId = publicIdParts
            .join("/")
            .replace(/\.[^/.]+$/, "");

          await cloudinary.uploader.destroy(publicId);
        }
      } catch (cleanupErr) {
        console.error(
          "Old resume cleanup failed (non-fatal):",
          cleanupErr.message
        );
      }
    }

    // --------------------------------
    // PREPARE FILE NAME
    // --------------------------------

    const safeFilename = req.file.originalname.replace(
      /[^a-zA-Z0-9._-]/g,
      "_"
    );

    const filenameWithoutExt = safeFilename.replace(
      /\.pdf$/i,
      ""
    );

    // --------------------------------
    // UPLOAD NEW RESUME TO CLOUDINARY
    // --------------------------------

    const result = await new Promise((resolve, reject) => {
      cloudinary.uploader
        .upload_stream(
          {
            resource_type: "auto",
            folder: "onlyresume",
            public_id: `${req.user.userId}-${Date.now()}-${filenameWithoutExt}`,
          },
          (error, result) => {
            if (error) {
              reject(error);
            } else {
              resolve(result);
            }
          }
        )
        .end(req.file.buffer);
    });

    console.log("CLOUDINARY RESULT");
    console.log(result);

    // --------------------------------
    // PREPARE PROFILE UPDATE
    // --------------------------------

    const updateData = {
      resumeUrl: result.secure_url,
      resumeOriginalName: req.file.originalname,
      resumeUploadedAt: new Date(),
    };

    // Automatically add extracted name
    // ONLY if user doesn't already have a name
    if (
      !existingUser.name &&
      validation.extractedName
    ) {
      updateData.name = validation.extractedName;
    }

    // Automatically add extracted skills
    // ONLY if user doesn't already have skills
    if (
      (!existingUser.skills ||
        existingUser.skills.length === 0) &&
      validation.extractedSkills &&
      validation.extractedSkills.length > 0
    ) {
      updateData.skills = validation.extractedSkills;
    }

    // --------------------------------
    // UPDATE USER IN MONGODB
    // --------------------------------

    const user = await User.findByIdAndUpdate(
      req.user.userId,
      updateData,
      {
        returnDocument: "after",
      }
    ).select("-password");

    // --------------------------------
    // RESPONSE
    // --------------------------------

    res.status(200).json({
      message: "Resume uploaded successfully",

      resumeUrl: user.resumeUrl,
      resumeOriginalName: user.resumeOriginalName,

      // Extracted information
      extractedName: validation.extractedName || "",
      extractedSkills: validation.extractedSkills || [],

      // Final profile information
      profileName: user.name,
      profileSkills: user.skills,
    });

  } catch (error) {
    console.error("uploadResume error:", error);

    res.status(500).json({
      message: "Failed to upload resume. Please try again.",
    });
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
const deleteAccount = async (req, res) => {
  try {
    const { password } = req.body;

    if (!password) {
      return res.status(400).json({
        message: "Password is required",
      });
    }

    // Find the logged-in user
    const user = await User.findById(req.user.userId);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    // Verify password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        message: "Incorrect password",
      });
    }

    // --------------------------------
    // DELETE RESUME FROM CLOUDINARY
    // --------------------------------

    if (user.resumeUrl) {
      try {
        const urlParts = user.resumeUrl.split("/");
        const uploadIndex = urlParts.indexOf("upload");

        if (uploadIndex !== -1) {
          let publicIdParts = urlParts.slice(uploadIndex + 1);

          // Remove version number if present
          if (
            publicIdParts[0] &&
            publicIdParts[0].startsWith("v")
          ) {
            publicIdParts = publicIdParts.slice(1);
          }

          const publicId = publicIdParts
            .join("/")
            .replace(/\.[^/.]+$/, "");

          await cloudinary.uploader.destroy(publicId, {
            resource_type: "raw",
          });
        }
      } catch (error) {
        console.error(
          "Resume Cloudinary cleanup failed:",
          error.message
        );
      }
    }

    // --------------------------------
    // DELETE PROFILE PICTURE
    // --------------------------------

    if (user.profilePicture) {
      try {
        const urlParts = user.profilePicture.split("/");
        const uploadIndex = urlParts.indexOf("upload");

        if (uploadIndex !== -1) {
          let publicIdParts = urlParts.slice(uploadIndex + 1);

          if (
            publicIdParts[0] &&
            publicIdParts[0].startsWith("v")
          ) {
            publicIdParts = publicIdParts.slice(1);
          }

          const publicId = publicIdParts
            .join("/")
            .replace(/\.[^/.]+$/, "");

          await cloudinary.uploader.destroy(publicId, {
            resource_type: "image",
          });
        }
      } catch (error) {
        console.error(
          "Profile picture Cloudinary cleanup failed:",
          error.message
        );
      }
    }

    // --------------------------------
    // DELETE USER FROM MONGODB
    // --------------------------------

    await User.findByIdAndDelete(req.user.userId);

    return res.status(200).json({
      message: "Account deleted successfully",
    });

  } catch (error) {
    console.error("deleteAccount error:", error);

    return res.status(500).json({
      message: "Failed to delete account. Please try again.",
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
  deleteAccount,
};
