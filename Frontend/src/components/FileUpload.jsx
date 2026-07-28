import React, { useEffect, useState } from "react";
import { uploadFile, getUploads } from "../api/uploadApi";

export default function FileUpload() {
  const [file, setFile] = useState(null);
  const [files, setFiles] = useState([]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const load = async () => {
    const data = await getUploads();
    setFiles(data);
  };

  useEffect(() => {
    load();
  }, []);

  const submit = async () => {
    setError("");
    setSuccess("");

    if (!file) {
      setError("Please choose a file before uploading.");
      return;
    }

    try {
      await uploadFile(file);
      setFile(null);
      setSuccess(" File uploaded successfully!");
      load();
    } catch (err) {
      setError(" Upload failed. Try again.");
    }
  };

  return (
    <div className="max-w-xl mx-auto bg-white shadow-lg rounded-xl p-8 space-y-6 border border-gray-200">
      {}
      <h2 className="text-2xl font-bold text-emerald-600 text-center">
         Upload File
      </h2>

      {}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Select a file
        </label>
        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
          className="block w-full text-sm text-gray-600
                     file:mr-4 file:py-2 file:px-4
                     file:rounded-md file:border-0
                     file:text-sm file:font-semibold
                     file:bg-emerald-500 file:text-white
                     hover:file:bg-emerald-600 cursor-pointer
                     border border-gray-300 rounded-md p-2"
        />
      </div>

      {}
      <button
        onClick={submit}
        className="w-full bg-emerald-500 text-white py-2 rounded-md font-semibold 
                   hover:bg-emerald-600 transition-colors duration-200"
      >
        Upload
      </button>

      {}
      {error && (
        <div className="text-sm text-red-600 bg-red-100 border border-red-300 rounded-md p-3">
          {error}
        </div>
      )}
      {success && (
        <div className="text-sm text-emerald-700 bg-emerald-100 border border-emerald-300 rounded-md p-3">
          {success}
        </div>
      )}

      {}
      <div>
        <h3 className="text-lg font-semibold text-gray-800 mb-3">
          Uploaded Files
        </h3>
        <ul className="space-y-2">
          {files.map((f) => (
            <li
              key={f.id}
              className="flex items-center justify-between bg-gray-50 p-3 rounded-md border border-gray-200 hover:bg-gray-100 transition"
            >
              <a
                href={`http://localhost:5000${f.file_path}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-600 hover:underline font-medium"
              >
                {f.original_name}
              </a>
              <span className="text-xs text-gray-500">
                {f.size ? `${(f.size / 1024).toFixed(1)} KB` : ""}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}