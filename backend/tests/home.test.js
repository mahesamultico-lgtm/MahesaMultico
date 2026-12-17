jest.mock("../src/config/database", () => ({
    query: jest.fn()
}));

const db = require("../src/config/database");
const { getDashboard } = require("../src/controllers/dashboardController");

describe("Dashboard Controller Testing", () => {
    let req;
    let res;
    let next;

    beforeEach(() => {
        jest.clearAllMocks();

        req = {};

        res = {
            json: jest.fn()
        };

        next = jest.fn();
    });

    test("Berhasil mengambil seluruh data dashboard", async () => {
        db.query
            .mockResolvedValueOnce([[{ total: 10 }]])
            .mockResolvedValueOnce([[{ total: 20 }]])
            .mockResolvedValueOnce([[{ total: 30 }]])
            .mockResolvedValueOnce([[{ total: 40 }]])
            .mockResolvedValueOnce([[{ total: 50 }]])
            .mockResolvedValueOnce([[{ total: 60 }]])
            .mockResolvedValueOnce([[
                { status: "pending", total: 5 },
                { status: "approved", total: 15 },
                { status: "rejected", total: 10 }
            ]]);

        await getDashboard(req, res, next);

        expect(db.query).toHaveBeenCalledTimes(7);

        expect(res.json).toHaveBeenCalledWith({
            status: "success",
            message: "Data dashboard berhasil diambil",
            data: {
                totals: {
                    products: 10,
                    services: 20,
                    inquiries: 30,
                    partnerships: 40,
                    process_steps: 50,
                    media: 60
                },
                inquiry_statuses: [
                    { status: "pending", total: 5 },
                    { status: "approved", total: 15 },
                    { status: "rejected", total: 10 }
                ]
            }
        });

        expect(next).not.toHaveBeenCalled();
    });

    test("Berhasil menangani tabel yang tidak memiliki data", async () => {
        db.query
            .mockResolvedValueOnce([[{ total: 0 }]])
            .mockResolvedValueOnce([[{ total: 0 }]])
            .mockResolvedValueOnce([[{ total: 0 }]])
            .mockResolvedValueOnce([[{ total: 0 }]])
            .mockResolvedValueOnce([[{ total: 0 }]])
            .mockResolvedValueOnce([[{ total: 0 }]])
            .mockResolvedValueOnce([[]]);

        await getDashboard(req, res, next);

        expect(res.json).toHaveBeenCalledWith({
            status: "success",
            message: "Data dashboard berhasil diambil",
            data: {
                totals: {
                    products: 0,
                    services: 0,
                    inquiries: 0,
                    partnerships: 0,
                    process_steps: 0,
                    media: 0
                },
                inquiry_statuses: []
            }
        });

        expect(next).not.toHaveBeenCalled();
    });

    test("Meneruskan error ketika query database gagal", async () => {
        const error = new Error("Database connection failed");

        db.query.mockRejectedValueOnce(error);

        await getDashboard(req, res, next);

        expect(next).toHaveBeenCalledWith(error);
        expect(res.json).not.toHaveBeenCalled();
    });
});
