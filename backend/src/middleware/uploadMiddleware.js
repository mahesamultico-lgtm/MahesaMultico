
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const crypto = require("crypto");

const uploadDirectory = path.join(__dirname, "../../uploads");

if (!fs.existsSync(uploadDirectory)) {
  fs.mkdirSync(uploadDirectory, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, callback) => {
    callback(null, uploadDirectory);
  },

  filename: (req, file, callback) => {
    const filename = `${Date.now()}-${crypto.randomBytes(8).toString("hex")}.webp`;
    callback(null, filename);
  },
});

const fileFilter = (req, file, callback) => {
  if (file.mimetype !== "image/webp") {
    return callback(
      new Error("Format tidak valid. Hanya gambar WEBP yang diperbolehkan.")
    );
  }

  callback(null, true);
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 2 * 1024 * 1024,
  },
});

module.exports = upload;
