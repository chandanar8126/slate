import { Link } from "react-router-dom";

function BlogCard({ blog }) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">

      {/* IMAGE */}
      {blog.image && (
        <img
          src={blog.image}
          alt={blog.title}
          className="w-full h-48 object-cover rounded-xl mb-4"
        />
      )}

      {/* CATEGORY */}
      <span className="text-sm bg-purple-600 px-3 py-1 rounded-full">
        {blog.category}
      </span>

      {/* TITLE */}
      <h3 className="text-xl font-bold mt-4 mb-2">
        {blog.title}
      </h3>

      {/* SUMMARY */}
      <p className="text-gray-400 mb-4">
        {blog.summary}
      </p>

      <div className="flex justify-between items-center">

        {/* CLICKABLE AUTHOR */}
        <Link
          to={`/user/${blog.userId}`}
          className="text-purple-400 text-sm hover:text-purple-300"
        >
          By {blog.author}
        </Link>

        {/* READ BUTTON */}
        <Link
          to={`/post/${blog.id}`}
          className="bg-zinc-800 px-4 py-2 rounded-xl hover:bg-zinc-700"
        >
          Read
        </Link>

      </div>
    </div>
  );
}

export default BlogCard;