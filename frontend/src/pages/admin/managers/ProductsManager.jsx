import ResourceManager from "../ResourceManager";

const config = {
  resource: "products",
  title: "Products",
  description: "Kelola produk yang ditampilkan pada website.",
  fields: [
    { name: "title", label: "Product Name", required: true },
    { name: "description", label: "Description", type: "textarea" },
    { name: "image_url", label: "Product Image", type: "image" },
    { name: "sort_order", label: "Sort Order", type: "number" },
    { name: "is_active", label: "Status", type: "status" },
  ],
  columns: ["id", "title", "is_active"],
};

export default function ProductsManager() {
  return <ResourceManager config={config} />;
}
