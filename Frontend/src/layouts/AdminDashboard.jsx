import React from "react";
import { Link, Outlet } from "react-router-dom";

export default function AdminDashboard() {
  return (
    <div className="flex h-screen bg-gray-100">
      {}
      <aside className="w-64 bg-gray-900 text-gray-200 flex flex-col">
        <div className="p-6 text-2xl font-bold text-emerald-500 border-b border-gray-700">
          Admin Panel
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <Link
            to="/admin/projects"
            className="block px-4 py-2 rounded hover:bg-gray-800 hover:text-emerald-400 transition-colors duration-300"
          >
             Projects
          </Link>
          <Link
            to="/admin/projects/add"
            className="block px-4 py-2 rounded hover:bg-gray-800 hover:text-emerald-400 transition-colors duration-300"
          >
             Add Project
          </Link>
          <Link
            to="/upload"
            className="block px-4 py-2 rounded hover:bg-gray-800 hover:text-emerald-400 transition-colors duration-300"
          >
             Uploads
          </Link>
        </nav>
        <div className="p-4 border-t border-gray-700 text-sm text-gray-400">
           {new Date().getFullYear()} Admin Dashboard
        </div>
      </aside>

      {}
      <div className="flex-1 flex flex-col">
        {}
        <header className="bg-white shadow p-4 flex justify-between items-center">
          <h1 className="text-xl font-semibold text-gray-800">Dashboard</h1>
          <div className="flex items-center space-x-4">
            <span className="text-gray-600">Admin User</span>
            <button className="bg-emerald-500 text-white px-3 py-1 rounded hover:bg-emerald-600 transition-colors duration-300">
              Logout
            </button>
          </div>
        </header>

        {}
        <main className="flex-1 p-6 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}