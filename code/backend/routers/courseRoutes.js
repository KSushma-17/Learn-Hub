const multer = require("multer");
const path = require("path");

// Storage config
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/videos");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage: storage });

// Route to upload video
router.post("/uploadVideo", upload.single("video"), async (req, res) => {
  try {
    res.json({ filename: req.file.filename });
  } catch (err) {
    res.status(500).json({ error: "Video upload failed" });
  }
});