import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-zinc-900 px-8 py-4 flex justify-between items-center border-b border-zinc-800">

      <h1 className="text-2xl font-bold text-purple-500">
        Slate
      </h1>

      <div className="flex gap-6 text-gray-300">

        <Link to="/">Home</Link>

        <Link to="/create">Create</Link>

        <Link to="/login">Login</Link>

        <Link to="/register">Register</Link>

      </div>

    </nav>
  );
}

export default Navbar;