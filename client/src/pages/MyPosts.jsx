import { useEffect, useState } from "react";
import axios from "axios";
import BlogCard from "../components/BlogCard";

function MyPosts() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetchMyPosts();
  }, []);

  const fetchMyPosts = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:5000/api/posts/user/my-posts",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setPosts(res.data);

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white px-6 py-14">

      <div className="max-w-6xl mx-auto">

        <h1 className="text-5xl font-bold mb-10">
          My Posts
        </h1>

        {posts.length === 0 ? (
          <p className="text-gray-400">
            No posts created yet.
          </p>
        ) : (
          <div className="grid md:grid-cols-3 gap-8">

            {posts.map((post) => (
              <BlogCard
                key={post._id}
                blog={{
                  id: post._id,
                  title: post.title,
                  summary: post.content,
                  author: "You",
                  category: "Slate",
                }}
              />
            ))}

          </div>
        )}

      </div>

    </div>
  );
}

export default MyPosts;