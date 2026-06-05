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

  const [existingImages, setExistingImages] = useState([]);
  const [newImages, setNewImages] = useState([]);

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

      setExistingImages(res.data.images || []);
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

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);

    setNewImages((prev) => [
      ...prev,
      ...files,
    ]);
  };

  const removeExistingImage = (index) => {
    setExistingImages((prev) =>
      prev.filter((_, i) => i !== index)
    );
  };

  const removeNewImage = (index) => {
    setNewImages((prev) =>
      prev.filter((_, i) => i !== index)
    );
  };

  const handleUpdate = async () => {
    try {
      const token = localStorage.getItem("token");

      const formDataObj = new FormData();

      formDataObj.append(
        "title",
        formData.title
      );

      formDataObj.append(
        "content",
        formData.content
      );

      formDataObj.append(
        "existingImages",
        JSON.stringify(existingImages)
      );

      newImages.forEach((img) => {
        formDataObj.append("images", img);
      });

      await axios.put(
        `http://localhost:5000/api/posts/${id}`,
        formDataObj,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Post Updated Successfully 🚀");

      navigate(`/post/${id}`);
    } catch (error) {
      console.log(error);

      alert(
        error?.response?.data?.message ||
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
          placeholder="Title"
          className="w-full p-5 mb-6 rounded-2xl bg-zinc-900"
        />

        <textarea
          rows="10"
          name="content"
          value={formData.content}
          onChange={handleChange}
          placeholder="Content"
          className="w-full p-5 mb-6 rounded-2xl bg-zinc-900"
        />

        <p className="mb-3 text-gray-400">
          Existing Images
        </p>

        <div className="flex flex-wrap gap-3 mb-6">

          {existingImages.map((img, i) => (
            <div
              key={i}
              className="relative"
            >
              <img
                src={`http://localhost:5000/uploads/${img}`}
                alt="post"
                className="w-28 h-28 object-cover rounded-xl border border-zinc-700"
              />

              <button
                onClick={() =>
                  removeExistingImage(i)
                }
                className="absolute -top-2 -right-2 bg-red-600 w-6 h-6 rounded-full"
              >
                ✕
              </button>
            </div>
          ))}

        </div>

        <input
          type="file"
          multiple
          accept="image/*"
          onChange={handleImageChange}
          className="mb-4"
        />

        <div className="flex flex-wrap gap-3 mb-8">

          {newImages.map((img, i) => (
            <div
              key={i}
              className="relative"
            >
              <img
                src={URL.createObjectURL(img)}
                alt="preview"
                className="w-28 h-28 object-cover rounded-xl border border-zinc-700"
              />

              <button
                onClick={() =>
                  removeNewImage(i)
                }
                className="absolute -top-2 -right-2 bg-red-600 w-6 h-6 rounded-full"
              >
                ✕
              </button>
            </div>
          ))}

        </div>

        <button
          onClick={handleUpdate}
          className="bg-green-600 px-6 py-3 rounded-xl"
        >
          Update Post
        </button>

      </div>
    </div>
  );
}

export default EditPost;