import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthLayout, { AuthField, AuthFooterLink } from "../components/AuthLayout.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import "../auth.css";

function EyeIcon({ open }) {
  if (open) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-10-8-10-8a18.45 18.45 0 015.06-6.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 10 8 10 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24" />
      <path d="M1 1l22 22" />
    </svg>
  );
}

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    role: "customer",
  });
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const user = await register(form);
      navigate(`/${user.role}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Sign up to start using Easy Fuel"
      footer={<AuthFooterLink text="Already have an account?" linkText="Sign In" to="/login" />}
    >
      {error && <div className="auth-alert">{error}</div>}

      <form onSubmit={handleSubmit}>
        <AuthField label="Full Name">
          <input
            className="auth-input"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Your name"
            required
          />
        </AuthField>

        <AuthField label="Email">
          <input
            className="auth-input"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
            required
          />
        </AuthField>

        <AuthField label="Phone">
          <input
            className="auth-input"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="03XX XXXXXXX"
            required
          />
        </AuthField>

        <AuthField label="Password">
          <div className="auth-input-wrap">
            <input
              className="auth-input"
              name="password"
              type={showPw ? "text" : "password"}
              value={form.password}
              onChange={handleChange}
              placeholder="••••••••"
              required
            />
            <button
              type="button"
              className="auth-toggle-pw"
              onClick={() => setShowPw((v) => !v)}
              aria-label={showPw ? "Hide password" : "Show password"}
            >
              <EyeIcon open={showPw} />
            </button>
          </div>
        </AuthField>

        <AuthField label="Account Type">
          <select className="auth-select" name="role" value={form.role} onChange={handleChange}>
            <option value="customer">Customer</option>
            <option value="supplier">Supplier</option>
            <option value="driver">Driver</option>
          </select>
        </AuthField>

        <button type="submit" className="auth-submit" disabled={loading}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM20 8v6M23 11h-6" strokeLinecap="round" />
          </svg>
          {loading ? "Creating account..." : "Sign Up"}
        </button>
      </form>
    </AuthLayout>
  );
}
