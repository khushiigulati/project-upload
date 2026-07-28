import React, { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import { getProjects } from "../api/projectApi";

const SubNavbar = () => {
  const [projects, setProjects] = useState([]);
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    getProjects().then(setProjects);
  }, []);

  
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  
  const grouped = projects.reduce((acc, p) => {
    const cat = p.category || "Other";
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(p);
    return acc;
  }, {});

  return (
    <div className="flex items-center justify-between px-6 py-3 bg-gray-900 shadow-md relative">
      {}
      <Link
        to="/"
        className="text-gray-200 font-medium hover:text-emerald-400 transition-colors duration-300"
      >
        Home
      </Link>

      {}
      <div
        ref={dropdownRef}
        className="relative"
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
      >
        <button className="bg-gray-800 text-gray-200 px-4 py-2 rounded-md font-semibold shadow hover:bg-gray-700 hover:text-emerald-400 transition duration-300">
          Projects ▾
        </button>

        {open && (
          <div
            className="absolute left-0 mt-2 w-64 bg-white rounded-lg shadow-xl border border-gray-200 z-50 
                       transform origin-top transition-all duration-300 ease-out scale-95 animate-fadeIn"
          >
            {Object.keys(grouped).length === 0 && (
              <div className="px-4 py-2 text-gray-500">No projects yet</div>
            )}

            {Object.keys(grouped).map((cat) => (
              <div key={cat} className="border-b last:border-b-0">
                <div className="px-4 py-2 font-semibold text-gray-700 bg-gray-100">
                  {cat}
                </div>

                {grouped[cat].map((p) => (
                  <Link
                    key={p.id}
                    to={`/projects/${p.id}`}
                    className="block px-6 py-2 text-sm text-gray-600 hover:bg-emerald-50 hover:text-emerald-600 transition duration-200"
                    onClick={() => setOpen(false)}
                  >
                    {p.title}
                  </Link>
                ))}
              </div>
            ))}
          </div>
        )}
      </div>

      {}
      <Link
        to="/contact"
        className="text-gray-200 font-medium hover:text-emerald-400 transition-colors duration-300"
      >
        Contact
      </Link>
   </div>
  );
};

export default SubNavbar;