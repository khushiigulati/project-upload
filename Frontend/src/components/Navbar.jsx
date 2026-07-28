import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-gray-900 text-gray-200 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {}
        <div className="flex justify-between items-center h-16">
          {}
          <div className="flex-shrink-0">
            <Link
              to="/"
              className="text-2xl font-bold tracking-wide text-emerald-500 hover:text-emerald-400 transition-colors duration-300"
            >
              MyApp
            </Link>
          </div>

          {}
          <div className="flex space-x-6">
            <Link
              to="/register"
              className="hover:text-emerald-400 transition-colors duration-300 font-medium"
            >
              Register
            </Link>
            <Link
              to="/login"
              className="hover:text-emerald-400 transition-colors duration-300 font-medium"
            >
              Login
            </Link>
            <Link
              to="/profile"
              className="hover:text-emerald-400 transition-colors duration-300 font-medium"
            >
              Profile
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;