
const express = require("express");
const router = express.Router();

const upload = require("../middleware/uploadMiddleware");
const mediaController = require("../controllers/mediaController");
const { authenticateToken } = require("../middleware/authMiddleware");

router.post(
  "/upload",
  authenticateToken,
  upload.single("image"),
  mediaController.uploadImage
);

module.exports = router;
