import React, { useState } from "react";
import FilePicker from "../../components/FilePicker";
import { createProject } from "../../api/projectApi";

export default function AdminAddProject() {
  const [zip, setZip] = useState(null);
  const [ppt, setPpt] = useState(null);
  const [report, setReport] = useState(null);
  const [video, setVideo] = useState(null);
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    try {
      setLoading(true);
      const fd = new FormData();

      fd.append("title", "Admin Project");
      fd.append("description", "Project Description");
      fd.append("category", 1);
      fd.append("price", 0);
      fd.append("type", "free");

      if (zip) fd.append("zip", zip);
      if (ppt) fd.append("ppt", ppt);
      if (report) fd.append("report", report);
      if (video) fd.append("video", video);

      Array.from(photos || []).forEach((p) => fd.append("photos", p));

      const token = localStorage.getItem("token");
      await createProject(fd, token);

      alert(" Project Uploaded");
    } catch (error) {
      console.error(error);
      alert(" Upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white shadow-lg rounded-xl p-8 space-y-6 border border-gray-200">
      {}
      <h2 className="text-2xl font-bold text-emerald-600 text-center">
         Add New Project
      </h2>

      {}
      <FilePicker label="ZIP File" acceptedTypes=".zip,.rar" onFileSelect={setZip} />
      <FilePicker label="Presentation (PPT)" acceptedTypes=".ppt,.pptx" onFileSelect={setPpt} />
      <FilePicker label="Report Document" acceptedTypes=".pdf,.doc,.docx" onFileSelect={setReport} />
      <FilePicker label="Video File" acceptedTypes="video/*" onFileSelect={setVideo} />
      <FilePicker label="Photos" acceptedTypes="image/*" multiple onFileSelect={setPhotos} />

      {}
      <button
        onClick={submit}
        disabled={loading}
        className={`w-full py-2 rounded-md font-semibold transition-colors duration-300 
          ${loading 
            ? "bg-gray-400 text-gray-100 cursor-not-allowed" 
            : "bg-emerald-500 text-white hover:bg-emerald-600"}`}
      >
        {loading ? (
          <span className="flex items-center justify-center space-x-2">
            <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            <span>Uploading...</span>
          </span>
        ) : (
          "Upload Project"
        )}
      </button>
    </div>
  );
}