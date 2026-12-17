import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import ImageUploader from "../../../../src/pages/admin/components/ImageUploader";
import api from "../../../../src/services/api";
import Swal from "sweetalert2";

jest.mock("../../../../src/services/api", () => ({
  __esModule: true,
  default: {
    defaults: {
      baseURL: "http://localhost:5000/api",
    },
    post: jest.fn(),
  },
}));

jest.mock("sweetalert2", () => ({
  __esModule: true,
  default: {
    fire: jest.fn().mockResolvedValue({}),
  },
}));

describe("ImageUploader", () => {
  const onChange = jest.fn();
  const onUploadingChange = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    Swal.fire.mockResolvedValue({});
  });

  const renderUploader = (props = {}) =>
    render(
      <ImageUploader
        value=""
        onChange={onChange}
        onUploadingChange={onUploadingChange}
        {...props}
      />
    );

  const getFileInput = (container) =>
    container.querySelector('input[type="file"]');

  test("menampilkan informasi upload dan kondisi kosong", () => {
    const { container } = renderUploader();

    expect(screen.getByText("Choose WEBP Image")).toBeInTheDocument();
    expect(
      screen.getByText(/Hanya format WEBP yang diperbolehkan/)
    ).toBeInTheDocument();
    expect(
      screen.getByText("Belum ada gambar dipilih")
    ).toBeInTheDocument();
    expect(getFileInput(container)).toHaveAttribute(
      "accept",
      ".webp,image/webp"
    );
  });

  test("menolak file selain WEBP", async () => {
    const { container } = renderUploader();
    const file = new File(["gambar"], "gambar.png", {
      type: "image/png",
    });

    fireEvent.change(getFileInput(container), {
      target: { files: [file] },
    });

    await waitFor(() => {
      expect(Swal.fire).toHaveBeenCalledWith(
        expect.objectContaining({
          icon: "error",
          title: "Format Tidak Didukung!",
        })
      );
    });

    expect(api.post).not.toHaveBeenCalled();
    expect(onChange).not.toHaveBeenCalled();
  });

  test("menolak ekstensi WEBP dengan MIME type yang tidak sesuai", async () => {
    const { container } = renderUploader();
    const file = new File(["gambar"], "gambar.webp", {
      type: "image/png",
    });

    fireEvent.change(getFileInput(container), {
      target: { files: [file] },
    });

    await waitFor(() => {
      expect(Swal.fire).toHaveBeenCalledWith(
        expect.objectContaining({
          title: "Format Tidak Didukung!",
        })
      );
    });

    expect(api.post).not.toHaveBeenCalled();
  });

  test("menolak file yang ukurannya lebih dari 2 MB", async () => {
    const { container } = renderUploader();
    const file = new File([new Uint8Array(2 * 1024 * 1024 + 1)], "besar.webp", {
      type: "image/webp",
    });

    fireEvent.change(getFileInput(container), {
      target: { files: [file] },
    });

    await waitFor(() => {
      expect(Swal.fire).toHaveBeenCalledWith(
        expect.objectContaining({
          icon: "warning",
          title: "Ukuran File Terlalu Besar!",
        })
      );
    });

    expect(api.post).not.toHaveBeenCalled();
  });

  test("berhasil meng-upload file WEBP dan memperbarui value", async () => {
    api.post.mockResolvedValue({
      data: {
        data: {
          image_url: "/uploads/gambar.webp",
        },
      },
    });

    const { container } = renderUploader();
    const file = new File(["gambar"], "gambar.webp", {
      type: "image/webp",
    });

    fireEvent.change(getFileInput(container), {
      target: { files: [file] },
    });

    await waitFor(() => {
      expect(api.post).toHaveBeenCalledWith(
        "/admin/media/upload",
        expect.any(FormData)
      );
      expect(onChange).toHaveBeenCalledWith("/uploads/gambar.webp");
      expect(onUploadingChange).toHaveBeenNthCalledWith(1, true);
      expect(onUploadingChange).toHaveBeenLastCalledWith(false);
    });

    expect(Swal.fire).toHaveBeenCalledWith(
      expect.objectContaining({
        icon: "success",
        title: "Upload Berhasil!",
      })
    );
  });

  test("menampilkan error ketika server tidak mengembalikan image URL", async () => {
    api.post.mockResolvedValue({
      data: { data: {} },
    });

    const { container } = renderUploader();
    const file = new File(["gambar"], "gambar.webp", {
      type: "image/webp",
    });

    fireEvent.change(getFileInput(container), {
      target: { files: [file] },
    });

    await waitFor(() => {
      expect(Swal.fire).toHaveBeenCalledWith(
        expect.objectContaining({
          icon: "error",
          title: "Upload Gagal!",
          text: "URL gambar tidak ditemukan dari server.",
        })
      );
    });

    expect(onChange).not.toHaveBeenCalled();
    expect(onUploadingChange).toHaveBeenLastCalledWith(false);
  });

  test("menampilkan pesan ketika backend tidak dapat dihubungi", async () => {
    api.post.mockRejectedValue(new Error("Network Error"));
    const warnSpy = jest.spyOn(console, "warn").mockImplementation(() => {});

    const { container } = renderUploader();
    const file = new File(["gambar"], "gambar.webp", {
      type: "image/webp",
    });

    fireEvent.change(getFileInput(container), {
      target: { files: [file] },
    });

    await waitFor(() => {
      expect(Swal.fire).toHaveBeenCalledWith(
        expect.objectContaining({
          title: "Upload Gagal!",
          text: "Backend tidak dapat dihubungi.",
        })
      );
    });

    expect(onUploadingChange).toHaveBeenLastCalledWith(false);
    warnSpy.mockRestore();
  });

  test("menampilkan pesan khusus untuk HTTP 401", async () => {
    api.post.mockRejectedValue({
      response: { status: 401 },
    });
    jest.spyOn(console, "warn").mockImplementation(() => {});

    const { container } = renderUploader();
    const file = new File(["gambar"], "gambar.webp", {
      type: "image/webp",
    });

    fireEvent.change(getFileInput(container), {
      target: { files: [file] },
    });

    await waitFor(() => {
      expect(Swal.fire).toHaveBeenCalledWith(
        expect.objectContaining({
          text: "Sesi login berakhir. Silakan login kembali.",
        })
      );
    });
  });

  test("menampilkan pesan khusus untuk HTTP 403", async () => {
    api.post.mockRejectedValue({
      response: { status: 403 },
    });
    jest.spyOn(console, "warn").mockImplementation(() => {});

    const { container } = renderUploader();
    const file = new File(["gambar"], "gambar.webp", {
      type: "image/webp",
    });

    fireEvent.change(getFileInput(container), {
      target: { files: [file] },
    });

    await waitFor(() => {
      expect(Swal.fire).toHaveBeenCalledWith(
        expect.objectContaining({
          text: "Akses upload ditolak.",
        })
      );
    });
  });

  test("menampilkan preview gambar dari URL relatif", () => {
    renderUploader({ value: "/uploads/gambar.webp" });

    expect(screen.getByAltText("Preview gambar")).toHaveAttribute(
      "src",
      "http://localhost:5000/uploads/gambar.webp"
    );
  });

  test("mempertahankan URL gambar eksternal", () => {
    renderUploader({ value: "https://example.com/gambar.webp" });

    expect(screen.getByAltText("Preview gambar")).toHaveAttribute(
      "src",
      "https://example.com/gambar.webp"
    );
  });

  test("menghapus gambar melalui tombol Hapus gambar", () => {
    renderUploader({ value: "/uploads/gambar.webp" });

    fireEvent.click(screen.getByRole("button", { name: "Hapus gambar" }));

    expect(onChange).toHaveBeenCalledWith("");
  });

  test("menonaktifkan input dan tombol hapus ketika disabled", () => {
    const { container } = renderUploader({
      value: "/uploads/gambar.webp",
      disabled: true,
    });

    expect(getFileInput(container)).toBeDisabled();
    expect(screen.getByRole("button", { name: "Hapus gambar" }))
      .toBeDisabled();
  });
});
