
const pool = require("../config/db");
const fs = require("fs");
const path = require("path");


const fixPath = (p) =>
  p ? "/" + p.replace(/\\/g, "/") : null;


const deleteFileSafe = (file) => {
  if (!file) return;


  const cleanPath = file.startsWith("/") ? file.slice(1) : file;
  const filePath = path.join(__dirname, "..", cleanPath);

  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
    console.log("Deleted:", filePath);
  } else {
    console.log("File not found:", filePath);
  }
};



exports.create = async (req, res) => {
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();

    const zipPath = fixPath(req.files?.zip?.[0]?.path);
    const reportPath = fixPath(req.files?.report?.[0]?.path);
    const pptPath = fixPath(req.files?.ppt?.[0]?.path);
    const videoPath = fixPath(req.files?.video?.[0]?.path);
    const photos = req.files?.photos || [];

    const categoryId = req.body.category
      ? parseInt(req.body.category)
      : null;

    const [result] = await conn.query(
      `INSERT INTO projects
      (title, category, description, price, type,
       file_path, report_path, presentation_path, video_path)
      VALUES (?,?,?,?,?,?,?,?,?)`,
      [
        req.body.title,
        categoryId,
        req.body.description,
        req.body.price || 0,
        req.body.type || "free",
        zipPath,
        reportPath,
        pptPath,
        videoPath,
      ]
    );

    const projectId = result.insertId;

    for (const p of photos) {
      await conn.query(
        "INSERT INTO project_photos (project_id, photo_path) VALUES (?,?)",
        [projectId, fixPath(p.path)]
      );
    }

    await conn.commit();
    res.json({ message: "Project created successfully" });
  } catch (err) {
    await conn.rollback();
    console.error(err);
    res.status(500).json({ message: "Create failed" });
  } finally {
    conn.release();
  }
};


exports.update = async (req, res) => {
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();
    const { id } = req.params;

    
    const [[old]] = await conn.query(
      `SELECT file_path, report_path, presentation_path, video_path
       FROM projects WHERE id=?`,
      [id]
    );

    const zipPath = fixPath(req.files?.zip?.[0]?.path);
    const reportPath = fixPath(req.files?.report?.[0]?.path);
    const pptPath = fixPath(req.files?.ppt?.[0]?.path);
    const videoPath = fixPath(req.files?.video?.[0]?.path);
    const photos = req.files?.photos || [];

    await conn.query(
      `UPDATE projects SET
        title=?,
        description=?,
        price=?,
        type=?,
        category=?,
        file_path = COALESCE(?, file_path),
        report_path = COALESCE(?, report_path),
        presentation_path = COALESCE(?, presentation_path),
        video_path = COALESCE(?, video_path)
       WHERE id=?`,
      [
        req.body.title,
        req.body.description,
        req.body.price || 0,
        req.body.type || "free",
        req.body.category,
        zipPath,
        reportPath,
        pptPath,
        videoPath,
        id,
      ]
    );


    if (zipPath) deleteFileSafe(old.file_path);
    if (reportPath) deleteFileSafe(old.report_path);
    if (pptPath) deleteFileSafe(old.presentation_path);
    if (videoPath) deleteFileSafe(old.video_path);

   
    for (const p of photos) {
      await conn.query(
        "INSERT INTO project_photos (project_id, photo_path) VALUES (?,?)",
        [id, fixPath(p.path)]
      );
    }

    await conn.commit();
    res.json({ message: "Project updated successfully" });
  } catch (err) {
    await conn.rollback();
    console.error(err);
    res.status(500).json({ message: "Update failed" });
  } finally {
    conn.release();
  }
};


exports.remove = async (req, res) => {
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();
    const { id } = req.params;

    
    const [[project]] = await conn.query(
      `SELECT file_path, report_path, presentation_path, video_path
       FROM projects WHERE id=?`,
      [id]
    );

    if (!project) {
      await conn.rollback();
      return res.status(404).json({ message: "Project not found" });
    }

    
    const [photos] = await conn.query(
      "SELECT photo_path FROM project_photos WHERE project_id=?",
      [id]
    );

    
    deleteFileSafe(project.file_path);
    deleteFileSafe(project.report_path);
    deleteFileSafe(project.presentation_path);
    deleteFileSafe(project.video_path);
    photos.forEach((p) => deleteFileSafe(p.photo_path));

    
    await conn.query("DELETE FROM project_photos WHERE project_id=?", [id]);
    await conn.query("DELETE FROM projects WHERE id=?", [id]);

    await conn.commit();
    res.json({ message: " Project & files deleted successfully" });
  } catch (err) {
    await conn.rollback();
    console.error(err);
    res.status(500).json({ message: "Delete failed" });
  } finally {
    conn.release();
  }
};


exports.list = async (req, res) => {
  try {
    const [projects] = await pool.query(
      "SELECT * FROM projects ORDER BY id DESC"
    );

    for (const p of projects) {
      const [photos] = await pool.query(
        "SELECT photo_path FROM project_photos WHERE project_id=?",
        [p.id]
      );
      p.photos = photos.map((x) => x.photo_path);
    }

    res.json(projects);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Fetch failed" });
  }
};


exports.getOne = async (req, res) => {
  try {
    const [[project]] = await pool.query(
      "SELECT * FROM projects WHERE id=?",
      [req.params.id]
    );

    if (!project)
      return res.status(404).json({ message: "Not found" });

    const [photos] = await pool.query(
      "SELECT photo_path FROM project_photos WHERE project_id=?",
      [project.id]
    );

    project.photos = photos.map((x) => x.photo_path);

    res.json(project);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Fetch failed" });
  }
};
