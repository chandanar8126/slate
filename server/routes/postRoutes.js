const express = require("express");

const {
  createPost,
  getPosts,
  getPost,
} = require("../controllers/postController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, createPost);

router.get("/", getPosts);

router.get("/:id", getPost);

module.exports = router;