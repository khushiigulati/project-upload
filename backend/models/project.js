const pool = require("../config/db");

exports.createProject = async (data) => {
  const [r] = await pool.query(
    `INSERT INTO projects
     (title, description, category, price, type, file_id, report_id, presentation_id)
     VALUES (?,?,?,?,?,?,?,?)`,
    [
      data.title,
      data.description,
      data.category,
      data.price,
      data.type,
      data.file_id,
      data.report_id,
      data.presentation_id,
    ]
  );
  return r.insertId;
};

exports.updateProject = async (id, data) => {
  await pool.query(
    `UPDATE projects SET
      title=?,
      description=?,
      category=?,
      price=?,
      type=?,
      file_id = COALESCE(?, file_id),
      report_id = COALESCE(?, report_id),
      presentation_id = COALESCE(?, presentation_id)
     WHERE id=?`,
    [
      data.title,
      data.description,
      data.category,
      data.price,
      data.type,
      data.file_id,
      data.report_id,
      data.presentation_id,
      id,
    ]
  );
};

exports.deleteProject = async (id) => {
  await pool.query("DELETE FROM projects WHERE id=?", [id]);
};

exports.getAllProjects = async () => {
  const [rows] = await pool.query(`
    SELECT p.*,
      f.file_path AS file_path,
      r.file_path AS report_path,
      pr.file_path AS presentation_path
    FROM projects p
    LEFT JOIN uploads f ON p.file_id = f.id
    LEFT JOIN uploads r ON p.report_id = r.id
    LEFT JOIN uploads pr ON p.presentation_id = pr.id
    ORDER BY p.id DESC
  `);
  return rows;
};

exports.getProjectById = async (id) => {
  const [rows] = await pool.query(
    `
    SELECT p.*,
      f.file_path AS file_path,
      r.file_path AS report_path,
      pr.file_path AS presentation_path
    FROM projects p
    LEFT JOIN uploads f ON p.file_id = f.id
    LEFT JOIN uploads r ON p.report_id = r.id
    LEFT JOIN uploads pr ON p.presentation_id = pr.id
    WHERE p.id=?
    `,
    [id]
  );
  return rows[0];
};
