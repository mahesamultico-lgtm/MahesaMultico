import ResourceManager from "../ResourceManager";

const config = {
  resource: "services",
  title: "Services",
  description: "Kelola layanan Mahesa Multico.",
  fields: [
    { name: "title", label: "Service Name", required: true },
    { name: "description", label: "Description", type: "textarea" },
    { name: "icon", label: "Icon Name" },
    { name: "sort_order", label: "Sort Order", type: "number" },
    { name: "is_active", label: "Status", type: "status" },
  ],
  columns: ["id", "title", "is_active"],
};

export default function ServicesManager() {
  return <ResourceManager config={config} />;
}
