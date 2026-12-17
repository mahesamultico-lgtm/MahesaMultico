
const db = require("../config/database");
const fs = require("fs/promises");

const MAX_IMAGE_SIZE = 2 * 1024 * 1024;

const removeUploadedFile = async (filePath) => {
  if (!filePath) return;

  try {
    await fs.unlink(filePath);
  } catch (error) {
    if (error.code !== "ENOENT") {
      console.error("Gagal menghapus file:", error);
    }
  }
};

exports.uploadImage = async (req, res, next) => {
  const file = req.file;

  try {
    if (!file) {
      return res.status(400).json({
        status: "error",
        message: "Silakan pilih gambar terlebih dahulu.",
      });
    }

    if (file.size > MAX_IMAGE_SIZE) {
      await removeUploadedFile(file.path);

      return res.status(400).json({
        status: "error",
        message: "Ukuran gambar maksimal 2 MB.",
      });
    }

    if (file.mimetype !== "image/webp") {
      await removeUploadedFile(file.path);

      return res.status(400).json({
        status: "error",
        message: "Format gambar harus WEBP.",
      });
    }

    // Validasi isi file berdasarkan signature WEBP.
    const imageBuffer = await fs.readFile(file.path);

    const isValidWebP =
      imageBuffer.length >= 12 &&
      imageBuffer.toString("ascii", 0, 4) === "RIFF" &&
      imageBuffer.toString("ascii", 8, 12) === "WEBP";

    if (!isValidWebP) {
      await removeUploadedFile(file.path);

      return res.status(400).json({
        status: "error",
        message: "File bukan gambar WEBP yang valid.",
      });
    }

    const filePath = `/uploads/${file.filename}`;

    await db.query(
      `INSERT INTO media
       (original_name, filename, mime_type, file_size, file_path)
       VALUES (?, ?, ?, ?, ?)`,
      [
        file.originalname,
        file.filename,
        "image/webp",
        file.size,
        filePath,
      ]
    );

    const imageUrl = `${req.protocol}://${req.get("host")}${filePath}`;

    return res.status(201).json({
      status: "success",
      message: "Gambar berhasil di-upload.",
      data: {
        image_url: imageUrl,
        filename: file.filename,
        original_name: file.originalname,
        file_size: file.size,
      },
    });
  } catch (error) {
    if (file?.path) {
      await removeUploadedFile(file.path);
    }

    next(error);
  }
};
