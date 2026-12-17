
import ResourceManager from "../ResourceManager";

const config = {
  resource: "page_sections",
  title: "About Management",
  description: "Kelola seluruh konten halaman About Mahesa Multico.",

  sectionKey: "about",

  defaults: {
    section_key: "about",
    title: "About",
    subtitle: "Get to Know Us",
    sort_order: 0,
    is_visible: 1,
  },

  statusField: "is_visible",

  fields: [
    {
      name: "section_key",
      label: "Section Key",
      type: "text",
      required: true,
    },
    {
      name: "title",
      label: "Judul Utama",
      type: "text",
      required: true,
    },
    {
      name: "subtitle",
      label: "Eyebrow / Label",
      type: "text",
    },
    {
      name: "description",
      label: "Deskripsi Header",
      type: "textarea",
    },
    {
      name: "image_url",
      label: "Gambar Company Profile (WEBP)",
      type: "image",
    },
    {
      name: "content",
      label: "Konten Tambahan About (JSON)",
      type: "textarea",
    },
    {
      name: "sort_order",
      label: "Urutan",
      type: "number",
    },
    {
      name: "is_visible",
      label: "Status Tampil",
      type: "status",
    },
  ],

  columns: [
    "id",
    "title",
    "subtitle",
    "sort_order",
    "is_visible",
  ],
};

export default function AboutManager() {
  return <ResourceManager config={config} />;
}
