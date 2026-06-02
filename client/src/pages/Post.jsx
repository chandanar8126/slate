import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";

import {
  FaHeart,
  FaRegComment,
  FaRegBookmark,
  FaBookmark,
  FaPaperPlane,
} from "react-icons/fa";

function Post() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [post, setPost] = useState(null);
  const [likes, setLikes] = useState(0);
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [isOwner, setIsOwner] = useState(false);

  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState("");

  const token = localStorage.getItem("token");
  const currentUser = JSON.parse(localStorage.getItem("user") || "{}");

  useEffect(() => {
    fetchPost();
  }, []);

  const fetchPost = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/posts/${id}`
      );

      const data = res.data;
      setPost(data);
      setLikes(data.likes?.length || 0);

      const userId = currentUser?._id || currentUser?.id;
      const postUserId =
        typeof data.user === "object" ? data.user?._id : data.user;

      setIsOwner(String(userId) === String(postUserId));

      if (userId && data.likes) {
        setLiked(data.likes.some((l) => String(l) === String(userId)));
      }

      if (userId && token) {
        const savedRes = await axios.get(
          "http://localhost:5000/api/posts/saved",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        const savedIds = savedRes.data.map((p) => String(p._id));
        setSaved(savedIds.includes(String(id)));
      }
    } catch (err) {
      console.log(err);
    }
  };

  const handleLike = async () => {
    const res = await axios.put(
      `http://localhost:5000/api/posts/${id}/like`,
      {},
      { headers: { Authorization: `Bearer ${token}` } }
    );

    setLikes(res.data.likes);
    setLiked(res.data.liked);
  };

  const handleSave = async () => {
    const res = await axios.put(
      `http://localhost:5000/api/posts/${id}/save`,
      {},
      { headers: { Authorization: `Bearer ${token}` } }
    );

    setSaved(res.data.saved);
  };

  const handleDelete = async () => {
    await axios.delete(
      `http://localhost:5000/api/posts/${id}`,
      { headers: { Authorization: `Bearer ${token}` } }
    );

    alert("Post deleted");
    navigate("/");
  };

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white bg-black">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white px-6 md:px-20 py-16">
      <div className="max-w-4xl mx-auto">

        <h1 className="text-5xl font-bold mb-4">
          {post.title}
        </h1>

        <p className="text-purple-400 mb-6">
          By {post.user?.username}
        </p>

        <p className="text-gray-300 text-lg mb-6">
          {post.content}
        </p>

        {/* ✅ FULL IMAGE DISPLAY (FIXED) */}
        {post.images?.length > 0 && (
          <div className="space-y-6 mb-10">
            {post.images.map((img, i) => (
              <img
                key={i}
                src={img}
                alt="post"
                className="w-full rounded-2xl object-cover"
              />
            ))}
          </div>
        )}

        {/* ACTIONS */}
        <div className="flex justify-between border-y border-zinc-800 py-5 mb-4">

          <div className="flex gap-6 text-2xl">

            <button onClick={handleLike}>
              <FaHeart className={liked ? "text-red-500" : ""} />
            </button>

            <button onClick={() => setShowComments(!showComments)}>
              <FaRegComment />
            </button>

            <button>
              <FaPaperPlane />
            </button>

          </div>

          <button onClick={handleSave} className="text-2xl">
            {saved ? <FaBookmark /> : <FaRegBookmark />}
          </button>
        </div>

        <p className="text-gray-400 mb-6">
          {likes} Likes • {post.comments?.length || 0} Comments
        </p>

        {/* COMMENTS */}
        {showComments && (
          <div className="bg-zinc-900 p-6 rounded-xl">
            <input
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              className="w-full p-3 bg-zinc-800 rounded-xl mb-4"
              placeholder="Write comment..."
            />

            <div className="space-y-3">
              {post.comments?.map((c) => (
                <div key={c._id} className="bg-zinc-800 p-3 rounded-xl">
                  <p className="text-purple-400">{c.username}</p>
                  <p>{c.text}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* OWNER BUTTONS */}
        {isOwner && (
          <div className="flex gap-4 mt-8">
            <Link
              to={`/edit/${post._id}`}
              className="bg-blue-600 px-6 py-3 rounded-xl"
            >
              Edit
            </Link>

            <button
              onClick={handleDelete}
              className="bg-red-600 px-6 py-3 rounded-xl"
            >
              Delete
            </button>
          </div>
        )}

      </div>
    </div>
  );
}

export default Post;