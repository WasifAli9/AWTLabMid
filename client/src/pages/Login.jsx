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

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("customer@easyfuel.test");
  const [password, setPassword] = useState("customer123");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const user = await login(email, password);
      navigate(`/${user.role}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Welcome to Easy Fuel"
      subtitle="Sign in to access your account"
      footer={<AuthFooterLink text="Don't have an account?" linkText="Sign up" to="/register" />}
    >
      {error && <div className="auth-alert">{error}</div>}

      <form onSubmit={handleSubmit}>
        <AuthField label="Email">
          <input
            className="auth-input"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            required
          />
        </AuthField>

        <AuthField
          label="Password"
          labelExtra={
            <a href="#forgot" onClick={(e) => e.preventDefault()}>
              Forgot password?
            </a>
          }
        >
          <div className="auth-input-wrap">
            <input
              className="auth-input"
              type={showPw ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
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

        <button type="submit" className="auth-submit" disabled={loading}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <path d="M15 7h2a4 4 0 010 8h-2M9 17H7a4 4 0 010-8h2M9 11h6" strokeLinecap="round" />
          </svg>
          {loading ? "Signing in..." : "Sign In"}
        </button>
      </form>
    </AuthLayout>
  );
}
