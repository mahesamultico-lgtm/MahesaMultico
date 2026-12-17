const request = require("supertest");
const app = require("../src/app");

describe("Mahesa Multico API", () => {
  test("GET / harus mengembalikan status success", async () => {
    const response = await request(app).get("/");

    expect(response.status).toBe(200);
    expect(response.body.status).toBe("success");
    expect(response.body.message).toBe(
      "Mahesa Multico CMS API is running"
    );
  });

  test("Endpoint tidak dikenal harus mengembalikan 404", async () => {
    const response = await request(app).get("/endpoint-tidak-ada");

    expect(response.status).toBe(404);
    expect(response.body.status).toBe("error");
  });
});
