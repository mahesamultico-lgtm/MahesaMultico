
import { useEffect, useState } from "react";
import { Check, Eye, RefreshCw, Save, Type } from "lucide-react";
import Swal from "sweetalert2";
import api from "../../services/api";

const FONT_OPTIONS = [
  // SANS SERIF
  { value: "DM Sans", label: "DM Sans", category: "Sans Serif" },
  { value: "Inter", label: "Inter", category: "Sans Serif" },
  { value: "Poppins", label: "Poppins", category: "Sans Serif" },
  { value: "Roboto", label: "Roboto", category: "Sans Serif" },
  { value: "Montserrat", label: "Montserrat", category: "Sans Serif" },
  { value: "Plus Jakarta Sans", label: "Plus Jakarta Sans", category: "Sans Serif" },
  { value: "Lato", label: "Lato", category: "Sans Serif" },
  { value: "Open Sans", label: "Open Sans", category: "Sans Serif" },
  { value: "Nunito", label: "Nunito", category: "Sans Serif" },
  { value: "Nunito Sans", label: "Nunito Sans", category: "Sans Serif" },
  { value: "Raleway", label: "Raleway", category: "Sans Serif" },
  { value: "Work Sans", label: "Work Sans", category: "Sans Serif" },
  { value: "Manrope", label: "Manrope", category: "Sans Serif" },
  { value: "Outfit", label: "Outfit", category: "Sans Serif" },
  { value: "Rubik", label: "Rubik", category: "Sans Serif" },
  { value: "Ubuntu", label: "Ubuntu", category: "Sans Serif" },
  { value: "Barlow", label: "Barlow", category: "Sans Serif" },
  { value: "Figtree", label: "Figtree", category: "Sans Serif" },
  { value: "Urbanist", label: "Urbanist", category: "Sans Serif" },
  { value: "Lexend", label: "Lexend", category: "Sans Serif" },
  { value: "Space Grotesk", label: "Space Grotesk", category: "Sans Serif" },
  { value: "Syne", label: "Syne", category: "Sans Serif" },
  { value: "Sora", label: "Sora", category: "Sans Serif" },
  { value: "Albert Sans", label: "Albert Sans", category: "Sans Serif" },
  { value: "Archivo", label: "Archivo", category: "Sans Serif" },

  // ELEGANT SERIF
  { value: "Bodoni Moda", label: "Bodoni Moda", category: "Elegant Serif" },
  { value: "Playfair Display", label: "Playfair Display", category: "Elegant Serif" },
  { value: "Cormorant Garamond", label: "Cormorant Garamond", category: "Elegant Serif" },
  { value: "Instrument Serif", label: "Instrument Serif", category: "Elegant Serif" },
  { value: "DM Serif Display", label: "DM Serif Display", category: "Elegant Serif" },
  { value: "Libre Baskerville", label: "Libre Baskerville", category: "Elegant Serif" },
  { value: "Prata", label: "Prata", category: "Elegant Serif" },
  { value: "Merriweather", label: "Merriweather", category: "Elegant Serif" },
  { value: "Lora", label: "Lora", category: "Elegant Serif" },
  { value: "PT Serif", label: "PT Serif", category: "Elegant Serif" },
  { value: "Bodoni Moda SC", label: "Bodoni Moda SC", category: "Elegant Serif" },
  { value: "GFS Didot", label: "GFS Didot", category: "Elegant Serif" },
  { value: "Newsreader", label: "Newsreader", category: "Elegant Serif" },
  { value: "Fraunces", label: "Fraunces", category: "Elegant Serif" },
  { value: "Cormorant", label: "Cormorant", category: "Elegant Serif" },

  // DISPLAY
  { value: "Oswald", label: "Oswald", category: "Display" },
  { value: "Bebas Neue", label: "Bebas Neue", category: "Display" },
  { value: "Anton", label: "Anton", category: "Display" },
  { value: "Archivo Black", label: "Archivo Black", category: "Display" },
  { value: "Abril Fatface", label: "Abril Fatface", category: "Display" },
  { value: "Bodoni Moda", label: "Bodoni Moda", category: "Display" },

  // MONOSPACE
  { value: "Roboto Mono", label: "Roboto Mono", category: "Monospace" },
  { value: "Space Mono", label: "Space Mono", category: "Monospace" },
  { value: "IBM Plex Mono", label: "IBM Plex Mono", category: "Monospace" },
];

const getFontStack = (font) => {
  const selected = FONT_OPTIONS.find((item) => item.value === font);

  const category = selected?.category;

  if (category === "Elegant Serif") {
    return `"${font}", Georgia, serif`;
  }

  if (category === "Display") {
    return `"${font}", Impact, sans-serif`;
  }

  if (category === "Monospace") {
    return `"${font}", monospace`;
  }

  return `"${font}", Arial, sans-serif`;
};

export default function AppearanceSettings() {
  const [font, setFont] = useState("DM Sans");
  const [savedFont, setSavedFont] = useState("DM Sans");
  const [settingId, setSettingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadSettings() {
      setLoading(true);
      setError("");

      try {
        const response = await api.get(
          "/admin/cms/site_settings"
        );

        const rows = response.data?.data || [];

        const setting = rows.find(
          (item) => item.setting_key === "font_family"
        );

        if (!active) return;

        if (setting) {
          const allowed = FONT_OPTIONS.some(
            (item) => item.value === setting.setting_value
          );

          const current = allowed
            ? setting.setting_value
            : "DM Sans";

          setFont(current);
          setSavedFont(current);
          setSettingId(setting.id);
        }
      } catch (err) {
        if (active) {
          setError(
            err.response?.data?.message ||
            "Gagal mengambil pengaturan tampilan."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadSettings();

    return () => {
      active = false;
    };
  }, []);

  const saveSettings = async () => {
    setSaving(true);
    setError("");

    try {
      const payload = {
        setting_key: "font_family",
        setting_value: font,
      };

      if (settingId) {
        await api.put(
          `/admin/cms/site_settings/${settingId}`,
          payload
        );
      } else {
        const response = await api.post(
          "/admin/cms/site_settings",
          payload
        );

        setSettingId(
          response.data?.data?.id || null
        );
      }

      setSavedFont(font);

      await Swal.fire({
        icon: "success",
        title: "Pengaturan disimpan",
        text: `Font website publik sekarang menggunakan ${font}.`,
        confirmButtonColor: "#a65f43",
      });
    } catch (err) {
      const message =
        err.response?.data?.message ||
        "Gagal menyimpan pengaturan font.";

      setError(message);

      await Swal.fire({
        icon: "error",
        title: "Gagal menyimpan",
        text: message,
        confirmButtonColor: "#a65f43",
      });
    } finally {
      setSaving(false);
    }
  };

  const resetPreview = () => {
    setFont(savedFont);
  };

  return (
    <div className="admin-page">

      {/* PAGE HEADING */}
      <div className="page-heading-row">
        <div>
          <span className="eyebrow">
            WEBSITE CUSTOMIZATION
          </span>

          <h1>Website Appearance.</h1>

          <p>
            Atur jenis huruf yang digunakan pada
            seluruh website publik MAHESA MULTICO.
          </p>
        </div>

        <button
          className="admin-outline-button"
          type="button"
          onClick={resetPreview}
          disabled={loading || saving}
        >
          <RefreshCw size={15} />
          Reset Preview
        </button>
      </div>

      {/* ERROR MESSAGE */}
      {error && (
        <div className="admin-error" role="alert">
          {error}
        </div>
      )}

      {/* APPEARANCE PANEL */}
      <section className="appearance-panel">

        <div className="appearance-panel-heading">
          <div className="appearance-icon">
            <Type size={20} />
          </div>

          <div>
            <h2>Typography</h2>
            <p>
              Pilih font untuk tampilan frontend.
              Dashboard admin tidak akan ikut berubah.
            </p>
          </div>
        </div>

        {/* FONT SELECT */}
        <div className="appearance-field">
          <label htmlFor="site-font-select">
            Website Font
          </label>

          <select
            id="site-font-select"
            value={font}
            onChange={(event) =>
              setFont(event.target.value)
            }
            disabled={loading || saving}
          >
            {["Sans Serif", "Elegant Serif", "Display", "Monospace"].map(
              (category) => (
                <optgroup
                  key={category}
                  label={category}
                >
                  {FONT_OPTIONS.filter(
                    (item) => item.category === category
                  ).map((item) => (
                    <option
                      key={`${category}-${item.value}`}
                      value={item.value}
                    >
                      {item.label}
                    </option>
                  ))}
                </optgroup>
              )
            )}
          </select>
        </div>

        {/* LIVE PREVIEW */}
        <div
          className="appearance-preview"
          style={{
            fontFamily: getFontStack(font),
          }}
        >
          <span className="appearance-preview-label">
            <Eye size={14} />
            LIVE PREVIEW
          </span>

          <h2>
            Connecting Indonesian
            <br />
            <em>Craftsmanship</em> to
            <br />
            Global Markets.
          </h2>

          <p>
            We connect international buyers with
            Indonesian manufacturers through
            integrated sourcing and trade management.
          </p>

          <div className="appearance-preview-meta">
            MAHESA MULTICO · INDONESIA
          </div>
        </div>

        {/* SAVE ACTIONS */}
        <div className="appearance-actions">
          <span className="appearance-saved">
            <Check size={15} />
            Font tersimpan: {savedFont}
          </span>

          <button
            className="admin-primary-button"
            type="button"
            onClick={saveSettings}
            disabled={
              loading ||
              saving ||
              font === savedFont
            }
          >
            <Save size={15} />
            {saving
              ? "Menyimpan..."
              : "Simpan Pengaturan"}
          </button>
        </div>

        {loading && (
          <p className="appearance-help">
            Memuat pengaturan...
          </p>
        )}

        <p className="appearance-help">
          Perubahan diterapkan pada website publik
          setelah pengunjung memuat ulang halaman.
          Pastikan koneksi internet tersedia untuk
          memuat Google Fonts.
        </p>

      </section>
    </div>
  );
}
