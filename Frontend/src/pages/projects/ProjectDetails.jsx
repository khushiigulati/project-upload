import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProjectById } from "../../api/projectApi";
import { useCart } from "../../context/CartContext";  

const BASE = "http://localhost:5000";

export default function ProjectDetails() {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(false);

  const { addToCart } = useCart(); 

  useEffect(() => {
    getProjectById(id).then((res) => {
      setProject(res);
    });
  }, [id]);

  if (!project)
    return (
      <div className="flex items-center justify-center h-screen bg-gray-100">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-700 font-medium">Loading project...</p>
        </div>
      </div>
    );

  
  const handleAddToCart = async () => {
    try {
      setLoading(true);
      await addToCart(project.id); 
      alert(" Added to cart successfully");
    } catch (err) {
      console.error("ADD TO CART ERROR:", err);
      alert(" Failed to add to cart");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-8 bg-white shadow-lg rounded-xl space-y-6 border border-gray-200">
      {}
      <h2 className="text-3xl font-bold text-emerald-600">{project.title}</h2>
      <p className="text-gray-700">{project.description}</p>

      {}
      <button
        type="button"
        onClick={handleAddToCart}
        disabled={loading}
        className={`px-6 py-3 rounded-md font-semibold transition-colors duration-300 
          ${loading
            ? "bg-gray-400 text-gray-100 cursor-not-allowed"
            : "bg-emerald-500 text-white hover:bg-emerald-600"}`}
      >
        {loading ? "Adding..." : " Add to Cart"}
      </button>

      {}
      {project.file_path && (
        <div>
          <h4 className="text-lg font-semibold text-gray-800">Project ZIP</h4>
          <div className="space-x-3">
            <a
              href={BASE + project.file_path}
              target="_blank"
              rel="noreferrer"
              className="text-emerald-600 hover:underline"
            >
              View ZIP
            </a>
            <a
              href={BASE + project.file_path}
              download
              className="text-emerald-600 hover:underline"
            >
              Download ZIP
            </a>
          </div>
        </div>
      )}

      {}
      {project.report_path && (
        <div>
          <h4 className="text-lg font-semibold text-gray-800">Project Report</h4>
          <div className="space-x-3">
            <a
              href={BASE + project.report_path}
              target="_blank"
              rel="noreferrer"
              className="text-emerald-600 hover:underline"
            >
              View Report
            </a>
            <a
              href={BASE + project.report_path}
              download
              className="text-emerald-600 hover:underline"
            >
              Download Report
            </a>
          </div>
        </div>
      )}

      {}
      {project.presentation_path && (
        <div>
          <h4 className="text-lg font-semibold text-gray-800">Presentation</h4>
          <div className="space-x-3">
            <a
              href={BASE + project.presentation_path}
              target="_blank"
              rel="noreferrer"
              className="text-emerald-600 hover:underline"
            >
              View PPT
            </a>
            <a
              href={BASE + project.presentation_path}
              download
              className="text-emerald-600 hover:underline"
            >
              Download PPT
            </a>
          </div>
        </div>
      )}

      {}
      {project.video_path && (
        <div>
          <h4 className="text-lg font-semibold text-gray-800">Project Video</h4>
          <video
            width="100%"
            controls
            className="rounded-md border border-gray-300 shadow"
          >
            <source src={BASE + project.video_path} />
          </video>
        </div>
      )}

      {}
      {project.photos?.length > 0 && (
        <div>
          <h4 className="text-lg font-semibold text-gray-800">Project Photos</h4>
          <div className="flex gap-4 flex-wrap">
            {project.photos.map((img, i) => (
              <img
                key={i}
                src={BASE + img}
                alt="project"
                className="w-40 h-28 object-cover rounded-md border border-gray-300 shadow"
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}