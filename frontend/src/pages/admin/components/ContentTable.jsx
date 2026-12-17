import { Pencil, Trash2 } from "lucide-react";

export default function ContentTable({
  config,
  rows,
  loading,
  onEdit,
  onDelete,
}) {
  const renderValue = (item, key) => {
    if (key === "is_active" || key === "is_visible") {
      const active = Number(item[key]) === 1 || item[key] === true;

      return (
        <span className={active ? "status-active" : "status-inactive"}>
          {active ? "Active" : "Inactive"}
        </span>
      );
    }

    return item[key] ?? "—";
  };

  return (
    <section className="content-table-panel">
      <div className="table-panel-heading">
        <h2>Content List</h2>
        <span>{rows.length} records</span>
      </div>

      <div className="table-scroll">
        <table className="admin-table">
          <thead>
            <tr>
              {config.columns.map((column) => (
                <th key={column}>{column.replaceAll("_", " ")}</th>
              ))}
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan={config.columns.length + 1}>
                  Loading content...
                </td>
              </tr>
            ) : rows.length === 0 ? (
              <tr>
                <td colSpan={config.columns.length + 1}>
                  Belum ada data. Klik Add New untuk menambahkan.
                </td>
              </tr>
            ) : (
              rows.map((item) => (
                <tr key={item.id}>
                  {config.columns.map((column) => (
                    <td key={column}>
                      {renderValue(item, column)}
                    </td>
                  ))}

                  <td>
                    <div className="table-actions">
                      <button
                        className="table-edit-button"
                        onClick={() => onEdit(item)}
                        title="Edit"
                        type="button"
                      >
                        <Pencil size={15} />
                      </button>

                      <button
                        className="table-delete-button"
                        onClick={() => onDelete(item)}
                        title="Hapus"
                        type="button"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
