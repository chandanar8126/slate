const express = require("express");
const upload = require("../middleware/uploadMiddleware");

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
router.post(
  "/",
  protect,
  (req, res, next) => {
    console.log(" ROUTE HIT: CREATE POST");
    next();
  },
  upload.array("images", 10),
  createPost
);

// My Posts
router.get("/user/my-posts", protect, getMyPosts);

// Saved Posts
router.get("/saved", protect, getSavedPosts);

// All Posts
router.get("/", getPosts);

// Single Post
router.get("/:id", getPost);

// Update Post
router.put(
  "/:id",
  protect,
  upload.array("images", 10),
  updatePost
);

// Delete Post
router.delete("/:id", protect, deletePost);

// Like / Unlike
router.put("/:id/like", protect, likePost);

// Save / Unsave
router.put("/:id/save", protect, savePost);

// Comment
router.post("/:id/comment", protect, addComment);

module.exports = router;