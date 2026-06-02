import { Link } from "react-router-dom";

function Navbar() {
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-lg bg-black/70 border-b border-zinc-800 px-6 md:px-14 py-5">

      <div className="flex justify-between items-center">

        <Link
          to="/"
          className="text-3xl font-extrabold text-purple-500"
        >
          Slate
        </Link>

        <div className="flex gap-5 md:gap-8 text-sm md:text-base text-gray-300">

          <Link
            className="hover:text-purple-400 transition"
            to="/"
          >
            Home
          </Link>

          {token ? (
            <>
              <Link
                className="hover:text-purple-400 transition"
                to="/create"
              >
                Create
              </Link>

              <Link
                className="hover:text-purple-400 transition"
                to="/myposts"
              >
                My Posts
              </Link>

              <button
                onClick={handleLogout}
                className="hover:text-red-400 transition"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                className="hover:text-purple-400 transition"
                to="/login"
              >
                Login
              </Link>

              <Link
                className="hover:text-purple-400 transition"
                to="/register"
              >
                Register
              </Link>
            </>
          )}
          <Link
            className="hover:text-purple-400 transition"
            to="/profile"
          >
            Profile
          </Link>

        </div>

      </div>

    </nav>
  );
}

export default Navbar;