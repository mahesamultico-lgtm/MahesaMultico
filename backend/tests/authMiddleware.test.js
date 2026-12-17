
const jwt = require("jsonwebtoken");

jest.mock("jsonwebtoken");

const {
    authenticateToken,
    authorizeRoles
} = require("../src/middleware/authMiddleware");

describe("Auth Middleware Unit Testing", () => {
    let req;
    let res;
    let next;

    beforeEach(() => {
        jest.clearAllMocks();

        process.env.JWT_SECRET = "test-secret";

        req = {
            headers: {},
            user: undefined
        };

        res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn().mockReturnThis()
        };

        next = jest.fn();
    });

    describe("authenticateToken()", () => {
        test("menolak request tanpa authorization header", () => {
            authenticateToken(req, res, next);

            expect(res.status).toHaveBeenCalledWith(401);
            expect(next).not.toHaveBeenCalled();
        });

        test("menolak token tanpa format Bearer", () => {
            req.headers.authorization = "Invalid token";

            authenticateToken(req, res, next);

            expect(res.status).toHaveBeenCalledWith(401);
            expect(next).not.toHaveBeenCalled();
        });

        test("menolak token jika JWT_SECRET tidak tersedia", () => {
            delete process.env.JWT_SECRET;

            req.headers.authorization = "Bearer valid-token";

            authenticateToken(req, res, next);

            expect(res.status).toHaveBeenCalledWith(500);
            expect(jwt.verify).not.toHaveBeenCalled();
        });

        test("berhasil memverifikasi token valid", () => {
            req.headers.authorization = "Bearer valid-token";

            jwt.verify.mockReturnValueOnce({
                id: 1,
                name: "Admin Mahesa",
                username: "admin",
                email: "admin@mahesamultico.com",
                role: "superadmin"
            });

            authenticateToken(req, res, next);

            expect(jwt.verify).toHaveBeenCalledWith(
                "valid-token",
                "test-secret"
            );

            expect(req.user).toEqual({
                id: 1,
                name: "Admin Mahesa",
                username: "admin",
                email: "admin@mahesamultico.com",
                role: "superadmin"
            });

            expect(next).toHaveBeenCalledTimes(1);
        });

        test("menolak token tidak valid", () => {
            req.headers.authorization = "Bearer invalid-token";

            jwt.verify.mockImplementationOnce(() => {
                throw new Error("Invalid token");
            });

            authenticateToken(req, res, next);

            expect(res.status).toHaveBeenCalledWith(401);
            expect(next).not.toHaveBeenCalled();
        });

        test("menolak token kedaluwarsa", () => {
            req.headers.authorization = "Bearer expired-token";

            jwt.verify.mockImplementationOnce(() => {
                throw new Error("Token expired");
            });

            authenticateToken(req, res, next);

            expect(res.status).toHaveBeenCalledWith(401);
        });
    });

    describe("authorizeRoles()", () => {
        test("mengizinkan superadmin", () => {
            req.user = {
                id: 1,
                role: "superadmin"
            };

            authorizeRoles("superadmin")(req, res, next);

            expect(next).toHaveBeenCalledTimes(1);
            expect(res.status).not.toHaveBeenCalled();
        });

        test("mengizinkan admin jika role sesuai", () => {
            req.user = {
                id: 2,
                role: "admin"
            };

            authorizeRoles("admin", "superadmin")(
                req,
                res,
                next
            );

            expect(next).toHaveBeenCalledTimes(1);
        });

        test("menolak jika user tidak tersedia", () => {
            req.user = undefined;

            authorizeRoles("admin")(req, res, next);

            expect(res.status).toHaveBeenCalledWith(403);
            expect(next).not.toHaveBeenCalled();
        });

        test("menolak jika role tidak memiliki izin", () => {
            req.user = {
                id: 2,
                role: "admin"
            };

            authorizeRoles("superadmin")(req, res, next);

            expect(res.status).toHaveBeenCalledWith(403);
            expect(next).not.toHaveBeenCalled();
        });
    });
});
