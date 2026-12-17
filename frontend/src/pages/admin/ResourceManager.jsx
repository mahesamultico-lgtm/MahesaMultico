
import { useCallback, useEffect, useState } from "react";
import { Plus, RefreshCw } from "lucide-react";
import Swal from "sweetalert2";
import api from "../../services/api";

import ContentForm from "./components/ContentForm";
import ContentTable from "./components/ContentTable";

const ALERT_COLOR = "#a96549";

const showAlert = (icon, title, text) =>
  Swal.fire({
    icon,
    title,
    text,
    confirmButtonText: "OK",
    confirmButtonColor: ALERT_COLOR,
  });

const getInitialForm = (config) => {
  const initial = Object.fromEntries(
    config.fields.map(({ name, type }) => [
      name,
      type === "status" ? 1 : type === "number" ? 0 : "",
    ])
  );

  return {
    ...initial,
    ...(config.defaults || {}),
  };
};

const getResponseItems = (response) => {
  const data = response?.data?.data;

  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.items)) return data.items;
  if (Array.isArray(data?.rows)) return data.rows;

  return [];
};

export default function ResourceManager({ config }) {
  const { resource } = config;

  const hasSortOrder = config.fields.some(
    (field) => field.name === "sort_order"
  );

  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({});

  const loadData = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await api.get(`/admin/cms/${resource}`, {
        params: config.sectionKey
          ? { section_key: config.sectionKey }
          : {},
      });

      let items = getResponseItems(response);

      if (hasSortOrder) {
        items = [...items].sort((a, b) => {
          const orderA = Number(a.sort_order) || 0;
          const orderB = Number(b.sort_order) || 0;

          if (orderA !== orderB) {
            return orderA - orderB;
          }

          return Number(a.id) - Number(b.id);
        });
      }

      setRows(items);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Gagal mengambil data konten."
      );
    } finally {
      setLoading(false);
    }
  }, [resource, config.sectionKey, hasSortOrder]);

  useEffect(() => {
    setFormOpen(false);
    setEditing(null);
    setForm({});
    setSuccess("");

    loadData();
  }, [loadData]);

  const openForm = (item = null) => {
    setError("");
    setSuccess("");
    setEditing(item);

    const initial = getInitialForm(config);

    if (item) {
      config.fields.forEach(({ name, type }) => {
        const value = item[name];

        if (type === "status") {
          initial[name] =
            Number(value) === 1 || value === true ? 1 : 0;
        } else if (
          name === "features" &&
          value &&
          typeof value === "object"
        ) {
          initial[name] = JSON.stringify(value, null, 2);
        } else {
          initial[name] = value ?? initial[name];
        }
      });
    }

    setForm(initial);
    setFormOpen(true);
  };

  const closeForm = () => {
    if (saving || uploading) return;

    setFormOpen(false);
    setEditing(null);
    setForm({});
    setError("");
    setSuccess("");
  };

  const handleFieldChange = (name, value) => {
    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const saveData = async (event) => {
    event.preventDefault();

    if (saving || uploading) return;

    setError("");
    setSuccess("");
    setSaving(true);

    try {
      const payload = {
        ...(config.defaults || {}),
      };

      config.fields.forEach(({ name, type }) => {
        let value = form[name];

        if (type === "number") {
          value =
            value === "" || value === null
              ? 0
              : Number(value);

          if (!Number.isFinite(value)) {
            throw new Error(
              `Nilai ${name} harus berupa angka yang valid.`
            );
          }
        }

        if (type === "status") {
          value =
            value === true || Number(value) === 1 ? 1 : 0;
        }

        payload[name] = value;
      });

      if (config.sectionKey) {
        payload.section_key = config.sectionKey;
      }

      if (editing) {
        await api.put(
          `/admin/cms/${resource}/${editing.id}`,
          payload
        );
      } else {
        await api.post(
          `/admin/cms/${resource}`,
          payload
        );
      }

      const message = editing
        ? "Data berhasil diperbarui."
        : "Data berhasil ditambahkan.";

      setFormOpen(false);
      setEditing(null);
      setForm({});

      await loadData();

      setSuccess(message);

      await showAlert("success", "Berhasil!", message);
    } catch (err) {
      const message =
        err.response?.data?.message ||
        err.message ||
        "Gagal menyimpan konten.";

      setError(message);

      await showAlert("error", "Gagal Menyimpan!", message);
    } finally {
      setSaving(false);
    }
  };

  const deleteData = async (item) => {
    const result = await Swal.fire({
      icon: "warning",
      title: "Hapus Data?",
      text: `Yakin ingin menghapus "${item.title || item.id}"?`,
      showCancelButton: true,
      confirmButtonText: "Ya, Hapus",
      cancelButtonText: "Batal",
      confirmButtonColor: "#c0392b",
      cancelButtonColor: "#777",
    });

    if (!result.isConfirmed) return;

    try {
      await api.delete(
        `/admin/cms/${resource}/${item.id}`
      );

      await loadData();

      setSuccess("Data berhasil dihapus.");

      await showAlert(
        "success",
        "Terhapus!",
        "Data berhasil dihapus."
      );
    } catch (err) {
      const message =
        err.response?.data?.message ||
        "Gagal menghapus konten.";

      setError(message);

      await showAlert(
        "error",
        "Gagal Menghapus!",
        message
      );
    }
  };

  return (
    <div className="admin-page">
      <div className="page-heading-row">
        <div>
          <span className="eyebrow">
            CONTENT MANAGEMENT
          </span>

          <h1>{config.title}.</h1>

          <p>{config.description}</p>
        </div>

        <div className="heading-actions">
          <button
            className="admin-outline-button"
            onClick={loadData}
            disabled={loading}
            type="button"
          >
            <RefreshCw size={15} />
            Refresh
          </button>

          <button
            className="admin-primary-button"
            onClick={() => openForm()}
            type="button"
          >
            <Plus size={17} />
            Add New
          </button>
        </div>
      </div>

      {error && (
        <div className="admin-error" role="alert">
          {error}
        </div>
      )}

      {success && (
        <div className="admin-success" role="status">
          {success}
        </div>
      )}

      {formOpen && (
        <ContentForm
          config={config}
          form={form}
          editing={editing}
          saving={saving}
          uploading={uploading}
          onChange={handleFieldChange}
          onUploadingChange={setUploading}
          onClose={closeForm}
          onSubmit={saveData}
        />
      )}

      <ContentTable
        config={config}
        rows={rows}
        loading={loading}
        onEdit={openForm}
        onDelete={deleteData}
      />
    </div>
  );
}
