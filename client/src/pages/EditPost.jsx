import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function EditPost() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    content: "",
  });

  useEffect(() => {
    fetchPost();
  }, []);

  const fetchPost = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/posts/${id}`
      );

      setFormData({
        title: res.data.title,
        content: res.data.content,
      });

    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleUpdate = async () => {
    try {
      const token = localStorage.getItem("token");

      await axios.put(
        `http://localhost:5000/api/posts/${id}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Post Updated Successfully");

      navigate(`/post/${id}`);

    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Update Failed"
      );
    }
  };

  return (
    <div className="min-h-screen bg-black text-white px-6 py-14">

      <div className="max-w-4xl mx-auto">

        <h1 className="text-5xl font-bold mb-10">
          Edit Post
        </h1>

        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Enter post title..."
          className="w-full p-5 mb-6 rounded-2xl bg-zinc-900 border border-zinc-800 outline-none text-xl"
        />

        <textarea
          rows="12"
          name="content"
          value={formData.content}
          onChange={handleChange}
          placeholder="Write your story..."
          className="w-full p-5 mb-6 rounded-2xl bg-zinc-900 border border-zinc-800 outline-none"
        />

        <button
          onClick={handleUpdate}
          className="bg-green-600 hover:bg-green-700 px-8 py-4 rounded-2xl font-semibold transition"
        >
          Update Post
        </button>

      </div>

    </div>
  );
}

export default EditPost;