import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import ThemeToggle from "./ThemeToggle.jsx";

const roleLinks = {
  customer: [
    { to: "/customer", label: "Catalog" },
    { to: "/customer/orders", label: "My Orders" },
    { to: "/customer/profile", label: "Profile" },
  ],
  supplier: [
    { to: "/supplier", label: "Products" },
    { to: "/supplier/depots", label: "Depots" },
    { to: "/supplier/orders", label: "Orders" },
  ],
  driver: [{ to: "/driver", label: "Deliveries" }],
  admin: [
    { to: "/admin", label: "Users" },
    { to: "/admin/orders", label: "Orders" },
    { to: "/admin/deliveries", label: "Deliveries" },
  ],
};

export default function Navbar() {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  if (!isAuthenticated) return null;

  const links = roleLinks[user?.role] || [];

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to={`/${user?.role}`} className="brand">
          Easy Fuel
        </Link>
        <nav className="nav-links">
          {links.map((l) => (
            <Link key={l.to} to={l.to}>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="nav-user">
          <ThemeToggle className="theme-toggle--nav" />
          <span>{user?.name}</span>
          <span className="role-badge">{user?.role}</span>
          <button type="button" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
    </header>
  );
}
