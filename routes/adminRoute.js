
const express = require("express");
const rateLimit = require("express-rate-limit");

const adminMiddleware = require("../middleware/adminMiddleware");
const {
  adminLogin,
  getAdminUsers,
} = require("../controllers/adminController");

const router = express.Router();

const adminLoginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: "Too many attempts. Please try again later." },
});

router.post("/login", adminLoginLimiter, adminLogin);
router.get("/users", adminMiddleware, getAdminUsers);

module.exports = router;
