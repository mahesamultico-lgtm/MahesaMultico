import { X } from "lucide-react";
import ImageUploader from "./ImageUploader";

export default function ContentForm({
  config,
  form,
  editing,
  saving,
  uploading,
  onChange,
  onUploadingChange,
  onClose,
  onSubmit,
}) {
  return (
    <section className="content-form-panel">
      <div className="form-panel-heading">
        <div>
          <span className="eyebrow">CONTENT EDITOR</span>
          <h2>{editing ? "Edit Content" : "Create Content"}</h2>
        </div>

        <button
          className="icon-button"
          onClick={onClose}
          type="button"
          aria-label="Tutup formulir"
          disabled={saving || uploading}
        >
          <X size={19} />
        </button>
      </div>

      <form onSubmit={onSubmit} className="content-form">
        {config.fields.map((field) => (
          <div className="form-field" key={field.name}>
            <label>
              {field.label}{field.required ? " *" : ""}
            </label>

            {field.type === "image" ? (
              <ImageUploader
                value={form[field.name] || ""}
                onChange={(value) => onChange(field.name, value)}
                disabled={saving || uploading}
                onUploadingChange={onUploadingChange}
              />
            ) : field.type === "textarea" ? (
              <textarea
                rows={4}
                required={Boolean(field.required)}
                value={form[field.name] ?? ""}
                onChange={(event) =>
                  onChange(field.name, event.target.value)
                }
              />
            ) : field.type === "status" ? (
              <select
                value={form[field.name] ?? 1}
                onChange={(event) =>
                  onChange(field.name, Number(event.target.value))
                }
              >
                <option value={1}>Active</option>
                <option value={0}>Inactive</option>
              </select>
            ) : (
              <input
                type={field.type === "number" ? "number" : "text"}
                required={Boolean(field.required)}
                value={form[field.name] ?? ""}
                onChange={(event) =>
                  onChange(
                    field.name,
                    field.type === "number"
                      ? Number(event.target.value)
                      : event.target.value
                  )
                }
              />
            )}
          </div>
        ))}

        <div className="form-actions">
          <button
            type="button"
            className="admin-outline-button"
            onClick={onClose}
            disabled={saving || uploading}
          >
            Cancel
          </button>

          <button
            className="admin-primary-button"
            type="submit"
            disabled={saving || uploading}
          >
            {saving ? "Saving..." : uploading ? "Uploading..." : "Save Content"}
          </button>
        </div>
      </form>
    </section>
  );
}
