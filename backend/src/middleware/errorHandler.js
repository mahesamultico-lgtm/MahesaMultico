function errorHandler(err, req, res, next) {
    console.error("Server Error:", err.message);

    if (res.headersSent) {
        return next(err);
    }

    // File terlalu besar
    if (err.code === "LIMIT_FILE_SIZE") {
        return res.status(400).json({
            status: "error",
            message: "Ukuran gambar maksimal 2 MB."
        });
    }

    // Terlalu banyak file
    if (err.code === "LIMIT_FILE_COUNT") {
        return res.status(400).json({
            status: "error",
            message: "Jumlah file yang diunggah tidak valid."
        });
    }

    // Format file tidak sesuai
    if (
        err.message &&
        err.message.includes("Format tidak valid")
    ) {
        return res.status(400).json({
            status: "error",
            message: "Format tidak valid. Hanya gambar WEBP yang diperbolehkan."
        });
    }

    const statusCode = err.statusCode || err.status || 500;

    return res.status(statusCode).json({
        status: "error",
        message: statusCode >= 500
            ? "Terjadi kesalahan pada server."
            : err.message || "Permintaan tidak dapat diproses."
    });
}

module.exports = errorHandler;