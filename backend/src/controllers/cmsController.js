
const db = require("../config/database");

const resources = {
    products: {
        table: "products",
        fields: ["title", "description", "image_url", "is_active", "sort_order"],
        required: ["title"],
        public: true
    },

    services: {
        table: "services",
        fields: ["title", "description", "icon", "is_active", "sort_order"],
        required: ["title"],
        public: true
    },

    partnerships: {
        table: "partnerships",
        fields: [
            "audience",
            "title",
            "description",
            "features",
            "cta_label",
            "cta_target",
            "sort_order",
            "is_active"
        ],
        required: ["audience", "title"],
        public: true
    },

    process_steps: {
        table: "process_steps",
        fields: ["title", "description", "sort_order", "is_active"],
        required: ["title"],
        public: true
    },

    page_sections: {
        table: "page_sections",
        fields: [
            "section_key",
            "title",
            "subtitle",
            "description",
            "image_url",
            "content",
            "button_primary_label",
            "button_primary_target",
            "button_secondary_label",
            "button_secondary_target",
            "business_model_label",
            "business_model_title",
            "is_visible",
            "sort_order",
            "carousel_interval"
        ],
        required: ["section_key"],
        public: true
    },

    site_settings: {
        table: "site_settings",
        fields: ["setting_key", "setting_value"],
        required: ["setting_key"],
        public: true
    },

    inquiries: {
        table: "inquiries",
        fields: [
            "inquiry_type",
            "name",
            "company",
            "country",
            "email",
            "requirement",
            "message",
            "status"
        ],
        required: ["name", "email", "message"],
        public: false
    }
};

function getResource(req) {
    return resources[req.params.resource] || null;
}

function cleanData(body, fields) {
    const data = {};

    body = body && typeof body === "object" ? body : {};

    for (const field of fields) {
        if (Object.prototype.hasOwnProperty.call(body, field)) {
            let value = body[field];

            if (field === "features" && typeof value !== "string") {
                value = JSON.stringify(value);
            }

            if (["is_active", "is_visible"].includes(field)) {
                value =
                    value === true ||
                    value === 1 ||
                    value === "1"
                        ? 1
                        : 0;
            }

            data[field] = value;
        }
    }

    return data;
}

// ==============================
// ADMIN: LIST DATA
// ==============================

async function list(req, res, next) {
    try {
        const config = getResource(req);

        if (!config) {
            return res.status(404).json({
                status: "error",
                message: "Modul tidak ditemukan"
            });
        }

        let sql = `SELECT * FROM ${config.table}`;
        const values = [];

        if (config.table === "page_sections" && req.query.section_key) {
            sql += " WHERE section_key = ?";
            values.push(req.query.section_key);
        }

        if (config.fields.includes("sort_order")) {
            sql += " ORDER BY sort_order ASC, id ASC";
        } else {
            sql += " ORDER BY id DESC";
        }

        const [rows] = await db.execute(sql, values);

        return res.json({
            status: "success",
            message: "Data berhasil diambil",
            data: rows
        });
    } catch (error) {
        next(error);
    }
}

// ==============================
// ADMIN: GET DATA BY ID
// ==============================

async function getById(req, res, next) {
    try {
        const config = getResource(req);

        if (!config) {
            return res.status(404).json({
                status: "error",
                message: "Modul tidak ditemukan"
            });
        }

        const [rows] = await db.execute(
            `SELECT * FROM ${config.table} WHERE id = ? LIMIT 1`,
            [req.params.id]
        );

        if (rows.length === 0) {
            return res.status(404).json({
                status: "error",
                message: "Data tidak ditemukan"
            });
        }

        return res.json({
            status: "success",
            message: "Data berhasil diambil",
            data: rows[0]
        });
    } catch (error) {
        next(error);
    }
}

// ==============================
// ADMIN: CREATE
// ==============================

async function create(req, res, next) {
    try {
        const config = getResource(req);

        if (!config) {
            return res.status(404).json({
                status: "error",
                message: "Modul tidak ditemukan"
            });
        }

        const data = cleanData(req.body, config.fields);

        for (const field of config.required) {
            if (
                data[field] === undefined ||
                data[field] === null ||
                String(data[field]).trim() === ""
            ) {
                return res.status(400).json({
                    status: "error",
                    message: `${field} wajib diisi`
                });
            }
        }

        if (
            data.status &&
            !["new", "read", "replied", "archived"].includes(data.status)
        ) {
            return res.status(400).json({
                status: "error",
                message: "Status inquiry tidak valid"
            });
        }

        const columns = Object.keys(data);

        if (columns.length === 0) {
            return res.status(400).json({
                status: "error",
                message: "Tidak ada data yang dikirim"
            });
        }

        const placeholders = columns.map(() => "?").join(", ");
        const values = columns.map(column => data[column]);

        const [result] = await db.execute(
            `INSERT INTO ${config.table} (${columns.join(", ")})
             VALUES (${placeholders})`,
            values
        );

        return res.status(201).json({
            status: "success",
            message: "Data berhasil ditambahkan",
            data: {
                id: result.insertId
            }
        });
    } catch (error) {
        next(error);
    }
}

// ==============================
// ADMIN: UPDATE
// ==============================

async function update(req, res, next) {
    try {
        const config = getResource(req);

        if (!config) {
            return res.status(404).json({
                status: "error",
                message: "Modul tidak ditemukan"
            });
        }

        const data = cleanData(req.body, config.fields);
        const columns = Object.keys(data);

        if (columns.length === 0) {
            return res.status(400).json({
                status: "error",
                message: "Tidak ada data valid untuk diperbarui"
            });
        }

        if (
            data.status &&
            !["new", "read", "replied", "archived"].includes(data.status)
        ) {
            return res.status(400).json({
                status: "error",
                message: "Status inquiry tidak valid"
            });
        }

        const assignments = columns
            .map(column => `${column} = ?`)
            .join(", ");

        const values = columns.map(column => data[column]);

        const [result] = await db.execute(
            `UPDATE ${config.table}
             SET ${assignments}
             WHERE id = ?`,
            [...values, req.params.id]
        );

        if (result.affectedRows === 0) {
            const [rows] = await db.execute(
                `SELECT id FROM ${config.table} WHERE id = ? LIMIT 1`,
                [req.params.id]
            );

            if (rows.length === 0) {
                return res.status(404).json({
                    status: "error",
                    message: "Data tidak ditemukan"
                });
            }
        }

        return res.json({
            status: "success",
            message: "Data berhasil diperbarui"
        });
    } catch (error) {
        next(error);
    }
}

// ==============================
// ADMIN: DELETE
// ==============================

async function remove(req, res, next) {
    try {
        const config = getResource(req);

        if (!config) {
            return res.status(404).json({
                status: "error",
                message: "Modul tidak ditemukan"
            });
        }

        const [result] = await db.execute(
            `DELETE FROM ${config.table} WHERE id = ?`,
            [req.params.id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                status: "error",
                message: "Data tidak ditemukan"
            });
        }

        return res.json({
            status: "success",
            message: "Data berhasil dihapus"
        });
    } catch (error) {
        next(error);
    }
}

// ==============================
// PUBLIC: LIST CONTENT
// ==============================

async function publicList(req, res, next) {
    try {
        const config = getResource(req);

        if (!config || !config.public) {
            return res.status(404).json({
                status: "error",
                message: "Konten tidak ditemukan"
            });
        }

        let sql = `SELECT * FROM ${config.table}`;

        const conditions = [];
        const values = [];

        if (
            ["products", "services", "partnerships", "process_steps"].includes(
                config.table
            )
        ) {
            conditions.push("is_active = 1");
        }

        if (config.table === "page_sections") {
            conditions.push("is_visible = 1");

            // Memisahkan konten About, Home, dan section lainnya.
            if (req.query.section_key) {
                conditions.push("section_key = ?");
                values.push(req.query.section_key);
            }
        }

        if (conditions.length > 0) {
            sql += ` WHERE ${conditions.join(" AND ")}`;
        }

        if (config.fields.includes("sort_order")) {
            sql += " ORDER BY sort_order ASC, id ASC";
        } else {
            sql += " ORDER BY id ASC";
        }

        const [rows] = await db.execute(sql, values);

        return res.json({
            status: "success",
            message: "Konten berhasil diambil",
            data: rows
        });
    } catch (error) {
        next(error);
    }
}

// ==============================
// PUBLIC: CREATE INQUIRY
// ==============================

async function createPublicInquiry(req, res, next) {
    try {
        const {
            inquiry_type,
            name,
            company,
            country,
            email,
            requirement,
            message
        } = req.body;

        if (!name || !email || !message) {
            return res.status(400).json({
                status: "error",
                message: "Nama, email, dan pesan wajib diisi"
            });
        }

        const [result] = await db.execute(
            `INSERT INTO inquiries
            (inquiry_type, name, company, country, email, requirement, message)
            VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [
                inquiry_type || null,
                name,
                company || null,
                country || null,
                email,
                requirement || null,
                message
            ]
        );

        return res.status(201).json({
            status: "success",
            message: "Pesan berhasil dikirim",
            data: {
                id: result.insertId
            }
        });
    } catch (error) {
        next(error);
    }
}

module.exports = {
    list,
    getById,
    create,
    update,
    remove,
    publicList,
    createPublicInquiry
};
