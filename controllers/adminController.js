
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const adminLogin = (req, res) => {
  const { code } = req.body || {};

  if (!process.env.ADMIN_CODE || !process.env.ADMIN_JWT_SECRET) {
    return res.status(500).json({
      message: "Admin authentication is not configured",
    });
  }

  if (
    typeof code !== "string" ||
    code.length > 256 ||
    code !== process.env.ADMIN_CODE
  ) {
    return res.status(401).json({ message: "Invalid admin code" });
  }

  const token = jwt.sign(
    { role: "admin" },
    process.env.ADMIN_JWT_SECRET,
    {
      expiresIn: "30m",
      issuer: "onlyresume",
      audience: "onlyresume-admin",
    }
  );

  return res.json({ token, expiresIn: 1800 });
};

const getAdminUsers = async (req, res) => {
  try {
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(
      50,
      Math.max(1, parseInt(req.query.limit, 10) || 20)
    );

    const search =
      typeof req.query.search === "string"
        ? req.query.search.trim().slice(0, 100)
        : "";

    const filter = {};

    if (search) {
      const escaped = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

      filter.$or = [
        { username: { $regex: escaped, $options: "i" } },
        { name: { $regex: escaped, $options: "i" } },
      ];
    }

    const [users, totalUsers] = await Promise.all([
      User.find(filter)
        .select("username name profilePicture createdAt")
        .sort({ createdAt: -1, _id: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),

      User.countDocuments(filter),
    ]);

    return res.json({
      users,
      totalUsers,
      page,
      limit,
      totalPages: Math.ceil(totalUsers / limit),
    });
  } catch (error) {
    console.error("Admin user listing failed:", error.message);

    return res.status(500).json({
      message: "Unable to retrieve users",
    });
  }
};

module.exports = { adminLogin, getAdminUsers };
