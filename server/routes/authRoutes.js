const express = require("express");

const {
  registerUser,
  loginUser,
  getProfile,
  getSavedPosts,
  getUserProfile,
} = require("../controllers/authController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/register", registerUser);

router.post("/login", loginUser);

router.get("/profile", protect, getProfile);

router.get("/saved-posts", protect, getSavedPosts);

router.get("/user/:id", getUserProfile);

module.exports = router;