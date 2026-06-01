const express = require("express");

const {
  createPost,
  getPosts,
  getPost,
  updatePost,
  deletePost,
  getMyPosts,
} = require("../controllers/postController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, createPost);

router.get("/", getPosts);

router.get("/:id", getPost);

router.put("/:id", protect, updatePost);

router.delete("/:id", protect, deletePost);

router.get("/user/my-posts", protect, getMyPosts);

module.exports = router;