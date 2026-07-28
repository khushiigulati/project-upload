
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProjects } from "../api/projectApi";

const BASE = "http://localhost:5000";

export default function Home() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const data = await getProjects();
        setProjects(data || []);
      } catch (e) {
        setError("Failed to load projects.");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto p-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="animate-pulse bg-white border border-gray-200 rounded-xl p-4 shadow"
            >
              <div className="h-40 bg-gray-200 rounded-md mb-4" />
              <div className="h-4 bg-gray-200 rounded w-3/4 mb-2" />
              <div className="h-4 bg-gray-200 rounded w-1/2" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-6xl mx-auto p-8">
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-md p-4">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {}
      <section className="max-w-6xl mx-auto px-6 pt-10 pb-6">
        <h1 className="text-3xl sm:text-4xl font-bold text-emerald-600">
          Projects
        </h1>
        <p className="text-gray-600 mt-2">
          Learn, build, and explore—browse all projects below.
        </p>
      </section>

      {}
      <section className="max-w-6xl mx-auto px-6 pb-12">
        {projects.length === 0 ? (
          <div className="bg-white border border-gray-200 rounded-xl p-8 text-center shadow">
            <p className="text-gray-700">No projects found.</p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => (
              <article
                key={p.id}
                className="bg-white border border-gray-200 rounded-xl shadow hover:shadow-md transition"
              >
                {}
                <div className="h-44 bg-gray-100 rounded-t-xl overflow-hidden">
                  {p.photos?.length ? (
                    <img
                      src={BASE + p.photos[0]}
                      alt={p.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400">
                      No image
                    </div>
                  )}
                </div>

                {}
                <div className="p-5 space-y-3">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {p.title}
                  </h3>
                  <p className="text-gray-600 line-clamp-3">
                    {p.description}
                  </p>

                  {}
                  <div className="flex flex-wrap gap-2">
                    {p.type && (
                      <span className="px-2 py-1 text-xs rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                        {p.type === "paid" ? "Paid" : "Free"}
                      </span>
                    )}
                    {typeof p.price !== "undefined" && (
                      <span className="px-2 py-1 text-xs rounded bg-gray-100 text-gray-700 border border-gray-200">
                        ₹{p.price ?? 0}
                      </span>
                    )}
                    {p.category && (
                      <span className="px-2 py-1 text-xs rounded bg-gray-100 text-gray-700 border border-gray-200">
                        {p.category}
                      </span>
                    )}
                  </div>

                  {}
                  <div className="pt-2">
                    <Link to={`/projects/${p.id}`}>
                      <button className="w-full bg-emerald-500 text-white py-2 rounded-md font-semibold hover:bg-emerald-600 transition-colors duration-300">
                        View Project
                      </button>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}