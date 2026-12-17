import api from "../../src/services/api";

describe("API Service", () => {
  let requestInterceptor;

  beforeAll(() => {
    requestInterceptor = api.interceptors.request.handlers[0];
  });

  beforeEach(() => {
    localStorage.clear();
  });

  test("menggunakan base URL backend yang benar", () => {
    expect(api.defaults.baseURL).toBe(
      "http://localhost:5000/api"
    );
  });

  test("tidak menambahkan Authorization jika token tidak tersedia", () => {
    const config = {
      headers: {}
    };

    const result = requestInterceptor.fulfilled(config);

    expect(result.headers.Authorization).toBeUndefined();
  });

  test("menambahkan Bearer Token jika token tersedia", () => {
    localStorage.setItem("mahesa_token", "test-token");

    const config = {
      headers: {}
    };

    const result = requestInterceptor.fulfilled(config);

    expect(result.headers.Authorization).toBe(
      "Bearer test-token"
    );
  });

  test("mempertahankan header request lainnya", () => {
    localStorage.setItem("mahesa_token", "test-token");

    const config = {
      headers: {
        "X-Custom-Header": "test-value"
      }
    };

    const result = requestInterceptor.fulfilled(config);

    expect(result.headers["X-Custom-Header"]).toBe(
      "test-value"
    );

    expect(result.headers.Authorization).toBe(
      "Bearer test-token"
    );
  });

  test("meneruskan error interceptor", async () => {
    const error = new Error("Request failed");

    await expect(
      requestInterceptor.rejected(error)
    ).rejects.toBe(error);
  });
});
