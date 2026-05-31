import { Link } from "react-router-dom";

function BlogCard({ blog }) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-7 hover:border-purple-500 hover:-translate-y-2 transition duration-300">

      <span className="text-sm bg-purple-600 px-3 py-1 rounded-full">
        {blog.category}
      </span>

      <h3 className="text-2xl font-bold mt-5 mb-4">
        {blog.title}
      </h3>

      <p className="text-gray-400 mb-6">
        {blog.summary}
      </p>

      <div className="flex justify-between items-center">

        <span className="text-sm text-purple-400">
          By {blog.author}
        </span>

        <Link
          to={`/post/${blog.id}`}
          className="text-sm bg-zinc-800 hover:bg-purple-600 px-4 py-2 rounded-xl transition"
        >
          Read More
        </Link>

      </div>

    </div>
  );
}

export default BlogCard;