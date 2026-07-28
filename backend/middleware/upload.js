const multer = require("multer");

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) =>
    cb(null, Date.now() + "-" + file.originalname),
});

const upload = multer({ storage });

module.exports = upload.fields([
  { name: "file", maxCount: 1 },
  { name: "report", maxCount: 1 },
  { name: "presentation", maxCount: 1 },
]);