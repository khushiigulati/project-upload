import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProjects } from "../../api/projectApi";

export default function ProjectList() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    getProjects().then(setProjects);
  }, []);

  return (
    <div className="max-w-5xl mx-auto bg-white shadow-lg rounded-xl p-8 space-y-6 border border-gray-200">
      {}
      <h2 className="text-2xl font-bold text-emerald-600"> Projects</h2>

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
            <p className="text-gray-600 mb-4 line-clamp-3">{p.description}</p>

            <Link to={`/projects/${p.id}`}>
              <button className="bg-emerald-500 text-white px-4 py-2 rounded-md font-semibold hover:bg-emerald-600 transition-colors duration-300">
                View Project
              </button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}