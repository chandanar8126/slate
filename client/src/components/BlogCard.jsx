import { Link } from "react-router-dom";

function BlogCard({ blog }) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">

      {/* IMAGE PREVIEW */}
      {blog.image && (
        <img
          src={blog.image}
          className="w-full h-48 object-cover rounded-xl mb-4"
        />
      )}

      <span className="text-sm bg-purple-600 px-3 py-1 rounded-full">
        {blog.category}
      </span>

      <h3 className="text-xl font-bold mt-4 mb-2">
        {blog.title}
      </h3>

      <p className="text-gray-400 mb-4">
        {blog.summary}
      </p>

      <div className="flex justify-between items-center">

        <span className="text-purple-400 text-sm">
          By {blog.author}
        </span>

        <Link
          to={`/post/${blog.id}`}
          className="bg-zinc-800 px-4 py-2 rounded-xl"
        >
          Read
        </Link>

      </div>
    </div>
  );
}

export default BlogCard;