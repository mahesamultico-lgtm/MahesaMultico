import { render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import ProtectedRoute from "../../src/services/ProtectedRoute";
import api from "../../src/services/api";

jest.mock("../../src/services/api", () => ({
  __esModule: true,
  default: {
    get: jest.fn()
  }
}));

describe("ProtectedRoute", () => {
  beforeEach(() => {
    localStorage.clear();
    jest.clearAllMocks();
  });

  const renderProtectedRoute = () =>
    render(
      <MemoryRouter initialEntries={["/admin/dashboard"]}>
        <Routes>
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute>
                <div>Dashboard Admin</div>
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/login"
            element={<div>Halaman Login</div>}
          />
        </Routes>
      </MemoryRouter>
    );

  test("menampilkan loading ketika memeriksa autentikasi", () => {
    localStorage.setItem("mahesa_token", "valid-token");
    api.get.mockReturnValue(new Promise(() => {}));

    renderProtectedRoute();

    expect(
      screen.getByText("Memeriksa autentikasi...")
    ).toBeInTheDocument();
  });

  test("mengalihkan pengguna jika token tidak tersedia", async () => {
    renderProtectedRoute();

    expect(await screen.findByText("Halaman Login"))
      .toBeInTheDocument();

    expect(api.get).not.toHaveBeenCalled();
  });

  test("menampilkan dashboard jika autentikasi berhasil", async () => {
    localStorage.setItem("mahesa_token", "valid-token");
    api.get.mockResolvedValue({
      data: { status: "success" }
    });

    renderProtectedRoute();

    expect(await screen.findByText("Dashboard Admin"))
      .toBeInTheDocument();

    expect(api.get).toHaveBeenCalledWith("/auth/profile");
  });

  test("menghapus token dan user jika autentikasi gagal", async () => {
    localStorage.setItem("mahesa_token", "invalid-token");
    localStorage.setItem(
      "mahesa_user",
      JSON.stringify({ username: "admin" })
    );

    api.get.mockRejectedValue(new Error("Unauthorized"));

    renderProtectedRoute();

    expect(await screen.findByText("Halaman Login"))
      .toBeInTheDocument();

    expect(localStorage.getItem("mahesa_token")).toBeNull();
    expect(localStorage.getItem("mahesa_user")).toBeNull();
  });

  test("tidak memperbarui state setelah komponen dilepas", async () => {
    localStorage.setItem("mahesa_token", "valid-token");

    let resolveRequest;

    api.get.mockReturnValue(
      new Promise((resolve) => {
        resolveRequest = resolve;
      })
    );

    const { unmount } = renderProtectedRoute();

    await waitFor(() => {
      expect(api.get).toHaveBeenCalledWith("/auth/profile");
    });

    unmount();

    resolveRequest({ data: { status: "success" } });

    await waitFor(() => {
      expect(api.get).toHaveBeenCalledTimes(1);
    });
  });
});
