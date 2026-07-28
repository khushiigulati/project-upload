import React, { useEffect, useState } from "react";
import { getProjectById, updateProject } from "../../api/projectApi";
import { useParams, useNavigate } from "react-router-dom";
import FilePicker from "../../components/FilePicker"; 

export default function AdminEditProject() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    title: "",
    description: "",
    price: 0,
    type: "free",
    category: "",
  });

  const [zip, setZip] = useState(null);
  const [ppt, setPpt] = useState(null);
  const [report, setReport] = useState(null);
  const [video, setVideo] = useState(null);
  const [photos, setPhotos] = useState([]);

  useEffect(() => {
    getProjectById(id).then((data) => {
      setForm({
        title: data.title,
        description: data.description,
        price: data.price || 0,
        type: data.type || "free",
        category: data.category || "",
      });
      setLoading(false);
    });
  }, [id]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");
      const fd = new FormData();

      
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));

      
      if (zip) fd.append("zip", zip);
      if (ppt) fd.append("ppt", ppt);
      if (report) fd.append("report", report);
      if (video) fd.append("video", video);

      if (photos && photos.length) {
        Array.from(photos).forEach((p) => fd.append("photos", p));
      }

      await updateProject(id, fd, token);

      alert(" Project updated successfully");
      navigate("/admin/projects");
    } catch (err) {
      console.error(err);
      alert(
        err.response?.data?.message ||
          err.response?.data?.error ||
          " Update failed"
      );
    }
  };

  if (loading)
    return (
      <div className="flex items-center justify-center h-screen bg-gray-100">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-700 font-medium">Loading project...</p>
        </div>
      </div>
    );

  return (
    <div className="max-w-2xl mx-auto bg-white shadow-lg rounded-xl p-8 space-y-6 border border-gray-200">
      {}
      <h2 className="text-2xl font-bold text-emerald-600 text-center">
         Edit Project
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Title
          </label>
          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Project Title"
            required
            className="w-full border border-gray-300 rounded-md p-2 focus:ring-emerald-500 focus:border-emerald-500"
          />
        </div>

        {}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Description
          </label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Project Description"
            required
            rows={4}
            className="w-full border border-gray-300 rounded-md p-2 focus:ring-emerald-500 focus:border-emerald-500"
          />
        </div>

        {}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Price
          </label>
          <input
            name="price"
            type="number"
            min="0"
            value={form.price}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md p-2 focus:ring-emerald-500 focus:border-emerald-500"
          />
        </div>

        {}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Type
          </label>
          <select
            name="type"
            value={form.type}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md p-2 focus:ring-emerald-500 focus:border-emerald-500"
          >
            <option value="free">Free</option>
            <option value="paid">Paid</option>
          </select>
        </div>

        {}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Category
          </label>
          <input
            name="category"
            value={form.category}
            onChange={handleChange}
            placeholder="Category"
            className="w-full border border-gray-300 rounded-md p-2 focus:ring-emerald-500 focus:border-emerald-500"
          />
        </div>

        {}
        <h4 className="text-lg font-semibold text-gray-800 mt-6">
          Replace Files (optional)
        </h4>
        <FilePicker label="ZIP Project" acceptedTypes=".zip,.rar" onFileSelect={setZip} />
        <FilePicker label="Presentation (PPT)" acceptedTypes=".ppt,.pptx" onFileSelect={setPpt} />
        <FilePicker label="Report" acceptedTypes=".pdf,.doc,.docx" onFileSelect={setReport} />
        <FilePicker label="Video" acceptedTypes="video/*" onFileSelect={setVideo} />
        <FilePicker label="Photos" acceptedTypes="image/*" multiple onFileSelect={setPhotos} />

        {}
        <button
          type="submit"
          disabled={loading}
          className={`w-full py-2 rounded-md font-semibold transition-colors duration-300 
            ${loading 
              ? "bg-gray-400 text-gray-100 cursor-not-allowed" 
              : "bg-emerald-500 text-white hover:bg-emerald-600"}`}
        >
          {loading ? "Updating..." : "Update Project"}
        </button>
      </form>
    </div>
  );
}