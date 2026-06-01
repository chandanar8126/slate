const express = require("express");

const {
  createPost,
  getPosts,
  getPost,
  updatePost,
  deletePost,
  getMyPosts,
  likePost,
  addComment,
  savePost,
  getSavedPosts,
} = require("../controllers/postController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

// Create Post
router.post("/", protect, createPost);

// My Posts
router.get("/user/my-posts", protect, getMyPosts);

// Saved Posts
router.get("/saved", protect, getSavedPosts);

// All Posts
router.get("/", getPosts);

// Single Post
router.get("/:id", getPost);

// Update Post
router.put("/:id", protect, updatePost);

// Delete Post
router.delete("/:id", protect, deletePost);

// Like / Unlike
router.put("/:id/like", protect, likePost);

// Save / Unsave
router.put("/:id/save", protect, savePost);

// Comment
router.post("/:id/comment", protect, addComment);

module.exports = router;