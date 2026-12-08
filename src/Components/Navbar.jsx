import { useState } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const links = [
  { to: "/", label: "Home" },
  { to: "/map", label: "Map" },
  { to: "/reports", label: "Reports" },
  { to: "/companies", label: "Companies" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const linkClass = ({ isActive }) =>
    isActive
      ? "nav-link fw-semibold text-decoration-none"
      : "nav-link text-secondary fw-semibold text-decoration-none";

  const activeStyle = { color: "#16a34a", borderBottom: "2px solid #16a34a" };

  async function onLogout() {
    await logout();
    setOpen(false);
    navigate("/");
  }

  return (
    <nav className="px-3 py-2 shadow" style={{ backgroundColor: "#ecfdf5", zIndex: 50 }}>
      <div className="container-xl">
        <div className="d-flex align-items-center justify-content-between" style={{ height: "64px" }}>

          <NavLink to="/" className="text-decoration-none d-flex align-items-center gap-2">
            <span className="fw-bolder mb-0" style={{ color: "#166534", fontSize: "1.3rem" }}>
              CleanCity
            </span>
            <span
              className="badge"
              title="Demo build - sample data, not a real city service."
              style={{
                backgroundColor: "#fef3c7",
                color: "#92400e",
                border: "1px solid #fcd34d",
                fontSize: "0.65rem",
                letterSpacing: "0.08em",
              }}
            >
              DEMO
            </span>
          </NavLink>

          <div className="d-none d-lg-flex gap-4 fs-6 fw-semibold">
            {links.map(({ to, label }) => (
              <NavLink key={to} to={to} end={to === "/"} className={linkClass}
                style={({ isActive }) => isActive ? activeStyle : {}}>
                {label}
              </NavLink>
            ))}
          </div>

          <div className="d-flex align-items-center gap-3">
            <i aria-hidden="true" className="fa-solid fa-globe fs-5 d-none d-lg-block" style={{ color: "#22c55e" }}></i>

            {isAuthenticated ? (
              <div className="d-none d-lg-flex align-items-center gap-2">
                <Link to="/reports/new" className="btn text-white px-3 py-2"
                  style={{ backgroundColor: "#16a34a", borderRadius: "0.5rem" }}>
                  Report waste
                </Link>
                <span className="text-secondary small d-none d-xl-inline">{user?.name}</span>
                <button className="btn btn-outline-success px-3 py-2" onClick={onLogout}>Logout</button>
              </div>
            ) : (
              <div className="d-none d-lg-flex gap-2">
                <Link to="/login" className="btn text-white px-4 py-2"
                  style={{ backgroundColor: "#22c55e", borderRadius: "0.5rem" }}>
                  Login
                </Link>
                <Link to="/register" className="btn text-white px-4 py-2"
                  style={{ backgroundColor: "#16a34a", borderRadius: "0.5rem" }}>
                  Register
                </Link>
              </div>
            )}

            <button
              className="btn text-white d-lg-none px-3 py-1 fs-5"
              style={{ backgroundColor: "#16a34a", borderRadius: "0.5rem" }}
              aria-label="Toggle menu"
              aria-expanded={open}
              onClick={() => setOpen(!open)}
            >
              {open ? "✕" : "☰"}
            </button>
          </div>
        </div>

        {open && (
          <div className="d-flex flex-column gap-3 pb-3 pt-2 border-top" style={{ borderColor: "#bbf7d0" }}>
            {links.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                onClick={() => setOpen(false)}
                className="text-decoration-none fw-semibold"
                style={({ isActive }) => ({
                  color: isActive ? "#16a34a" : "#374151",
                  fontWeight: isActive ? "bold" : "normal",
                })}
              >
                {label}
              </NavLink>
            ))}

            {isAuthenticated ? (
              <div className="d-flex flex-column gap-2 pt-2">
                <Link to="/reports/new" onClick={() => setOpen(false)} className="btn text-white py-2"
                  style={{ backgroundColor: "#16a34a", borderRadius: "0.5rem" }}>
                  Report waste
                </Link>
                <div className="d-flex align-items-center justify-content-between">
                  <span className="text-secondary small">{user?.name}</span>
                  <button className="btn btn-outline-success btn-sm" onClick={onLogout}>Logout</button>
                </div>
              </div>
            ) : (
              <div className="d-flex gap-3 pt-2">
                <Link to="/login" onClick={() => setOpen(false)} className="btn text-white flex-fill py-2"
                  style={{ backgroundColor: "#22c55e", borderRadius: "0.5rem" }}>
                  Login
                </Link>
                <Link to="/register" onClick={() => setOpen(false)} className="btn text-white flex-fill py-2"
                  style={{ backgroundColor: "#16a34a", borderRadius: "0.5rem" }}>
                  Register
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
