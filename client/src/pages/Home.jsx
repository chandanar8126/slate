import { useEffect, useState } from "react";
import axios from "axios";
import BlogCard from "../components/BlogCard";

function Home() {
  const [blogs, setBlogs] = useState([]);
  const [filteredBlogs, setFilteredBlogs] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPosts();
  }, []);

  useEffect(() => {
    const filtered = blogs.filter((blog) =>
      blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      blog.content.toLowerCase().includes(searchTerm.toLowerCase())
    );

    setFilteredBlogs(filtered);
  }, [searchTerm, blogs]);

  const fetchPosts = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/posts"
      );

      setBlogs(res.data);
      setFilteredBlogs(res.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">

      {/* HERO SECTION */}
      <section className="text-center px-6 py-24">

        <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
          Write.
          <span className="text-purple-500"> Share.</span>
          Inspire.
        </h1>

        <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10">
          Slate is a modern platform where creators, developers,
          and writers share ideas with the world beautifully.
        </p>

        <button className="bg-purple-600 hover:bg-purple-700 px-8 py-4 rounded-2xl text-lg font-semibold transition duration-300">
          Start Writing
        </button>

      </section>

      {/* SEARCH BAR */}
      <div className="max-w-2xl mx-auto mb-16">

        <input
          type="text"
          placeholder="Search articles..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl px-6 py-4 outline-none text-white"
        />

      </div>

      {/* POSTS SECTION */}
      <section className="px-6 md:px-14 pb-20">

        <div className="flex justify-between items-center mb-10">

          <h2 className="text-3xl font-bold">
            Latest Posts
          </h2>

          <p className="text-gray-400">
            {filteredBlogs.length} Post(s)
          </p>

        </div>

        {loading ? (
          <p className="text-center text-gray-400">
            Loading posts...
          </p>
        ) : filteredBlogs.length === 0 ? (
          <p className="text-center text-gray-400">
            No matching posts found.
          </p>
        ) : (
          <div className="grid md:grid-cols-3 gap-8">

            {filteredBlogs.map((blog) => (
              <BlogCard
                key={blog._id}
                blog={{
                  id: blog._id,
                  title: blog.title,
                  summary: blog.content,
                  author: blog.user?.username || "Anonymous",
                  userId: blog.user?._id,
                  category: "Slate",

                  // ✅ ONLY ADDITION (IMAGE PREVIEW SUPPORT)
                  image: blog.images?.[0] || null,
                }}
              />
            ))}

          </div>
        )}

      </section>

    </div>
  );
}

export default Home;