
const router = require("express").Router();
const upload = require("../config/multer");
const ctrl = require("../controllers/uploadController");

router.post("/", upload.single("file"), ctrl.uploadFile);
router.get("/", ctrl.listUploads);

module.exports = router;
