

const router = require("express").Router();
const upload = require("../config/multer");
const { auth } = require("../middleware/auth");
const { isAdmin } = require("../middleware/roles");
const ctrl = require("../controllers/projectController");


router.get("/", ctrl.list);
router.get("/:id", ctrl.getOne);


router.post(
  "/",
  auth,
  isAdmin,
  upload.fields([
    { name: "zip", maxCount: 1 },
    { name: "ppt", maxCount: 1 },
    { name: "report", maxCount: 1 },
    { name: "video", maxCount: 1 },
    { name: "photos", maxCount: 10 },
  ]),
  ctrl.create
);

router.put(
  "/:id",
  auth,
  isAdmin,
  upload.fields([
    { name: "zip", maxCount: 1 },
    { name: "ppt", maxCount: 1 },
    { name: "report", maxCount: 1 },
    { name: "video", maxCount: 1 },
    { name: "photos", maxCount: 10 },
  ]),
  ctrl.update
);

router.delete("/:id", auth, isAdmin, ctrl.remove);

module.exports = router;
