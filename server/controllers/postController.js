const Post = require("../models/Post");
const User = require("../models/User");

// CREATE POST (LOCAL FILES ONLY)
const createPost = async (req, res) => {
  try {
    console.log("BODY:", req.body);
    console.log("FILES:", req.files);

    const { title, content } = req.body;

    let imageUrls = [];

    if (req.files && req.files.length > 0) {
      imageUrls = req.files.map((file) => {
        return `http://localhost:5000/uploads/${file.filename}`;
      });
    }

    const post = await Post.create({
      title,
      content,
      images: imageUrls,
      user: req.user._id,
    });

    res.status(201).json(post);
  } catch (error) {
    console.log("CREATE POST ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};

// GET ALL POSTS
const getPosts = async (req, res) => {
  const posts = await Post.find()
    .populate("user", "username email")
    .sort({ createdAt: -1 });

  res.json(posts);
};

// GET SINGLE POST
const getPost = async (req, res) => {
  const post = await Post.findById(req.params.id).populate("user", "username email");

  if (!post) return res.status(404).json({ message: "Post not found" });

  res.json(post);
};

// UPDATE POST
const updatePost = async (req, res) => {
  try {
    console.log("BODY:", req.body);
    console.log("FILES:", req.files);
    const { title, content, existingImages } = req.body;

    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    if (post.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "Not authorized" });
    }

    post.title = title || post.title;
    post.content = content || post.content;

    let finalImages = [];

    // existing images from frontend
    if (existingImages) {
      try {
        finalImages = JSON.parse(existingImages);
      } catch {
        finalImages = [];
      }
    }

    // NEW IMAGES 
    if (req.files && req.files.length > 0) {
      const newImages = req.files.map((file) => {
        return `http://localhost:5000/uploads/${file.filename}`;
      });

      finalImages = [...finalImages, ...newImages];
    }

    post.images = finalImages;

    await post.save();

    res.status(200).json(post);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
};

// DELETE POST
const deletePost = async (req, res) => {
  const post = await Post.findById(req.params.id);

  if (!post) return res.status(404).json({ message: "Post not found" });

  if (post.user.toString() !== req.user._id.toString()) {
    return res.status(401).json({ message: "Not authorized" });
  }

  await post.deleteOne();

  res.json({ message: "Post deleted" });
};

// MY POSTS
const getMyPosts = async (req, res) => {
  const posts = await Post.find({ user: req.user._id });
  res.json(posts);
};

// LIKE
const likePost = async (req, res) => {
  const post = await Post.findById(req.params.id);

  if (!post) return res.status(404).json({ message: "Post not found" });

  const liked = post.likes.includes(req.user._id);

  if (liked) {
    post.likes = post.likes.filter(
      (id) => id.toString() !== req.user._id.toString()
    );
  } else {
    post.likes.push(req.user._id);
  }

  await post.save();

  res.json({ likes: post.likes.length, liked: !liked });
};

// COMMENT
const addComment = async (req, res) => {
  const post = await Post.findById(req.params.id);

  if (!post) return res.status(404).json({ message: "Post not found" });

  post.comments.push({
    user: req.user._id,
    username: req.user.username,
    text: req.body.text,
  });

  await post.save();

  res.json(post.comments);
};

// SAVE
const savePost = async (req, res) => {
  const user = await User.findById(req.user._id);

  const exists = user.savedPosts.includes(req.params.id);

  if (exists) {
    user.savedPosts = user.savedPosts.filter(
      (id) => id.toString() !== req.params.id
    );
  } else {
    user.savedPosts.push(req.params.id);
  }

  await user.save();

  res.json({ saved: !exists });
};

// SAVED POSTS
const getSavedPosts = async (req, res) => {
  const user = await User.findById(req.user._id).populate("savedPosts");
  res.json(user.savedPosts);
};

module.exports = {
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
};