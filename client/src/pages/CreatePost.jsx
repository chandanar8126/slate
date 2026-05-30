function CreatePost() {
  return (
    <div className="min-h-screen bg-black text-white px-6 py-14">

      <div className="max-w-4xl mx-auto">

        <h1 className="text-5xl font-bold mb-10">
          Create New Post
        </h1>

        <input
          type="text"
          placeholder="Enter post title..."
          className="w-full p-5 mb-6 rounded-2xl bg-zinc-900 border border-zinc-800 outline-none text-xl"
        />

        <textarea
          rows="12"
          placeholder="Write your story..."
          className="w-full p-5 mb-6 rounded-2xl bg-zinc-900 border border-zinc-800 outline-none"
        />

        <button className="bg-purple-600 hover:bg-purple-700 px-8 py-4 rounded-2xl font-semibold transition">

          Publish Post

        </button>

      </div>

    </div>
  );
}

export default CreatePost;