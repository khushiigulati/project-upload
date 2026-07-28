import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getProjects } from "../api/projectApi";

const Profile = () => {
  const { user, loading } = useAuth();
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    if (user?.role === "admin") {
      getProjects().then(setProjects);
    }
  }, [user]);

  if (loading)
    return (
      <div className="flex items-center justify-center h-screen bg-gray-100">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-700 font-medium">Loading profile...</p>
        </div>
      </div>
    );

  if (!user)
    return (
      <div className="flex items-center justify-center h-screen bg-gray-100">
        <p className="text-lg text-gray-700 font-medium">Please login first</p>
      </div>
    );

  return (
    <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-xl p-8 space-y-6 border border-gray-200">
      {}
      <h2 className="text-2xl font-bold text-emerald-600"> Profile</h2>
      <div className="space-y-2 text-gray-700">
        <p>
          <span className="font-semibold">Name:</span> {user.name}
        </p>
        <p>
          <span className="font-semibold">Email:</span> {user.email}
        </p>
        <p>
          <span className="font-semibold">Role:</span> {user.role}
        </p>
      </div>

      {}
      {user.role === "admin" && (
        <div className="mt-6 space-y-4">
          <h3 className="text-xl font-semibold text-gray-800"> Admin Panel</h3>

          <div className="flex space-x-4">
            <Link to="/admin/projects/add">
              <button className="bg-emerald-500 text-white px-4 py-2 rounded-md font-medium hover:bg-emerald-600 transition-colors duration-300">
                 Add Project
              </button>
            </Link>

            <Link to="/admin/projects">
              <button className="bg-emerald-500 text-white px-4 py-2 rounded-md font-medium hover:bg-emerald-600 transition-colors duration-300">
                 Admin Project List
              </button>
            </Link>
          </div>

          {}
          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              Edit Project
            </label>
            <select
              onChange={(e) =>
                e.target.value &&
                (window.location.href = `/admin/projects/edit/${e.target.value}`)
              }
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-emerald-500 focus:border-emerald-500"
            >
              <option value="">Select a project</option>
              {projects.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.title}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;