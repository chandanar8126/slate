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

  const currentUser = JSON.parse(
    localStorage.getItem("user") || "{}"
  );

  useEffect(() => {
    fetchPost();
  }, []);

  // ---------------- FETCH POST ----------------
  const fetchPost = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/posts/${id}`
      );

      const data = res.data;
      setPost(data);
      setLikes(data.likes?.length || 0);

      // ---------------- OWNER CHECK (FIXED) ----------------
      const userId = currentUser?._id || currentUser?.id;
      const postUserId =
        typeof data.user === "object"
          ? data.user?._id
          : data.user;

      setIsOwner(String(userId) === String(postUserId));

      // ---------------- LIKE CHECK ----------------
      if (userId && data.likes) {
        setLiked(
          data.likes.some(
            (l) => String(l) === String(userId)
          )
        );
      }

      // ---------------- SAVED CHECK ----------------
      if (userId && token) {
        const savedRes = await axios.get(
          "http://localhost:5000/api/posts/saved",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const savedIds = savedRes.data.map((p) =>
          String(p._id)
        );

        setSaved(savedIds.includes(String(id)));
      }
    } catch (error) {
      console.log(error);
    }
  };

  // ---------------- LIKE ----------------
  const handleLike = async () => {
    try {
      if (!token) return alert("Please login first");

      const res = await axios.put(
        `http://localhost:5000/api/posts/${id}/like`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setLikes(res.data.likes);
      setLiked(res.data.liked);
    } catch (error) {
      console.log(error);
    }
  };

  // ---------------- COMMENT ----------------
  const handleComment = async () => {
    try {
      if (!token) return alert("Please login first");
      if (!commentText.trim()) return;

      await axios.post(
        `http://localhost:5000/api/posts/${id}/comment`,
        { text: commentText },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setCommentText("");
      fetchPost();
    } catch (error) {
      console.log(error);
    }
  };

  // ---------------- SAVE ----------------
  const handleSave = async () => {
    try {
      if (!token) return alert("Login first");

      const res = await axios.put(
        `http://localhost:5000/api/posts/${id}/save`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setSaved(res.data.saved);
    } catch (error) {
      console.log(error);
    }
  };

  // ---------------- SHARE ----------------
  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    alert("Link copied!");
  };

  // ---------------- DELETE ----------------
  const handleDelete = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this post?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(
        `http://localhost:5000/api/posts/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Post deleted");
      navigate("/");
    } catch (error) {
      alert(
        error.response?.data?.message || "Delete failed"
      );
    }
  };

  // ---------------- LOADING ----------------
  if (!post) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        Loading...
      </div>
    );
  }

  // ---------------- UI ----------------
  return (
    <div className="min-h-screen bg-black text-white px-6 md:px-20 py-16">
      <div className="max-w-4xl mx-auto">

        <h1 className="text-5xl font-bold mb-6">
          {post.title}
        </h1>

        <p className="text-gray-400 mb-8">
          By {post.user?.username || "Anonymous"} •{" "}
          {new Date(post.createdAt).toLocaleDateString()}
        </p>

        <p className="text-gray-300 text-lg mb-10">
          {post.content}
        </p>

        {/* ACTION BAR */}
        <div className="flex justify-between items-center border-y border-zinc-800 py-5 mb-4">

          <div className="flex gap-8 text-2xl">

            <button
              onClick={handleLike}
              className={liked ? "text-red-500" : ""}
            >
              <FaHeart />
            </button>

            <button
              onClick={() =>
                setShowComments(!showComments)
              }
            >
              <FaRegComment />
            </button>

            <button onClick={handleShare}>
              <FaPaperPlane />
            </button>
          </div>

          <button onClick={handleSave} className="text-2xl">
            {saved ? (
              <FaBookmark />
            ) : (
              <FaRegBookmark />
            )}
          </button>
        </div>

        <p className="text-gray-400">
          {likes} Likes • {post.comments?.length || 0} Comments
        </p>

        {/* COMMENTS */}
        {showComments && (
          <div className="mt-8 bg-zinc-900 p-6 rounded-xl">

            <div className="flex gap-3 mb-6">
              <input
                value={commentText}
                onChange={(e) =>
                  setCommentText(e.target.value)
                }
                className="flex-1 bg-zinc-800 p-3 rounded-xl"
                placeholder="Write a comment..."
              />

              <button
                onClick={handleComment}
                className="bg-purple-600 px-5 rounded-xl"
              >
                Post
              </button>
            </div>

            <div className="space-y-4">
              {post.comments?.map((c) => (
                <div
                  key={c._id}
                  className="bg-zinc-800 p-4 rounded-xl"
                >
                  <p className="text-purple-400 font-semibold">
                    {c.username}
                  </p>
                  <p>{c.text}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* OWNER BUTTONS (FIXED) */}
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