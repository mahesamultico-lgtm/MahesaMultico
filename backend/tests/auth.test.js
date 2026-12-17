
const db = require("../src/config/database");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

jest.mock("../src/config/database");
jest.mock("bcryptjs");
jest.mock("jsonwebtoken");

const { login, getProfile } = require("../src/controllers/authController");

describe("Auth Controller Unit Testing", () => {
    let req;
    let res;
    let consoleError;

    const mockUser = {
        id: 1,
        name: "Admin Mahesa",
        username: "admin",
        email: "admin@mahesamultico.com",
        password: "hashed_password",
        role: "superadmin"
    };

    beforeEach(() => {
        jest.clearAllMocks();

        process.env.JWT_SECRET = "test-secret";
        process.env.JWT_EXPIRES_IN = "1d";

        req = {
            body: {},
            user: { id: 1 }
        };

        res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn().mockReturnThis()
        };

        consoleError = jest.spyOn(console, "error")
            .mockImplementation(() => {});
    });

    afterEach(() => {
        consoleError.mockRestore();
    });

    describe("login()", () => {
        test("berhasil login menggunakan username", async () => {
            req.body = {
                username: "admin",
                password: "password123"
            };

            db.execute.mockResolvedValueOnce([[mockUser]]);
            bcrypt.compare.mockResolvedValueOnce(true);
            jwt.sign.mockReturnValueOnce("mock-jwt-token");

            await login(req, res);

            expect(db.execute).toHaveBeenCalledTimes(1);
            expect(bcrypt.compare).toHaveBeenCalledWith(
                "password123",
                mockUser.password
            );

            expect(jwt.sign).toHaveBeenCalledWith(
                expect.objectContaining({
                    id: 1,
                    username: "admin",
                    role: "superadmin"
                }),
                "test-secret",
                { expiresIn: "1d" }
            );

            expect(res.status).toHaveBeenCalledWith(200);
            expect(res.json).toHaveBeenCalledWith(
                expect.objectContaining({
                    status: "success",
                    data: expect.objectContaining({
                        token: "mock-jwt-token"
                    })
                })
            );
        });

        test("berhasil login menggunakan email", async () => {
            req.body = {
                email: "admin@mahesamultico.com",
                password: "password123"
            };

            db.execute.mockResolvedValueOnce([[mockUser]]);
            bcrypt.compare.mockResolvedValueOnce(true);
            jwt.sign.mockReturnValueOnce("email-jwt-token");

            await login(req, res);

            expect(db.execute).toHaveBeenCalledWith(
                expect.any(String),
                [
                    "admin@mahesamultico.com",
                    "admin@mahesamultico.com"
                ]
            );

            expect(res.status).toHaveBeenCalledWith(200);
        });

        test("menghapus spasi pada identifier", async () => {
            req.body = {
                username: " admin ",
                password: "password123"
            };

            db.execute.mockResolvedValueOnce([[mockUser]]);
            bcrypt.compare.mockResolvedValueOnce(true);
            jwt.sign.mockReturnValueOnce("token");

            await login(req, res);

            expect(db.execute).toHaveBeenCalledWith(
                expect.any(String),
                ["admin", "admin"]
            );
        });

        test("menolak login jika username kosong", async () => {
            req.body = {
                username: "",
                password: "password123"
            };

            await login(req, res);

            expect(res.status).toHaveBeenCalledWith(400);
            expect(db.execute).not.toHaveBeenCalled();
        });

        test("menolak login jika password kosong", async () => {
            req.body = {
                username: "admin",
                password: ""
            };

            await login(req, res);

            expect(res.status).toHaveBeenCalledWith(400);
            expect(db.execute).not.toHaveBeenCalled();
        });

        test("menolak login jika username dan password tidak tersedia", async () => {
            req.body = {};

            await login(req, res);

            expect(res.status).toHaveBeenCalledWith(400);
        });

        test("mengembalikan 401 jika user tidak ditemukan", async () => {
            req.body = {
                username: "unknown",
                password: "password123"
            };

            db.execute.mockResolvedValueOnce([[]]);

            await login(req, res);

            expect(res.status).toHaveBeenCalledWith(401);
            expect(bcrypt.compare).not.toHaveBeenCalled();
        });

        test("mengembalikan 401 jika password salah", async () => {
            req.body = {
                username: "admin",
                password: "wrongpassword"
            };

            db.execute.mockResolvedValueOnce([[mockUser]]);
            bcrypt.compare.mockResolvedValueOnce(false);

            await login(req, res);

            expect(res.status).toHaveBeenCalledWith(401);
            expect(jwt.sign).not.toHaveBeenCalled();
        });

        test("mengembalikan 500 jika JWT_SECRET tidak tersedia", async () => {
            delete process.env.JWT_SECRET;

            req.body = {
                username: "admin",
                password: "password123"
            };

            db.execute.mockResolvedValueOnce([[mockUser]]);
            bcrypt.compare.mockResolvedValueOnce(true);

            await login(req, res);

            expect(res.status).toHaveBeenCalledWith(500);
            expect(jwt.sign).not.toHaveBeenCalled();
        });

        test("menggunakan masa berlaku token default jika JWT_EXPIRES_IN kosong", async () => {
            delete process.env.JWT_EXPIRES_IN;

            req.body = {
                username: "admin",
                password: "password123"
            };

            db.execute.mockResolvedValueOnce([[mockUser]]);
            bcrypt.compare.mockResolvedValueOnce(true);
            jwt.sign.mockReturnValueOnce("default-token");

            await login(req, res);

            expect(jwt.sign).toHaveBeenCalledWith(
                expect.any(Object),
                "test-secret",
                { expiresIn: "1d" }
            );
        });

        test("menangani database error saat login", async () => {
            req.body = {
                username: "admin",
                password: "password123"
            };

            db.execute.mockRejectedValueOnce(
                new Error("Database connection failed")
            );

            await login(req, res);

            expect(res.status).toHaveBeenCalledWith(500);
            expect(consoleError).toHaveBeenCalled();
        });

        test("menangani error bcrypt", async () => {
            req.body = {
                username: "admin",
                password: "password123"
            };

            db.execute.mockResolvedValueOnce([[mockUser]]);
            bcrypt.compare.mockRejectedValueOnce(
                new Error("Bcrypt error")
            );

            await login(req, res);

            expect(res.status).toHaveBeenCalledWith(500);
        });

        test("menangani error JWT signing", async () => {
            req.body = {
                username: "admin",
                password: "password123"
            };

            db.execute.mockResolvedValueOnce([[mockUser]]);
            bcrypt.compare.mockResolvedValueOnce(true);
            jwt.sign.mockImplementationOnce(() => {
                throw new Error("JWT signing failed");
            });

            await login(req, res);

            expect(res.status).toHaveBeenCalledWith(500);
        });
    });

    describe("getProfile()", () => {
        test("berhasil mengambil profil admin", async () => {
            const profile = {
                id: 1,
                name: "Admin Mahesa",
                username: "admin",
                email: "admin@mahesamultico.com",
                role: "superadmin",
                created_at: "2026-01-01"
            };

            db.execute.mockResolvedValueOnce([[profile]]);

            await getProfile(req, res);

            expect(db.execute).toHaveBeenCalledWith(
                expect.stringContaining("WHERE id = ?"),
                [1]
            );

            expect(res.status).toHaveBeenCalledWith(200);
            expect(res.json).toHaveBeenCalledWith(
                expect.objectContaining({
                    status: "success",
                    data: profile
                })
            );
        });

        test("mengembalikan 404 jika admin tidak ditemukan", async () => {
            db.execute.mockResolvedValueOnce([[]]);

            await getProfile(req, res);

            expect(res.status).toHaveBeenCalledWith(404);
        });

        test("menangani database error saat mengambil profil", async () => {
            db.execute.mockRejectedValueOnce(
                new Error("Profile database error")
            );

            await getProfile(req, res);

            expect(res.status).toHaveBeenCalledWith(500);
            expect(consoleError).toHaveBeenCalled();
        });
    });
});
