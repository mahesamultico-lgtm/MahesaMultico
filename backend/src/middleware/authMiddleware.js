
const jwt = require("jsonwebtoken");

function authenticateToken(req, res, next) {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                status: "error",
                message: "Token autentikasi tidak ditemukan"
            });
        }

        const token = authHeader.split(" ")[1];

        if (!process.env.JWT_SECRET) {
            return res.status(500).json({
                status: "error",
                message: "Konfigurasi JWT_SECRET belum tersedia"
            });
        }

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        req.user = {
            id: decoded.id,
            name: decoded.name,
            username: decoded.username,
            email: decoded.email,
            role: decoded.role
        };

        next();

    } catch (error) {
        return res.status(401).json({
            status: "error",
            message: "Token tidak valid atau sudah kedaluwarsa"
        });
    }
}

function authorizeRoles(...roles) {
    return (req, res, next) => {
        if (!req.user || !roles.includes(req.user.role)) {
            return res.status(403).json({
                status: "error",
                message: "Anda tidak memiliki izin mengakses fitur ini"
            });
        }

        next();
    };
}

module.exports = {
    authenticateToken,
    authorizeRoles
};
