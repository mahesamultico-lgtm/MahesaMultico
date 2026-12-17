
const db = require("../config/database");

async function getDashboard(req, res, next) {
    try {
        const tables = [
            "products",
            "services",
            "inquiries",
            "partnerships",
            "process_steps",
            "media"
        ];

        const counts = {};

        for (const table of tables) {
            const [rows] = await db.query(
                `SELECT COUNT(*) AS total FROM ${table}`
            );

            counts[table] = rows[0].total;
        }

        const [inquiryStatuses] = await db.query(
            `SELECT status, COUNT(*) AS total
             FROM inquiries
             GROUP BY status`
        );

        return res.json({
            status: "success",
            message: "Data dashboard berhasil diambil",
            data: {
                totals: counts,
                inquiry_statuses: inquiryStatuses
            }
        });
    } catch (error) {
        next(error);
    }
}

module.exports = { getDashboard };
