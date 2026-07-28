import { useState } from "react";
import { uploadFileApi } from "../api/uploadApi";

export const useUpload = () => {
  const [loading, setLoading] = useState(false);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [error, setError] = useState(null);

  const uploadFile = async (file) => {
    setLoading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const data = await uploadFileApi(formData);
      setUploadedFile(data.file);
      return data;
    } catch (err) {
      setError(err.message || "Upload failed");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    uploadFile,
    loading,
    uploadedFile,
    error,
  };
};