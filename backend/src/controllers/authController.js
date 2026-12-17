
const db = require("../config/database");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const login = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        const identifier = (username || email || "").trim();

        if (!identifier || !password) {
            return res.status(400).json({
                status: "error",
                message: "Username/email dan password wajib diisi"
            });
        }

        const [users] = await db.execute(
            `SELECT id, name, username, email, password, role
             FROM users
             WHERE username = ? OR email = ?
             LIMIT 1`,
            [identifier, identifier]
        );

        if (users.length === 0) {
            return res.status(401).json({
                status: "error",
                message: "Username/email atau password salah"
            });
        }

        const user = users[0];

        const passwordValid = await bcrypt.compare(
            password,
            user.password
        );

        if (!passwordValid) {
            return res.status(401).json({
                status: "error",
                message: "Username/email atau password salah"
            });
        }

        if (!process.env.JWT_SECRET) {
            throw new Error("JWT_SECRET belum dikonfigurasi");
        }

        const payload = {
            id: user.id,
            name: user.name,
            username: user.username,
            email: user.email,
            role: user.role
        };

        const token = jwt.sign(
            payload,
            process.env.JWT_SECRET,
            {
                expiresIn: process.env.JWT_EXPIRES_IN || "1d"
            }
        );

        return res.status(200).json({
            status: "success",
            message: "Login berhasil",
            data: {
                token,
                user: payload
            }
        });

    } catch (error) {
        console.error("Login Error:", error.message);

        return res.status(500).json({
            status: "error",
            message: "Terjadi kesalahan pada server"
        });
    }
};

const getProfile = async (req, res) => {
    try {
        const [users] = await db.execute(
            `SELECT id, name, username, email, role, created_at
             FROM users
             WHERE id = ?
             LIMIT 1`,
            [req.user.id]
        );

        if (users.length === 0) {
            return res.status(404).json({
                status: "error",
                message: "Admin tidak ditemukan"
            });
        }

        return res.status(200).json({
            status: "success",
            message: "Profil berhasil diambil",
            data: users[0]
        });

    } catch (error) {
        console.error("Profile Error:", error.message);

        return res.status(500).json({
            status: "error",
            message: "Gagal mengambil profil"
        });
    }
};

module.exports = {
    login,
    getProfile
};
