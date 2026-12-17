
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LockKeyhole, ArrowRight } from "lucide-react";
import api from "../../services/api";

export default function AdminLogin() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await api.post("/auth/login", form);
      const result = response.data.data;

      if (!result?.token) {
        throw new Error("Token login tidak ditemukan.");
      }

      localStorage.setItem("mahesa_token", result.token);
      localStorage.setItem(
        "mahesa_user",
        JSON.stringify(result.user || {})
      );

      navigate("/admin", { replace: true });
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        "Login gagal. Periksa username dan password."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="admin-login-page">
      <div className="login-card">
        <div className="login-brand">
          <div className="login-logo">M</div>
          <span>MAHESA MULTICO</span>
          <small>ADMINISTRATION PORTAL</small>
        </div>

        <div className="login-heading">
          <span className="eyebrow">WELCOME BACK</span>
          <h1>Administrator<br />Sign In.</h1>
          <p>
            Masuk untuk mengelola konten dan informasi
            website Mahesa Multico.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <label>Username</label>
          <input
            type="text"
            placeholder="Masukkan username"
            autoComplete="username"
            value={form.username}
            onChange={(e) =>
              setForm({ ...form, username: e.target.value })
            }
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Masukkan password"
            autoComplete="current-password"
            value={form.password}
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
            required
          />

          {error && <div className="admin-error">{error}</div>}

          <button className="admin-primary-button" disabled={loading}>
            {loading ? "Memeriksa..." : "Sign In"}
            <ArrowRight size={17} />
          </button>
        </form>

        <div className="login-security">
          <LockKeyhole size={14} />
          Secure Administrator Access
        </div>
      </div>
    </main>
  );
}
