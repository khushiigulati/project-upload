
import React, { useState } from "react";
import FileUpload from "../components/FileUpload";
import { createProject } from "../api/projectApi";
import { useNavigate } from "react-router-dom";

const Upload = () => {
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [report, setReport] = useState(null);
  const [presentation, setPresentation] = useState(null);
  const [video, setVideo] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    fd.append("title", "Uploaded Project"); 
    fd.append("category", "General");
    fd.append("description", "Uploaded via Upload page");
    fd.append("price", 0);
    fd.append("type", "free");

    if (file) fd.append("file", file);
    if (report) fd.append("report", report);
    if (presentation) fd.append("presentation", presentation);
    if (video) fd.append("video", video);

    const res = await createProject(fd);
    if (res.error) {
      alert(res.error);
      return;
    }
    alert("Project uploaded successfully");
    navigate("/admin/projects"); 
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white px-6 py-10">
      <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-lg p-8">
        <h2 className="text-3xl font-bold text-blue-700 mb-6 text-center">
           Upload Files
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="border-b pb-4">
            <FileUpload
              label="Upload Project File (.zip, .rar)"
              acceptedTypes=".zip,.rar"
              onFileSelect={setFile}
            />
          </div>

          <div className="border-b pb-4">
            <FileUpload
              label="Upload PPT (.ppt, .pptx)"
              acceptedTypes=".ppt,.pptx"
              onFileSelect={setPresentation}
            />
          </div>

          <div className="border-b pb-4">
            <FileUpload
              label="Upload Report (.pdf, .doc, .docx)"
              acceptedTypes=".pdf,.doc,.docx"
              onFileSelect={setReport}
            />
          </div>

          <div>
            <FileUpload
              label="Upload Video (MP4, AVI, etc.)"
              acceptedTypes="video/*"
              onFileSelect={setVideo}
            />
          </div>

          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Upload Project
          </button>
        </form>
      </div>
    </div>
  );
};

export default Upload;