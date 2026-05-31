import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

function Post() {
  const { id } = useParams();

  const [post, setPost] = useState(null);

  useEffect(() => {
    fetchPost();
  }, []);

  const fetchPost = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/posts/${id}`
      );

      setPost(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  if (!post) {
    return (
      <div className="min-h-screen bg-black text-white flex justify-center items-center">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white px-6 md:px-20 py-16">

      <div className="max-w-4xl mx-auto">

        <p className="text-purple-500 mb-4">
          Slate Post
        </p>

        <h1 className="text-5xl font-bold mb-6 leading-tight">
          {post.title}
        </h1>

        <div className="flex gap-4 text-gray-400 mb-10">

          <span>
            By {post.user?.username || "Anonymous"}
          </span>

          <span>•</span>

          <span>
            {new Date(post.createdAt).toLocaleDateString()}
          </span>

        </div>

        <div className="space-y-6 text-gray-300 leading-8 text-lg">

          <p>
            {post.content}
          </p>

        </div>

      </div>

    </div>
  );
}

export default Post;