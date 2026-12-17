const errorHandler = require("../src/middleware/errorHandler");

describe("Error Handler Middleware Unit Testing", () => {
    let req;
    let res;
    let next;
    let consoleSpy;

    beforeEach(() => {
        req = {};

        res = {
            headersSent: false,
            status: jest.fn().mockReturnThis(),
            json: jest.fn()
        };

        next = jest.fn();

        consoleSpy = jest
            .spyOn(console, "error")
            .mockImplementation(() => {});
    });

    afterEach(() => {
        jest.restoreAllMocks();
    });

    test("Meneruskan error jika headers sudah dikirim", () => {
        res.headersSent = true;

        const error = new Error("Response already sent");

        errorHandler(error, req, res, next);

        expect(next).toHaveBeenCalledWith(error);
        expect(res.status).not.toHaveBeenCalled();
        expect(res.json).not.toHaveBeenCalled();
    });

    test("Menangani error file terlalu besar", () => {
        const error = new Error("File too large");
        error.code = "LIMIT_FILE_SIZE";

        errorHandler(error, req, res, next);

        expect(res.status).toHaveBeenCalledWith(400);
        expect(res.json).toHaveBeenCalledWith({
            status: "error",
            message: "Ukuran gambar maksimal 2 MB."
        });
    });

    test("Menangani error jumlah file tidak valid", () => {
        const error = new Error("Too many files");
        error.code = "LIMIT_FILE_COUNT";

        errorHandler(error, req, res, next);

        expect(res.status).toHaveBeenCalledWith(400);
        expect(res.json).toHaveBeenCalledWith({
            status: "error",
            message: "Jumlah file yang diunggah tidak valid."
        });
    });

    test("Menangani error format file selain WEBP", () => {
        const error = new Error(
            "Format tidak valid. Hanya gambar PNG yang diperbolehkan."
        );

        errorHandler(error, req, res, next);

        expect(res.status).toHaveBeenCalledWith(400);
        expect(res.json).toHaveBeenCalledWith({
            status: "error",
            message: "Format tidak valid. Hanya gambar WEBP yang diperbolehkan."
        });
    });

    test("Menangani error menggunakan statusCode", () => {
        const error = new Error("Data tidak valid");
        error.statusCode = 422;

        errorHandler(error, req, res, next);

        expect(res.status).toHaveBeenCalledWith(422);
        expect(res.json).toHaveBeenCalledWith({
            status: "error",
            message: "Data tidak valid"
        });
    });

    test("Menangani error menggunakan status jika statusCode tidak tersedia", () => {
        const error = new Error("Akses ditolak");
        error.status = 403;

        errorHandler(error, req, res, next);

        expect(res.status).toHaveBeenCalledWith(403);
        expect(res.json).toHaveBeenCalledWith({
            status: "error",
            message: "Akses ditolak"
        });
    });

    test("Menggunakan status 500 jika statusCode dan status tidak tersedia", () => {
        const error = new Error("Database connection failed");

        errorHandler(error, req, res, next);

        expect(res.status).toHaveBeenCalledWith(500);
        expect(res.json).toHaveBeenCalledWith({
            status: "error",
            message: "Terjadi kesalahan pada server."
        });
    });

    test("Menyembunyikan pesan error untuk status 5xx", () => {
        const error = new Error("Internal database details");
        error.statusCode = 503;

        errorHandler(error, req, res, next);

        expect(res.status).toHaveBeenCalledWith(503);
        expect(res.json).toHaveBeenCalledWith({
            status: "error",
            message: "Terjadi kesalahan pada server."
        });
    });

    test("Menggunakan pesan default jika error tidak memiliki message", () => {
        const error = {
            statusCode: 400
        };

        errorHandler(error, req, res, next);

        expect(res.status).toHaveBeenCalledWith(400);
        expect(res.json).toHaveBeenCalledWith({
            status: "error",
            message: "Permintaan tidak dapat diproses."
        });
    });

    test("Mencatat error ke console", () => {
        const error = new Error("Testing error log");

        errorHandler(error, req, res, next);

        expect(consoleSpy).toHaveBeenCalledWith(
            "Server Error:",
            "Testing error log"
        );
    });
});
