const User = require("../models/User");
const cloudinary = require("../config/cloudinary");

const getMyProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.userId).select("-password");

        if (!user) {
            return res.status(404).json({
                message: "User not found",
            });
        }

        res.status(200).json(user);

    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const updateProfile = async (req, res) => {
    try {
        if (req.body.username) {
            return res.status(400).json({
                message: "Username cannot be changed",
            });
        }
        const { name, bio, skills } = req.body;

        const user = await User.findByIdAndUpdate(
            req.user.userId,
            {
                name,
                bio,
                skills,
            },
            {
                new: true,
            }
        ).select("-password");

        res.status(200).json({
            message: "Profile updated successfully",
            user,
        });

    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const uploadResume = async (req, res) => {
    console.log("UPLOAD ROUTE HIT");
    console.log("FILE:", req.file);

    console.log("CLOUD NAME:", process.env.CLOUDINARY_CLOUD_NAME);
    console.log("API KEY:", process.env.CLOUDINARY_API_KEY);
    try {
        console.log(req.file);
        if (!req.file) {
            return res.status(400).json({
                message: "No file uploaded",
            });
        }

        const result = await new Promise((resolve, reject) => {
            cloudinary.uploader.upload_stream(
                {
                    resource_type: "raw",
                    folder: "onlyresume",
                    public_id: `${Date.now()}-${req.file.originalname}`,
                },
                (error, result) => {
                    if (error) reject(error);
                    else resolve(result);
                }
            ).end(req.file.buffer);
        });
        console.log("CLOUDINARY RESULT:");
        console.log(result);

        const user = await User.findByIdAndUpdate(
            req.user.userId,
            {
                resumeUrl: result.secure_url,
                resumeOriginalName: req.file.originalname,
                resumeUploadedAt: new Date(),
            },
            {
                new: true,
            }
        ).select("-password");

        res.status(200).json({
            message: "Resume uploaded successfully",
            resumeUrl: user.resumeUrl,
        });

    } catch (error) {
        console.log("UPLOAD ERROR:");
        console.log(error);

        res.status(500).json({
            message: error.message,
            error: error,
        });
    }
};

const getUserProfile = async (req, res) => {
    try {
        const user = await User.findOneAndUpdate(
            {
                username: req.params.username,
            },
            {
                $inc: { views: 1 },
            },
            {
                new: true,
            }
        ).select("-password");

        if (!user) {
            return res.status(404).json({
                message: "User not found",
            });
        }

        res.status(200).json(user);

    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const searchUsers = async (req, res) => {
    try {
        const query = req.query.q;

        if (!query) {
            return res.status(400).json({
                message: "Search query required",
            });
        }

        const users = await User.find({
            $or: [
                {
                    username: {
                        $regex: query,
                        $options: "i",
                    },
                },
                {
                    name: {
                        $regex: query,
                        $options: "i",
                    },
                },
                {
                    bio: {
                        $regex: query,
                        $options: "i",
                    },
                },
                {
                    skills: {
                        $regex: query,
                        $options: "i",
                    },
                },
            ],
        }).select("-password");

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
    getUserProfile,
    searchUsers
};