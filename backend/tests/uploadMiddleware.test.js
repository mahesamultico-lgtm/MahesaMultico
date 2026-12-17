jest.mock("multer", () => {
    const multer = jest.fn((options) => ({
        single: jest.fn((field) => ({
            field,
            options
        }))
    }));

    multer.diskStorage = jest.fn((config) => config);

    return multer;
});

const fs = require("fs");
const path = require("path");

function loadUploadMiddleware(directoryExists) {
    jest.spyOn(fs, "existsSync").mockReturnValue(directoryExists);
    const mkdirSpy = jest.spyOn(fs, "mkdirSync");

    let upload;
    let multer;

    jest.isolateModules(() => {
        upload = require("../src/middleware/uploadMiddleware");
        multer = require("multer");
    });

    return {
        upload,
        multer,
        mkdirSpy
    };
}

describe("Upload Middleware Unit Testing", () => {
    afterEach(() => {
        jest.restoreAllMocks();
    });

    test("Membuat folder uploads jika belum tersedia", () => {
        const { mkdirSpy } = loadUploadMiddleware(false);

        expect(mkdirSpy).toHaveBeenCalledWith(
            path.join(__dirname, "../uploads"),
            { recursive: true }
        );
    });

    test("Tidak membuat folder jika uploads sudah tersedia", () => {
        const { mkdirSpy } = loadUploadMiddleware(true);

        expect(mkdirSpy).not.toHaveBeenCalled();
    });

    test("Menggunakan konfigurasi penyimpanan disk", () => {
        const { multer } = loadUploadMiddleware(true);

        expect(multer.diskStorage).toHaveBeenCalledTimes(1);

        const storage = multer.diskStorage.mock.results[0].value;

        expect(storage.destination).toBeDefined();
        expect(storage.filename).toBeDefined();
    });

    test("Menentukan direktori tujuan upload", () => {
        const { multer } = loadUploadMiddleware(true);

        const storage = multer.diskStorage.mock.results[0].value;

        const callback = jest.fn();
        const req = {};
        const file = {
            originalname: "gambar.webp"
        };

        storage.destination(req, file, callback);

        expect(callback).toHaveBeenCalledWith(
            null,
            path.join(__dirname, "../uploads")
        );
    });

    test("Menghasilkan nama file WEBP yang unik", () => {
        const { multer } = loadUploadMiddleware(true);

        const storage = multer.diskStorage.mock.results[0].value;

        const callback = jest.fn();

        storage.filename(
            {},
            { originalname: "gambar.webp" },
            callback
        );

        expect(callback).toHaveBeenCalledTimes(1);

        const filename = callback.mock.calls[0][1];

        expect(filename).toMatch(/^\d+-[a-f0-9]{16}\.webp$/);
    });

    test("Menolak format file selain WEBP", () => {
        const { multer } = loadUploadMiddleware(true);

        const options = multer.mock.calls[0][0];

        const callback = jest.fn();

        options.fileFilter(
            {},
            {
                originalname: "gambar.png",
                mimetype: "image/png"
            },
            callback
        );

        expect(callback).toHaveBeenCalledWith(
            expect.any(Error)
        );

        expect(callback.mock.calls[0][0].message).toBe(
            "Format tidak valid. Hanya gambar WEBP yang diperbolehkan."
        );
    });

    test("Menerima format file WEBP", () => {
        const { multer } = loadUploadMiddleware(true);

        const options = multer.mock.calls[0][0];

        const callback = jest.fn();

        options.fileFilter(
            {},
            {
                originalname: "gambar.webp",
                mimetype: "image/webp"
            },
            callback
        );

        expect(callback).toHaveBeenCalledWith(null, true);
    });

    test("Membatasi ukuran file maksimal 2 MB", () => {
        const { multer } = loadUploadMiddleware(true);

        const options = multer.mock.calls[0][0];

        expect(options.limits).toEqual({
            fileSize: 2 * 1024 * 1024
        });
    });

    test("Menggunakan field upload bernama image", () => {
        const { upload } = loadUploadMiddleware(true);

        expect(upload.single).toBeDefined();

        expect(upload.single("image")).toEqual(
            expect.objectContaining({
                field: "image"
            })
        );
    });
});
