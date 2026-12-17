
jest.mock("../src/config/database", () => ({
    execute: jest.fn(),
    query: jest.fn()
}));

const db = require("../src/config/database");
const controller = require("../src/controllers/cmsController");

describe("CMS Controller Unit Testing", () => {
    let req;
    let res;
    let next;

    beforeEach(() => {
        jest.clearAllMocks();

        req = {
            params: {},
            query: {},
            body: {}
        };

        res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn().mockReturnThis()
        };

        next = jest.fn();
    });

    describe("list()", () => {
        test("berhasil mengambil data products", async () => {
            const mockData = [{ id: 1, title: "Produk Test" }];

            req.params.resource = "products";
            db.execute.mockResolvedValue([mockData]);

            await controller.list(req, res, next);

            expect(db.execute).toHaveBeenCalledWith(
                "SELECT * FROM products ORDER BY id DESC",
                []
            );
            expect(res.json).toHaveBeenCalledWith(
                expect.objectContaining({
                    status: "success",
                    data: mockData
                })
            );
        });

        test("menolak resource tidak dikenal", async () => {
            req.params.resource = "unknown";

            await controller.list(req, res, next);

            expect(res.status).toHaveBeenCalledWith(404);
            expect(db.execute).not.toHaveBeenCalled();
        });

        test("memfilter page_sections berdasarkan section_key", async () => {
            req.params.resource = "page_sections";
            req.query.section_key = "hero";

            db.execute.mockResolvedValue([[]]);

            await controller.list(req, res, next);

            expect(db.execute).toHaveBeenCalledWith(
                "SELECT * FROM page_sections WHERE section_key = ? ORDER BY id DESC",
                ["hero"]
            );
        });
    });

    describe("getById()", () => {
        test("berhasil mengambil data berdasarkan ID", async () => {
            req.params.resource = "products";
            req.params.id = "1";

            db.execute.mockResolvedValue([
                [{ id: 1, title: "Produk Test" }]
            ]);

            await controller.getById(req, res, next);

            expect(res.json).toHaveBeenCalledWith(
                expect.objectContaining({
                    status: "success",
                    data: { id: 1, title: "Produk Test" }
                })
            );
        });

        test("mengembalikan 404 jika data tidak ditemukan", async () => {
            req.params.resource = "products";
            req.params.id = "999";

            db.execute.mockResolvedValue([[]]);

            await controller.getById(req, res, next);

            expect(res.status).toHaveBeenCalledWith(404);
        });
    });

    describe("create()", () => {
        test("berhasil menambahkan produk", async () => {
            req.params.resource = "products";
            req.body = {
                title: "Produk Baru",
                description: "Deskripsi produk",
                is_active: true
            };

            db.execute.mockResolvedValue([{ insertId: 10 }]);

            await controller.create(req, res, next);

            expect(db.execute).toHaveBeenCalledWith(
                expect.stringContaining("INSERT INTO products"),
                ["Produk Baru", "Deskripsi produk", 1]
            );

            expect(res.status).toHaveBeenCalledWith(201);
        });

        test("menolak data tanpa title", async () => {
            req.params.resource = "products";
            req.body = {
                description: "Produk tanpa judul"
            };

            await controller.create(req, res, next);

            expect(res.status).toHaveBeenCalledWith(400);
            expect(db.execute).not.toHaveBeenCalled();
        });

        test("menolak request tanpa data", async () => {
            req.params.resource = "products";
            req.body = {};

            await controller.create(req, res, next);

            expect(res.status).toHaveBeenCalledWith(400);
        });

        test("mengubah features menjadi JSON string", async () => {
            req.params.resource = "partnerships";
            req.body = {
                audience: "business",
                title: "Partnership Test",
                features: ["Feature A", "Feature B"]
            };

            db.execute.mockResolvedValue([{ insertId: 11 }]);

            await controller.create(req, res, next);

            expect(db.execute.mock.calls[0][1]).toContain(
                JSON.stringify(["Feature A", "Feature B"])
            );
        });
    });

    describe("update()", () => {
        test("berhasil memperbarui data", async () => {
            req.params.resource = "products";
            req.params.id = "1";
            req.body = { title: "Produk Updated" };

            db.execute.mockResolvedValue([{ affectedRows: 1 }]);

            await controller.update(req, res, next);

            expect(res.json).toHaveBeenCalledWith(
                expect.objectContaining({
                    status: "success"
                })
            );
        });

        test("menolak update tanpa data valid", async () => {
            req.params.resource = "products";
            req.params.id = "1";
            req.body = {};

            await controller.update(req, res, next);

            expect(res.status).toHaveBeenCalledWith(400);
        });

        test("mengembalikan 404 jika data tidak ditemukan", async () => {
            req.params.resource = "products";
            req.params.id = "999";
            req.body = { title: "Updated" };

            db.execute
                .mockResolvedValueOnce([{ affectedRows: 0 }])
                .mockResolvedValueOnce([[]]);

            await controller.update(req, res, next);

            expect(res.status).toHaveBeenCalledWith(404);
        });
    });

    describe("remove()", () => {
        test("berhasil menghapus data", async () => {
            req.params.resource = "products";
            req.params.id = "1";

            db.execute.mockResolvedValue([{ affectedRows: 1 }]);

            await controller.remove(req, res, next);

            expect(res.json).toHaveBeenCalledWith(
                expect.objectContaining({
                    status: "success"
                })
            );
        });

        test("mengembalikan 404 jika data tidak ditemukan", async () => {
            req.params.resource = "products";
            req.params.id = "999";

            db.execute.mockResolvedValue([{ affectedRows: 0 }]);

            await controller.remove(req, res, next);

            expect(res.status).toHaveBeenCalledWith(404);
        });
    });

    describe("publicList()", () => {
        test("hanya mengambil produk aktif", async () => {
            req.params.resource = "products";

            db.query.mockResolvedValue([
                [{ id: 1, title: "Produk Aktif", is_active: 1 }]
            ]);

            await controller.publicList(req, res, next);

            expect(db.query).toHaveBeenCalledWith(
                "SELECT * FROM products WHERE is_active = 1 ORDER BY id ASC"
            );
        });

        test("menolak resource inquiries untuk publik", async () => {
            req.params.resource = "inquiries";

            await controller.publicList(req, res, next);

            expect(res.status).toHaveBeenCalledWith(404);
        });
    });

    describe("createPublicInquiry()", () => {
        test("berhasil mengirim inquiry", async () => {
            req.body = {
                name: "Test User",
                email: "test@example.com",
                message: "Test inquiry"
            };

            db.execute.mockResolvedValue([{ insertId: 20 }]);

            await controller.createPublicInquiry(req, res, next);

            expect(res.status).toHaveBeenCalledWith(201);
        });

        test("menolak inquiry tanpa data wajib", async () => {
            req.body = {
                name: "Test User",
                email: ""
            };

            await controller.createPublicInquiry(req, res, next);

            expect(res.status).toHaveBeenCalledWith(400);
            expect(db.execute).not.toHaveBeenCalled();
        });
    });

    describe("Database error handling", () => {
        test("meneruskan error database ke middleware", async () => {
            req.params.resource = "products";

            const error = new Error("Database connection failed");
            db.execute.mockRejectedValue(error);

            await controller.list(req, res, next);

            expect(next).toHaveBeenCalledWith(error);
        });
    });
});


describe("CMS Controller Additional Coverage", () => {
    let req;
    let res;
    let next;

    beforeEach(() => {
        jest.clearAllMocks();

        req = {
            params: {},
            query: {},
            body: {}
        };

        res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn().mockReturnThis()
        };

        next = jest.fn();
    });

    describe("getById additional tests", () => {
        test("menolak resource tidak dikenal", async () => {
            req.params.resource = "unknown";

            await controller.getById(req, res, next);

            expect(res.status).toHaveBeenCalledWith(404);
            expect(db.execute).not.toHaveBeenCalled();
        });

        test("meneruskan error database", async () => {
            req.params.resource = "products";
            req.params.id = "1";

            const error = new Error("Get database error");
            db.execute.mockRejectedValue(error);

            await controller.getById(req, res, next);

            expect(next).toHaveBeenCalledWith(error);
        });
    });

    describe("create additional tests", () => {
        test("menolak resource tidak dikenal", async () => {
            req.params.resource = "unknown";

            await controller.create(req, res, next);

            expect(res.status).toHaveBeenCalledWith(404);
        });

        test("menolak status inquiry tidak valid", async () => {
            req.params.resource = "inquiries";
            req.body = {
                name: "Test User",
                email: "test@example.com",
                message: "Test message",
                status: "invalid"
            };

            await controller.create(req, res, next);

            expect(res.status).toHaveBeenCalledWith(400);
            expect(db.execute).not.toHaveBeenCalled();
        });

        test("meneruskan error database", async () => {
            req.params.resource = "products";
            req.body = { title: "Test Product" };

            const error = new Error("Create database error");
            db.execute.mockRejectedValue(error);

            await controller.create(req, res, next);

            expect(next).toHaveBeenCalledWith(error);
        });
    });

    describe("update additional tests", () => {
        test("menolak resource tidak dikenal", async () => {
            req.params.resource = "unknown";

            await controller.update(req, res, next);

            expect(res.status).toHaveBeenCalledWith(404);
        });

        test("menolak status inquiry tidak valid", async () => {
            req.params.resource = "inquiries";
            req.params.id = "1";
            req.body = { status: "invalid" };

            await controller.update(req, res, next);

            expect(res.status).toHaveBeenCalledWith(400);
            expect(db.execute).not.toHaveBeenCalled();
        });

        test("berhasil ketika data ditemukan tetapi tidak berubah", async () => {
            req.params.resource = "products";
            req.params.id = "1";
            req.body = { title: "Produk Lama" };

            db.execute
                .mockResolvedValueOnce([{ affectedRows: 0 }])
                .mockResolvedValueOnce([[{ id: 1 }]]);

            await controller.update(req, res, next);

            expect(db.execute).toHaveBeenCalledTimes(2);
            expect(res.json).toHaveBeenCalledWith(
                expect.objectContaining({
                    status: "success"
                })
            );
        });

        test("meneruskan error database", async () => {
            req.params.resource = "products";
            req.params.id = "1";
            req.body = { title: "Updated" };

            const error = new Error("Update database error");
            db.execute.mockRejectedValue(error);

            await controller.update(req, res, next);

            expect(next).toHaveBeenCalledWith(error);
        });
    });

    describe("remove additional tests", () => {
        test("menolak resource tidak dikenal", async () => {
            req.params.resource = "unknown";

            await controller.remove(req, res, next);

            expect(res.status).toHaveBeenCalledWith(404);
        });

        test("meneruskan error database", async () => {
            req.params.resource = "products";
            req.params.id = "1";

            const error = new Error("Delete database error");
            db.execute.mockRejectedValue(error);

            await controller.remove(req, res, next);

            expect(next).toHaveBeenCalledWith(error);
        });
    });

    describe("publicList additional tests", () => {
        test("hanya mengambil page sections yang terlihat", async () => {
            req.params.resource = "page_sections";

            db.query.mockResolvedValue([
                [{ id: 1, section_key: "hero", is_visible: 1 }]
            ]);

            await controller.publicList(req, res, next);

            expect(db.query).toHaveBeenCalledWith(
                "SELECT * FROM page_sections WHERE is_visible = 1 ORDER BY id ASC"
            );
        });

        test("meneruskan error database", async () => {
            req.params.resource = "products";

            const error = new Error("Public list database error");
            db.query.mockRejectedValue(error);

            await controller.publicList(req, res, next);

            expect(next).toHaveBeenCalledWith(error);
        });
    });

    describe("createPublicInquiry additional tests", () => {
        test("meneruskan error database", async () => {
            req.body = {
                name: "Test User",
                email: "test@example.com",
                message: "Test inquiry"
            };

            const error = new Error("Inquiry database error");
            db.execute.mockRejectedValue(error);

            await controller.createPublicInquiry(req, res, next);

            expect(next).toHaveBeenCalledWith(error);
        });
    });
});

