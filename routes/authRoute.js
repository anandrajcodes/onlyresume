const express = require("express");
const router = express.Router();

const {
  signup,
  login,
  checkUsername,
} = require("../controllers/authController");


router.post("/signup", signup);
router.post("/login", login);
router.get(
  "/check-username/:username",
  checkUsername
);

module.exports = router;