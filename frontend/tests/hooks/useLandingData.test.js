import { renderHook, waitFor } from "@testing-library/react";
import useLandingData from "../../src/hooks/useLandingData";

const resources = [
  "products",
  "services",
  "process_steps",
  "partnerships",
  "page_sections"
];

describe("useLandingData Hook", () => {
  beforeEach(() => {
    global.fetch = jest.fn();
  });

  afterEach(() => {
    jest.resetAllMocks();
  });

  test("memiliki data awal kosong dan loading aktif", () => {
    global.fetch.mockImplementation(() => new Promise(() => {}));

    const { result } = renderHook(() => useLandingData());

    expect(result.current.data.products).toEqual([]);
    expect(result.current.data.services).toEqual([]);
    expect(result.current.data.process_steps).toEqual([]);
    expect(result.current.data.partnerships).toEqual([]);
    expect(result.current.data.page_sections).toEqual([]);

    resources.forEach(resource => {
      expect(result.current.loading[resource]).toBe(true);
      expect(result.current.errors[resource]).toBe("");
    });
  });

  test("mengambil seluruh data dari API", async () => {
    global.fetch.mockResolvedValue({
      ok: true,
      json: async () => ({
        status: "success",
        data: [{ id: 1, name: "Test Data" }]
      })
    });

    const { result } = renderHook(() => useLandingData());

    await waitFor(() => {
      resources.forEach(resource => {
        expect(result.current.loading[resource]).toBe(false);
        expect(result.current.data[resource]).toEqual([
          { id: 1, name: "Test Data" }
        ]);
      });
    });

    expect(global.fetch).toHaveBeenCalledTimes(5);
  });

  test("menangani API yang mengembalikan data kosong", async () => {
    global.fetch.mockResolvedValue({
      ok: true,
      json: async () => ({
        status: "success",
        data: null
      })
    });

    const { result } = renderHook(() => useLandingData());

    await waitFor(() => {
      resources.forEach(resource => {
        expect(result.current.loading[resource]).toBe(false);
        expect(result.current.data[resource]).toEqual([]);
      });
    });
  });

  test("menangani kegagalan salah satu API", async () => {
    global.fetch.mockImplementation(url => {
      if (url.endsWith("/products")) {
        return Promise.resolve({
          ok: false
        });
      }

      return Promise.resolve({
        ok: true,
        json: async () => ({
          status: "success",
          data: [{ id: 1 }]
        })
      });
    });

    const { result } = renderHook(() => useLandingData());

    await waitFor(() => {
      expect(result.current.loading.products).toBe(false);
      expect(result.current.errors.products).toBe(
        "Gagal mengambil data products"
      );
    });

    expect(result.current.data.products).toEqual([]);
    expect(result.current.data.services).toEqual([{ id: 1 }]);
  });

  test("menangani status API yang bukan success", async () => {
    global.fetch.mockResolvedValue({
      ok: true,
      json: async () => ({
        status: "error",
        message: "Server error"
      })
    });

    const { result } = renderHook(() => useLandingData());

    await waitFor(() => {
      resources.forEach(resource => {
        expect(result.current.loading[resource]).toBe(false);
        expect(result.current.errors[resource]).toBe("Server error");
      });
    });
  });

  test("menangani network error", async () => {
    global.fetch.mockRejectedValue(
      new Error("Network Error")
    );

    const { result } = renderHook(() => useLandingData());

    await waitFor(() => {
      resources.forEach(resource => {
        expect(result.current.loading[resource]).toBe(false);
        expect(result.current.errors[resource]).toBe("Network Error");
      });
    });
  });
});
