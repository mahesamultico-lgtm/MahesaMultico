
require("dotenv").config();

const readline = require("readline");
const bcrypt = require("bcryptjs");
const db = require("../config/database");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function ask(question) {
    return new Promise((resolve) => {
        rl.question(question, resolve);
    });
}

async function createAdmin() {
    try {
        console.log("\n=== BUAT SUPERADMIN MAHESA MULTICO ===\n");

        const name = (await ask("Nama lengkap: ")).trim();
        const username = (await ask("Username: ")).trim();
        const email = (await ask("Email: ")).trim();
        const password = await ask("Password: ");

        if (!name || !username || !email || !password) {
            throw new Error("Semua data wajib diisi.");
        }

        if (password.length < 8) {
            throw new Error("Password minimal 8 karakter.");
        }

        const [existing] = await db.execute(
            "SELECT id FROM users WHERE username = ? OR email = ? LIMIT 1",
            [username, email]
        );

        if (existing.length > 0) {
            throw new Error("Username atau email sudah digunakan.");
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        await db.execute(
            `INSERT INTO users
            (name, username, email, password, role)
            VALUES (?, ?, ?, ?, ?)`,
            [name, username, email, hashedPassword, "superadmin"]
        );

        console.log("\nSuperadmin berhasil dibuat!");
    } catch (error) {
        console.error("\nGagal membuat Superadmin:", error.message);
        process.exitCode = 1;
    } finally {
        rl.close();
        await db.end();
    }
}

createAdmin();
