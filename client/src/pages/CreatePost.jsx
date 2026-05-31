import { useState } from "react";
import axios from "axios";

function CreatePost() {
  const [postData, setPostData] = useState({
    title: "",
    content: "",
  });

  const handleChange = (e) => {
    setPostData({
      ...postData,
      [e.target.name]: e.target.value,
    });
  };

  const handlePublish = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        alert("Please login first");
        return;
      }

      await axios.post(
        "http://localhost:5000/api/posts",
        postData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Post Published Successfully 🚀");

      window.location.href = "/";
    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Failed to publish post"
      );
    }
  };

  return (
    <div className="min-h-screen bg-black text-white px-6 py-14">

      <div className="max-w-4xl mx-auto">

        <h1 className="text-5xl font-bold mb-10">
          Create New Post
        </h1>

        <input
          type="text"
          name="title"
          value={postData.title}
          onChange={handleChange}
          placeholder="Enter post title..."
          className="w-full p-5 mb-6 rounded-2xl bg-zinc-900 border border-zinc-800 outline-none text-xl"
        />

        <textarea
          rows="12"
          name="content"
          value={postData.content}
          onChange={handleChange}
          placeholder="Write your story..."
          className="w-full p-5 mb-6 rounded-2xl bg-zinc-900 border border-zinc-800 outline-none"
        />

        <button
          onClick={handlePublish}
          className="bg-purple-600 hover:bg-purple-700 px-8 py-4 rounded-2xl font-semibold transition"
        >
          Publish Post
        </button>

      </div>

    </div>
  );
}

export default CreatePost;