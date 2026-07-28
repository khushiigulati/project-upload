const { createUpload, getUploads } = require("../models/Upload");

exports.uploadFile = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const mime = req.file.mimetype;

    const fileType = (() => {
      if (
        mime.includes("zip") ||
        mime.includes("rar") ||
        mime.includes("7z")
      )
        return "project";

      if (
        mime.includes("presentation") ||
        mime.includes("ppt")
      )
        return "ppt";

      if (
        mime.includes("pdf") ||
        mime.includes("msword") ||
        mime.includes("officedocument")
      )
        return "report";

      if (mime.startsWith("video"))
        return "video";

      if (mime.startsWith("image"))
        return "image";

      return "other";
    })();

    
    const filePath =
      "/" + req.file.path.replace(/\\/g, "/");

    const uploadId = await createUpload({
      project_id: req.body.project_id || null, 
      filename: req.file.filename,
      original_name: req.file.originalname,
      file_type: fileType,
      file_path: filePath,
    });

    res.json({
      message: "File uploaded successfully",
      uploadId,
      fileType,
      filePath,
    });
  } catch (err) {
    console.error("UPLOAD ERROR:", err);
    res.status(500).json({ message: "Upload failed" });
  }
};

exports.listUploads = async (req, res) => {
  try {
    const rows = await getUploads();
    res.json(rows);
  } catch (err) {
    console.error("FETCH UPLOADS ERROR:", err);
    res.status(500).json({ message: "Fetch failed" });
  }
};
