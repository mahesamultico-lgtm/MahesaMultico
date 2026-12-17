
import ResourceManager from "../ResourceManager";

const config = {
  resource: "page_sections",
  title: "Home Slider Management",
  description:
    "Kelola beberapa slide banner halaman utama website. Atur urutan dan status tampil setiap slide.",

  statusField: "is_visible",

  fields: [
    {
      name: "section_key",
      label: "Section",
      type: "select",
      required: true,
      options: [
        { value: "home", label: "Home / Hero" }
      ]
    },
    {
      name: "title",
      label: "Judul Slide",
      type: "text",
      required: true
    },
    {
      name: "subtitle",
      label: "Subtitle",
      type: "text"
    },
    {
      name: "description",
      label: "Deskripsi",
      type: "textarea"
    },
    {
      name: "image_url",
      label: "Gambar Slide (WEBP)",
      type: "image"
    },
    {
      name: "button_primary_label",
      label: "Teks Tombol Utama",
      type: "text"
    },
    {
      name: "button_primary_target",
      label: "Link Tombol Utama",
      type: "text"
    },
    {
      name: "button_secondary_label",
      label: "Teks Tombol Kedua",
      type: "text"
    },
    {
      name: "button_secondary_target",
      label: "Link Tombol Kedua",
      type: "text"
    },
    {
      name: "carousel_interval",
      label: "Durasi Slide (detik)",
      type: "number"
    },
    {
      name: "sort_order",
      label: "Urutan Slide",
      type: "number",
      required: true
    },
    {
      name: "is_visible",
      label: "Status Tampil",
      type: "status"
    }
  ],

  columns: [
    "id",
    "title",
    "carousel_interval",
    "sort_order",
    "is_visible"
  ]
};

export default function HomeManager() {
  return <ResourceManager config={config} />;
}
