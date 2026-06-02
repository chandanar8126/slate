import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function CreatePost() {
  const navigate = useNavigate();

  const [postData, setPostData] = useState({
    title: "",
    content: "",
  });

  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setPostData({
      ...postData,
      [e.target.name]: e.target.value,
    });
  };

  // REMOVE IMAGE
  const removeImage = (index) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handlePublish = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        alert("Please login first");
        return;
      }

      if (!postData.title || !postData.content) {
        alert("Title and Content are required");
        return;
      }

      setLoading(true);

      const formData = new FormData();

      formData.append("title", postData.title);
      formData.append("content", postData.content);

      images.forEach((image) => {
        formData.append("images", image);
      });

      const res = await axios.post(
        "http://localhost:5000/api/posts",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("POST CREATED:", res.data);

      alert("Post Published Successfully 🚀");
      navigate("/");
    } catch (error) {
      console.log(error.response?.data || error);
      alert(error?.response?.data?.message || "Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white px-6 py-14">
      <div className="max-w-4xl mx-auto">

        <h1 className="text-5xl font-bold mb-10">
          Create New Post
        </h1>

        {/* TITLE */}
        <input
          type="text"
          name="title"
          value={postData.title}
          onChange={handleChange}
          placeholder="Enter post title..."
          className="w-full p-5 mb-6 rounded-2xl bg-zinc-900 border border-zinc-800 outline-none text-xl"
        />

        {/* CONTENT */}
        <textarea
          rows="12"
          name="content"
          value={postData.content}
          onChange={handleChange}
          placeholder="Write your story..."
          className="w-full p-5 mb-6 rounded-2xl bg-zinc-900 border border-zinc-800 outline-none"
        />

        {/* IMAGE UPLOAD */}
        <div className="mb-6">
          <label className="block mb-2 text-gray-300">
            Upload Images
          </label>

          <input
            type="file"
            multiple
            accept="image/*"
            onChange={(e) => {
              const newImages = Array.from(e.target.files);
              setImages((prev) => [...prev, ...newImages]);
              e.target.value = null;
            }}
            className="w-full bg-zinc-900 p-3 rounded-xl border border-zinc-800"
          />
        </div>

        {/* IMAGE PREVIEW */}
        {images.length > 0 && (
          <div className="flex flex-wrap gap-4 mb-6">

            {images.map((img, index) => (
              <div key={index} className="relative">

                <img
                  src={URL.createObjectURL(img)}
                  alt="preview"
                  className="w-32 h-32 object-cover rounded-xl border border-zinc-700"
                />

                {/* REMOVE BUTTON */}
                <button
                  onClick={() => removeImage(index)}
                  className="absolute top-1 right-1 bg-red-600 text-white text-xs px-2 py-1 rounded-full"
                >
                  ✕
                </button>

              </div>
            ))}

          </div>
        )}

        {/* COUNT */}
        {images.length > 0 && (
          <p className="text-green-400 mb-6">
            {images.length} image(s) selected
          </p>
        )}

        {/* BUTTON */}
        <button
          onClick={handlePublish}
          disabled={loading}
          className={`px-8 py-4 rounded-2xl font-semibold transition ${loading
              ? "bg-gray-600"
              : "bg-purple-600 hover:bg-purple-700"
            }`}
        >
          {loading ? "Publishing..." : "Publish Post"}
        </button>

      </div>
    </div>
  );
}

export default CreatePost;