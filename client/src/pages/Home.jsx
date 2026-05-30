import BlogCard from "../components/BlogCard";
function Home() {
  const blogs = [
    {
      id: 1,
      title: "Mastering React in 2026",
      summary:
        "Learn modern React concepts including hooks, routing, and component architecture.",
      author: "Chandana",
      category: "React",
    },
    {
      id: 2,
      title: "Why Tailwind CSS Changed Frontend",
      summary:
        "Discover how utility-first CSS is helping developers build faster and cleaner UIs.",
      author: "Rahul",
      category: "CSS",
    },
    {
      id: 3,
      title: "Building Full Stack Apps",
      summary:
        "Understand how frontend and backend work together in real-world applications.",
      author: "Ananya",
      category: "Full Stack",
    },
  ];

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
      <div className="max-w-2xl mx-auto mb-16">

  <input
    type="text"
    placeholder="Search articles..."
    className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl px-6 py-4 outline-none text-white"
  />

</div>

      {/* FEATURED SECTION */}

      <section className="px-6 md:px-14 pb-20">

        <div className="flex justify-between items-center mb-10">

          <h2 className="text-3xl font-bold">
            Featured Posts
          </h2>

          <p className="text-gray-400">
            Explore trending blogs
          </p>

        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {blogs.map((blog) => (
            <BlogCard key={blog.id} blog={blog} />
      ))}

        </div>

      </section>

    </div>
  );
}

export default Home;