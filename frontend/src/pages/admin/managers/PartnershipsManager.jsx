import ResourceManager from "../ResourceManager";

const config = {
  resource: "partnerships",
  title: "Partnerships",
  description: "Kelola informasi program kemitraan.",
  fields: [
    { name: "audience", label: "Audience", required: true },
    { name: "title", label: "Title", required: true },
    { name: "description", label: "Description", type: "textarea" },
    { name: "features", label: "Features (JSON atau teks)", type: "textarea" },
    { name: "cta_label", label: "CTA Label" },
    { name: "cta_target", label: "CTA Target" },
    { name: "sort_order", label: "Sort Order", type: "number" },
    { name: "is_active", label: "Status", type: "status" },
  ],
  columns: ["id", "title", "audience", "is_active"],
};

export default function PartnershipsManager() {
  return <ResourceManager config={config} />;
}
