
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Landing from "./Landing";
import ProtectedRoute from "./services/ProtectedRoute";
import AdminLayout from "./pages/admin/AdminLayout";
import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import ContentManager from "./pages/admin/ContentManager";
import AppearanceSettings from "./pages/admin/AppearanceSettings";

import "./assets/styles/admin.css";

function AdminPanel() {
  return (
    <ProtectedRoute>
      <AdminLayout />
    </ProtectedRoute>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />

        <Route path="/admin/login" element={<AdminLogin />} />

        <Route path="/admin" element={<AdminPanel />}>
          <Route index element={<AdminDashboard />} />
          <Route path="appearance" element={<AppearanceSettings />} />
          <Route path="home" element={<ContentManager resource="home" />} />
          <Route path="about" element={<ContentManager resource="about" />} />

          <Route
            path="products"
            element={<ContentManager resource="products" />}
          />

          <Route
            path="services"
            element={<ContentManager resource="services" />}
          />

          <Route path="process" element={<ContentManager resource="process" />} />

          <Route
            path="partnerships"
            element={<ContentManager resource="partnerships" />}
          />
        </Route>

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />
      </Routes>
    </BrowserRouter>
  );
}
