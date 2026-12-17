
const express = require("express");
const router = express.Router();

const {
    login,
    getProfile
} = require("../controllers/authController");

const {
    authenticateToken
} = require("../middleware/authMiddleware");

// Login admin
router.post("/login", login);

// Ambil profil admin yang sedang login
router.get("/profile", authenticateToken, getProfile);

module.exports = router;
