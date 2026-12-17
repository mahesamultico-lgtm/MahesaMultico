
import { useCallback, useEffect, useState } from "react";
import {
  Package,
  BriefcaseBusiness,
  Mail,
  Handshake,
  RefreshCw,
  ArrowUpRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import api from "../../services/api";

const cards = [
  {
    key: "products",
    label: "Total Products",
    icon: Package,
    path: "/admin/products",
  },
  {
    key: "services",
    label: "Total Services",
    icon: BriefcaseBusiness,
    path: "/admin/services",
  },
  {
    key: "inquiries",
    label: "Total Inquiries",
    icon: Mail,
    path: "/admin/inquiries",
  },
  {
    key: "partnerships",
    label: "Partnerships",
    icon: Handshake,
    path: "/admin/partnerships",
  },
];

const formatNumber = (value) => {
  const number = Number(value);

  if (!Number.isFinite(number)) {
    return "0";
  }

  return new Intl.NumberFormat("id-ID").format(number);
};

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    products: 0,
    services: 0,
    inquiries: 0,
    partnerships: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Mengambil statistik dashboard dari backend
  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await api.get("/admin/dashboard");

      const totals = response.data?.data?.totals || {};

      setStats({
        products: Number(totals.products) || 0,
        services: Number(totals.services) || 0,
        inquiries: Number(totals.inquiries) || 0,
        partnerships: Number(totals.partnerships) || 0,
      });
    } catch (err) {
      console.error("Dashboard Error:", err);

      setError(
        err.response?.data?.message ||
        "Gagal mengambil statistik dashboard. Silakan coba kembali."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  return (
    <div className="admin-page">

      {/* PAGE HEADER */}
      <div className="page-heading-row">
        <div>
          <span className="eyebrow">OVERVIEW</span>
          <h1>Dashboard.</h1>
          <p>
            Ringkasan aktivitas dan konten Mahesa Multico.
          </p>
        </div>

        <button
          type="button"
          className="admin-outline-button"
          onClick={loadDashboard}
          disabled={loading}
        >
          <RefreshCw
            size={15}
            className={loading ? "refresh-spinning" : ""}
          />
          {loading ? "Loading..." : "Refresh"}
        </button>
      </div>

      {/* ERROR MESSAGE */}
      {error && (
        <div className="admin-error" role="alert">
          {error}
        </div>
      )}

      {/* STATISTICS */}
      <div className="stats-grid">
        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <Link
              to={card.path}
              className="stat-card"
              key={card.key}
            >
              <div className="stat-card-top">
                <div className="stat-icon">
                  <Icon size={20} />
                </div>

                <ArrowUpRight size={17} />
              </div>

              <div className="stat-number">
                {loading
                  ? "—"
                  : formatNumber(stats[card.key])}
              </div>

              <div className="stat-label">
                {card.label}
              </div>
            </Link>
          );
        })}
      </div>

      {/* WELCOME SECTION */}
      <section className="dashboard-welcome">
        <span className="eyebrow">
          CONTENT MANAGEMENT
        </span>

        <h2>Manage your digital presence.</h2>

        <p>
          Kelola produk, layanan, dan partnership melalui
          satu pusat pengelolaan konten.
        </p>

        <Link
          to="/admin/products"
          className="admin-primary-link"
        >
          Manage Content
          <ArrowUpRight size={16} />
        </Link>
      </section>

      {/* DASHBOARD INFORMATION */}
      <div className="dashboard-info-grid">

        {/* SYSTEM STATUS */}
        <section className="dashboard-info-card">
          <span className="eyebrow">
            SYSTEM
          </span>

          <h3>Content Management System</h3>

          <p>
            Panel administrasi Mahesa Multico.
          </p>

          <span className="system-status">
            <i />
            {error ? "Connection Error" : loading ? "Checking API..." : "API Connected"}
          </span>
        </section>

        {/* QUICK ACCESS */}
        <section className="dashboard-info-card">
          <span className="eyebrow">
            QUICK ACCESS
          </span>

          <h3>Content Management</h3>

          <div className="quick-links">
            <Link to="/admin/products">
              Products
              <ArrowUpRight size={14} />
            </Link>

            <Link to="/admin/services">
              Services
              <ArrowUpRight size={14} />
            </Link>

            <Link to="/admin/partnerships">
              Partnerships
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </section>

      </div>
    </div>
  );
}
