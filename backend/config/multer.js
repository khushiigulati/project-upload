const multer = require("multer");
const path = require("path");
const fs = require("fs");

const base = "uploads";

const folders = {
  project: `${base}/projects`,
  file: `${base}/files`,
  video: `${base}/videos`,
  image: `${base}/images`,
  other: `${base}/others`,
};

Object.values(folders).forEach((dir) => {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
});

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    let dest = folders.other;
    const mime = file.mimetype;

    if (
      mime.includes("zip") ||
      mime.includes("rar") ||
      mime.includes("7z")
    ) {
      dest = folders.project;
    } else if (
      mime.includes("pdf") ||
      mime.includes("msword") ||
      mime.includes("officedocument")
    ) {
      dest = folders.file;
    } else if (mime.includes("presentation")) {
      dest = folders.file;
    } else if (mime.startsWith("video")) {
      dest = folders.video;
    } else if (mime.startsWith("image")) {
      dest = folders.image;
    }

    cb(null, dest);
  },

  filename: (req, file, cb) => {
    const unique =
      Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, unique + path.extname(file.originalname));
  },
});

module.exports = multer({
  storage,
  limits: { fileSize: 1024 * 1024 * 200 }, 
});
