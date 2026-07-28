

const pool = require("../config/db");


exports.createUpload = async ({
  project_id,
  filename,
  original_name,
  file_type,
  file_path,
}) => {
  const [res] = await pool.query(
    `INSERT INTO uploads
     (project_id, filename, original_name, file_type, file_path)
     VALUES (?,?,?,?,?)`,
    [
      project_id,
      filename,
      original_name,
      file_type,
      file_path,
    ]
  );

  return res.insertId;
};


exports.getUploads = async () => {
  const [rows] = await pool.query(
    "SELECT * FROM uploads ORDER BY uploaded_at DESC"
  );
  return rows;
};


exports.getUploadsByProject = async (projectId) => {
  const [rows] = await pool.query(
    "SELECT * FROM uploads WHERE project_id=? ORDER BY uploaded_at DESC",
    [projectId]
  );
  return rows;
};
