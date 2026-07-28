import React, { useEffect, useState } from "react";
import { getProjects, deleteProject } from "../../api/projectApi";
import { Link } from "react-router-dom";

export default function AdminProjectList() {
  const [projects, setProjects] = useState([]);
  const token = localStorage.getItem("token");

  const load = () => {
    getProjects().then(setProjects);
  };

  useEffect(() => {
    load();
  }, []);

  const remove = async (id) => {
    if (!window.confirm("Delete this project?")) return;
    await deleteProject(id, token);
    load();
  };

  return (
    <div className="max-w-5xl mx-auto bg-white shadow-lg rounded-xl p-8 space-y-6 border border-gray-200">
      {}
      <h2 className="text-2xl font-bold text-emerald-600"> Admin Projects</h2>

      {}
      <Link to="/admin/projects/add">
        <button className="mb-6 bg-emerald-500 text-white px-4 py-2 rounded-md font-semibold hover:bg-emerald-600 transition-colors duration-300">
           Add Project
        </button>
      </Link>

      {}
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p) => (
          <div
            key={p.id}
            className="bg-gray-50 shadow rounded-lg p-6 border border-gray-200 hover:shadow-md transition"
          >
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              {p.title}
            </h3>

            <div className="flex space-x-3">
              <Link to={`/admin/projects/edit/${p.id}`}>
                <button className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600 transition-colors duration-200">
                   Edit
                </button>
              </Link>
              <button
                onClick={() => remove(p.id)}
                className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 transition-colors duration-200"
              >
                 Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}