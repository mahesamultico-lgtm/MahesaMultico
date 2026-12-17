import ResourceManager from "../ResourceManager";

const config = {
  resource: "process_steps",
  title: "Process",
  description: "Kelola langkah-langkah proses kerja Mahesa Multico.",
  fields: [
    { name: "title", label: "Step Title", required: true },
    { name: "description", label: "Description", type: "textarea" },
    { name: "sort_order", label: "Sort Order", type: "number" },
    { name: "is_active", label: "Status", type: "status" },
  ],
  columns: ["id", "title", "sort_order", "is_active"],
};
export default function ProcessManager() { return <ResourceManager config={config} />; }
