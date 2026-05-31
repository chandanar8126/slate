const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");

const postRoutes = require("./routes/postRoutes");

dotenv.config();

console.log("URI EXISTS:", !!process.env.MONGO_URI);
console.log("URI STARTS WITH:", process.env.MONGO_URI?.substring(0, 40));

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/posts", postRoutes);

app.get("/", (req, res) => {
  res.send("Slate Backend Running ");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});