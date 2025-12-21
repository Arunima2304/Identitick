import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-indigo-600">
          IdentiTick
        </Link>

        {/* Navigation Links */}
        <div className="space-x-6 text-gray-700 font-medium">
          <Link to="/" className="hover:text-indigo-600">
            Home
          </Link>
          <Link to="/verify" className="hover:text-indigo-600">
            Verify
          </Link>
          <Link to="/login" className="hover:text-indigo-600">
            Login
          </Link>
        </div>
      </div>
    </nav>
  );
}
