function Post() {
  return (
    <div className="min-h-screen bg-black text-white px-6 md:px-20 py-16">

      <div className="max-w-4xl mx-auto">

        <p className="text-purple-500 mb-4">
          Technology
        </p>

        <h1 className="text-5xl font-bold mb-6 leading-tight">

          Why Developers Love React So Much

        </h1>

        <div className="flex gap-4 text-gray-400 mb-10">

          <span>By Chandana</span>
          <span>•</span>
          <span>May 2026</span>

        </div>

        <img
          src="https://images.unsplash.com/photo-1515879218367-8466d910aaa4"
          alt="blog"
          className="w-full h-[400px] object-cover rounded-3xl mb-10"
        />

        <div className="space-y-6 text-gray-300 leading-8 text-lg">

          <p>
            React has become one of the most loved frontend libraries
            because of its component-based architecture and reusable UI system.
          </p>

          <p>
            Developers can build scalable applications faster while
            maintaining cleaner project structures and better performance.
          </p>

          <p>
            Features like hooks, virtual DOM, routing, and massive ecosystem
            support make React an industry standard in frontend development.
          </p>

        </div>

      </div>

    </div>
  );
}

export default Post;