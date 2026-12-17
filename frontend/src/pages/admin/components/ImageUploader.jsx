
import { useRef, useState } from "react";
import { Image as ImageIcon, Upload, X } from "lucide-react";
import Swal from "sweetalert2";
import api from "../../../services/api";

const MAX_IMAGE_SIZE = 2 * 1024 * 1024;
const ALERT_COLOR = "#a96549";

const showAlert = (icon, title, text) =>
  Swal.fire({
    icon,
    title,
    text,
    confirmButtonText: "OK",
    confirmButtonColor: ALERT_COLOR,
  });

const getImageUrl = (url) => {
  if (!url) return "";

  if (/^(https?:)?\/\//i.test(url)) {
    return url;
  }

  const base = (
    api.defaults.baseURL || "http://localhost:5000/api"
  ).replace(/\/api\/?$/, "").replace(/\/$/, "");

  return `${base}/${url.replace(/^\/+/, "")}`;
};

// Memeriksa signature asli file WEBP.
const isValidWebP = async (file) => {
  if (!file.name.toLowerCase().endsWith(".webp")) {
    return false;
  }

  const buffer = await file.slice(0, 12).arrayBuffer();
  const bytes = new Uint8Array(buffer);

  if (bytes.length < 12) return false;

  const riff =
    String.fromCharCode(...bytes.slice(0, 4)) === "RIFF";

  const webp =
    String.fromCharCode(...bytes.slice(8, 12)) === "WEBP";

  return riff && webp;
};

export default function ImageUploader({
  value,
  onChange,
  disabled,
  onUploadingChange,
}) {
  const inputRef = useRef(null);
  const [uploading, setUploading] = useState(false);

  const handleUpload = async (event) => {
    const input = event.currentTarget;
    const file = input.files?.[0];

    if (!file) return;

    try {
      if (file.size > MAX_IMAGE_SIZE) {
        await showAlert(
          "warning",
          "Ukuran File Terlalu Besar!",
          "Ukuran gambar maksimal adalah 2 MB."
        );
        return;
      }

      const validWebP = await isValidWebP(file);

      if (!validWebP) {
        await showAlert(
          "error",
          "Format Tidak Didukung!",
          "File harus benar-benar berupa gambar WEBP yang valid."
        );
        return;
      }

      setUploading(true);
      onUploadingChange?.(true);

      const formData = new FormData();
      formData.append("image", file);

      const response = await api.post(
        "/admin/media/upload",
        formData
      );

      const imageUrl = response.data?.data?.image_url;

      if (
        typeof imageUrl !== "string" ||
        !imageUrl.trim()
      ) {
        throw new Error(
          "URL gambar tidak ditemukan dari server."
        );
      }

      onChange(imageUrl);

      await showAlert(
        "success",
        "Upload Berhasil!",
        "Gambar WEBP berhasil di-upload."
      );
    } catch (err) {
      console.warn("Upload image error:", err);

      const status = err.response?.status;

      const message =
        err.response?.data?.message ||
        (status === 401
          ? "Sesi login berakhir. Silakan login kembali."
          : status === 403
            ? "Akses upload ditolak."
            : status === 404
              ? "Route upload tidak ditemukan."
              : status === 413
                ? "Ukuran gambar melebihi batas 2 MB."
                : !err.response
                  ? "Backend tidak dapat dihubungi."
                  : err.message || "Gagal meng-upload gambar.");

      await showAlert(
        "error",
        "Upload Gagal!",
        message
      );
    } finally {
      setUploading(false);
      onUploadingChange?.(false);

      if (inputRef.current) {
        inputRef.current.value = "";
      }
    }
  };

  const handleRemove = () => {
    if (disabled || uploading) return;
    onChange("");
  };

  return (
    <div className="image-upload-field">
      <label className="image-upload-button">
        <Upload size={17} />
        {uploading ? "Uploading..." : "Choose WEBP Image"}

        <input
          ref={inputRef}
          type="file"
          accept=".webp,image/webp"
          onChange={handleUpload}
          disabled={disabled || uploading}
          hidden
        />
      </label>

      <small className="upload-warning">
        ⚠ PERHATIAN: Hanya format WEBP yang diperbolehkan.
        Ukuran maksimal 2 MB.
      </small>

      {value ? (
        <div className="image-preview">
          <img
            src={getImageUrl(value)}
            alt="Preview gambar"
            onError={(event) => {
              event.currentTarget.style.display = "none";
            }}
          />

          <button
            type="button"
            className="admin-outline-button"
            onClick={handleRemove}
            disabled={disabled || uploading}
          >
            <X size={15} />
            Hapus gambar
          </button>
        </div>
      ) : (
        <div className="image-preview-empty">
          <ImageIcon size={30} />
          <span>Belum ada gambar dipilih</span>
        </div>
      )}
    </div>
  );
}
