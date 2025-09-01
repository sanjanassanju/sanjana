import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white px-6 py-4 flex justify-between items-center shadow-md">
      <h1 className="text-lg font-bold tracking-wide">My Portfolio</h1>
      <div className="space-x-6">
        <Link
          to="/"
          className="hover:text-yellow-300 transition-colors"
        >
          Home
        </Link>
        <Link
          to="/about"
          className="hover:text-yellow-300 transition-colors"
        >
          About
        </Link>
        <Link
          to="/skills"
          className="hover:text-yellow-300 transition-colors"
        >
          Skills
        </Link>
        <Link
          to="/contact"
          className="hover:text-yellow-300 transition-colors"
        >
          Contact
        </Link>
      </div>
    </nav>
  );
}
