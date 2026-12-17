
import { useState } from "react";

import {
  LayoutDashboard,
  Home,
  Info,
  Package,
  BriefcaseBusiness,
  Workflow,
  Handshake,
  LogOut,
  Menu,
  X,
  ExternalLink,
  Palette,
} from "lucide-react";

import {
  NavLink,
  Outlet,
  useNavigate,
} from "react-router-dom";

// MENU NAVIGASI SUPERADMIN
const navigation = [
  { label: "Home", path: "/admin/home", icon: Home },
  { label: "About", path: "/admin/about", icon: Info },
  {
    label: "Overview",
    path: "/admin",
    icon: LayoutDashboard,
    end: true,
  },
  {
    label: "Products",
    path: "/admin/products",
    icon: Package,
  },
  {
    label: "Services",
    path: "/admin/services",
    icon: BriefcaseBusiness,
  },
  {
    label: "Process",
    path: "/admin/process",
    icon: Workflow,
  },
  {
    label: "Partnerships",
    path: "/admin/partnerships",
    icon: Handshake,
  },
  {
    label: "Website Appearance",
    path: "/admin/appearance",
    icon: Palette,
  },
];

export default function AdminLayout() {
  const navigate = useNavigate();

  const [mobileOpen, setMobileOpen] = useState(false);

  // DATA USER YANG LOGIN
  let user = {};

  try {
    user = JSON.parse(
      localStorage.getItem("mahesa_user") || "{}"
    );
  } catch {
    user = {};
  }

  // LOGOUT SUPERADMIN
  const logout = () => {
    const confirmed = window.confirm(
      "Apakah kamu yakin ingin keluar dari dashboard?"
    );

    if (!confirmed) return;

    localStorage.removeItem("mahesa_token");
    localStorage.removeItem("mahesa_user");

    navigate("/admin/login", {
      replace: true,
    });
  };

  return (
    <div className="admin-shell">

      {/* OVERLAY MOBILE */}
      {mobileOpen && (
        <button
          className="sidebar-overlay"
          aria-label="Tutup menu navigasi"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`admin-sidebar ${
          mobileOpen ? "open" : ""
        }`}
      >

        {/* BRAND */}
        <div className="sidebar-brand">

          <div className="sidebar-logo">
            M
          </div>

          <div>
            <strong>MAHESA MULTICO</strong>
            <small>ADMINISTRATION</small>
          </div>

          <button
            className="mobile-close"
            onClick={() => setMobileOpen(false)}
            aria-label="Tutup sidebar"
            type="button"
          >
            <X size={20} />
          </button>

        </div>

        {/* LABEL MENU */}
        <div className="sidebar-section-label">
          WORKSPACE
        </div>

        {/* NAVIGATION */}
        <nav className="admin-navigation">

          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end || false}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `admin-nav-link ${
                    isActive ? "active" : ""
                  }`
                }
              >
                <Icon
                  size={18}
                  strokeWidth={1.7}
                />

                <span>{item.label}</span>
              </NavLink>
            );
          })}

        </nav>

        {/* SIDEBAR BOTTOM */}
        <div className="sidebar-bottom">

          <a
            href="/"
            target="_blank"
            rel="noreferrer"
          >
            <ExternalLink size={16} />
            View Website
          </a>

          <button
            onClick={logout}
            type="button"
          >
            <LogOut size={17} />
            Sign Out
          </button>

        </div>

      </aside>

      {/* MAIN CONTENT */}
      <div className="admin-main">

        {/* TOPBAR */}
        <header className="admin-topbar">

          <button
            className="mobile-menu-button"
            onClick={() => setMobileOpen(true)}
            aria-label="Buka menu navigasi"
            type="button"
          >
            <Menu size={21} />
          </button>

          <div className="topbar-title">
            <span>MAHESA MULTICO</span>
            <small>
              CONTENT MANAGEMENT SYSTEM
            </small>
          </div>

          {/* PROFILE */}
          <div className="admin-profile">

            <div className="profile-avatar">
              {(user.name || "S")
                .charAt(0)
                .toUpperCase()}
            </div>

            <div>
              <strong>
                {user.name || "Superadmin"}
              </strong>

              <small>
                {user.role || "Administrator"}
              </small>
            </div>

          </div>

        </header>

        {/* HALAMAN DINAMIS */}
        <main className="admin-content">
          <Outlet />
        </main>

        {/* FOOTER */}
        <footer className="admin-footer">
          MAHESA MULTICO · CONTENT MANAGEMENT SYSTEM
        </footer>

      </div>

    </div>
  );
}
