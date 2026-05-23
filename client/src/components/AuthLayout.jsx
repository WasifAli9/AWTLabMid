import { Link } from "react-router-dom";
import ThemeToggle from "./ThemeToggle.jsx";

const features = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
        <path d="M4 20h16M6 20V10l4-4h4l4 4v10M9 10V6h6v4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M10 14h4v6h-4z" />
      </svg>
    ),
    title: "Any Fuel Type",
    text: "Diesel, Petrol 95/93, Paraffin — all available on demand from verified suppliers.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
        <path d="M12 3l7 3v6c0 4.5-3.5 7.5-7 9-3.5-1.5-7-4.5-7-9V6l7-3z" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Vetted Drivers",
    text: "All drivers undergo comprehensive verification for your safety and peace of mind.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
        <path d="M12 21s6-5.2 6-10a6 6 0 10-12 0c0 4.8 6 10 6 10z" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="12" cy="11" r="2.5" />
      </svg>
    ),
    title: "Real-Time Tracking",
    text: "Track your fuel delivery in real-time from dispatch to your doorstep.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
        <circle cx="12" cy="12" r="9" />
        <path d="M8 12l3 3 5-6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Secure Payments",
    text: "Safe payment processing with instant order confirmations.",
  },
];

function FuelLogo({ variant = "dark" }) {
  return (
    <div className={`auth-logo auth-logo--${variant}`}>
      <span className="auth-logo-icon" aria-hidden>
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M6 20V9l3-3h6l3 3v11H6zm3-8h6v2H9v-2zm0 4h6v4H9v-4z" />
        </svg>
      </span>
      <span className="auth-logo-text">Easy Fuel</span>
    </div>
  );
}

export function AuthField({ label, labelExtra, children }) {
  return (
    <div className="auth-field">
      <div className="auth-field-head">
        <label>{label}</label>
        {labelExtra}
      </div>
      {children}
    </div>
  );
}

export default function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <div className="auth-split">
      <div className="auth-split-form">
        <ThemeToggle className="auth-theme-toggle" />
        <div className="auth-form-wrap">
          <FuelLogo variant="dark" />
          <h1 className="auth-title">{title}</h1>
          <p className="auth-subtitle">{subtitle}</p>
          {children}
          {footer}
        </div>
      </div>

      <aside className="auth-split-promo">
        <div className="auth-promo-inner">
          <FuelLogo variant="light" />
          <h2 className="auth-promo-title">Fuel Delivery Made Easy</h2>
          <p className="auth-promo-desc">
            Streamline your fuel delivery operations with real-time tracking, vetted drivers, and seamless
            order management. Get fuel delivered to your location on demand.
          </p>
          <ul className="auth-features">
            {features.map((f) => (
              <li key={f.title}>
                <span className="auth-feature-icon">{f.icon}</span>
                <div>
                  <strong>{f.title}</strong>
                  <p>{f.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </div>
  );
}

export { FuelLogo };

export function AuthFooterLink({ text, linkText, to }) {
  return (
    <p className="auth-footer">
      {text} <Link to={to}>{linkText}</Link>
    </p>
  );
}
