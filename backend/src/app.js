
const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();

// Middleware utama
app.use(cors());
app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ extended: true }));

// Upload gambar
app.use(
  "/uploads",
  express.static(path.join(__dirname, "../uploads"))
);

// Routes yang sudah tersedia
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/admin/cms", require("./routes/cmsRoutes"));
app.use("/api/admin/dashboard", require("./routes/dashboardRoutes"));
app.use("/api/admin/media", require("./routes/mediaRoutes"));
app.use("/api/public", require("./routes/publicRoutes"));

// API utama
app.get("/", (req, res) => {
  res.json({
    status: "success",
    message: "Mahesa Multico CMS API is running"
  });
});

// Error handler harus berada paling akhir
app.use(require("./middleware/errorHandler"));

module.exports = app;
