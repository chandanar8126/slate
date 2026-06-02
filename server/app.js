const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const postRoutes = require("./routes/postRoutes");

const app = express();

// DB
connectDB();

// MIDDLEWARE
app.use(cors());
app.use(express.json());

// STATIC FILES (IMPORTANT FOR IMAGES)
app.use("/uploads", express.static("uploads"));

// ROUTES
app.use("/api/auth", authRoutes);
app.use("/api/posts", postRoutes);

// HOME
app.get("/", (req, res) => {
  res.send("Slate Backend Running");
});

// GLOBAL ERROR HANDLER (MUST BE LAST)
app.use((err, req, res, next) => {
  console.log("GLOBAL ERROR:", err);
  res.status(500).json({ message: err.message });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});