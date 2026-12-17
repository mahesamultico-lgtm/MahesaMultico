jest.mock("../src/config/database", () => ({
    query: jest.fn()
}));

const db = require("../src/config/database");
const mediaController = require("../src/controllers/mediaController");

describe("Media Controller Unit Testing", () => {
    let req;
    let res;
    let next;

    beforeEach(() => {
        jest.clearAllMocks();

        req = {
            protocol: "http",
            get: jest.fn().mockReturnValue("localhost:5000"),
            file: {
                originalname: "gambar.webp",
                filename: "123456-abcdef1234567890.webp",
                mimetype: "image/webp",
                size: 1024
            }
        };

        res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn()
        };

        next = jest.fn();
    });

    test("Menolak upload jika file tidak tersedia", async () => {
        req.file = undefined;

        await mediaController.uploadImage(req, res, next);

        expect(res.status).toHaveBeenCalledWith(400);

        expect(res.json).toHaveBeenCalledWith({
            status: "error",
            message: "Silakan pilih gambar terlebih dahulu."
        });

        expect(db.query).not.toHaveBeenCalled();
        expect(next).not.toHaveBeenCalled();
    });

    test("Berhasil meng-upload gambar", async () => {
        db.query.mockResolvedValueOnce([{ insertId: 1 }]);

        await mediaController.uploadImage(req, res, next);

        expect(db.query).toHaveBeenCalledWith(
            expect.stringContaining("INSERT INTO media"),
            [
                "gambar.webp",
                "123456-abcdef1234567890.webp",
                "image/webp",
                1024,
                "/uploads/123456-abcdef1234567890.webp"
            ]
        );

        expect(req.get).toHaveBeenCalledWith("host");

        expect(res.status).toHaveBeenCalledWith(201);

        expect(res.json).toHaveBeenCalledWith({
            status: "success",
            message: "Gambar berhasil di-upload.",
            data: {
                image_url: "http://localhost:5000/uploads/123456-abcdef1234567890.webp",
                filename: "123456-abcdef1234567890.webp",
                original_name: "gambar.webp",
                file_size: 1024
            }
        });

        expect(next).not.toHaveBeenCalled();
    });

    test("Meneruskan error jika query database gagal", async () => {
        const error = new Error("Database connection failed");

        db.query.mockRejectedValueOnce(error);

        await mediaController.uploadImage(req, res, next);

        expect(next).toHaveBeenCalledWith(error);
        expect(res.json).not.toHaveBeenCalled();
    });
});
