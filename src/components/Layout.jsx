import { useEffect, useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { profile } from "../data";

const links = [
  ["/", "Beranda"],
  ["/projects", "Proyek"],
  ["/contact", "Kontak"],
];

export default function Layout() {
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "light");
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    window.scrollTo(0, 0);
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      setProgress((h.scrollTop / ((h.scrollHeight - h.clientHeight) || 1)) * 100);
    };
    const onMove = (e) => {
      const s = document.documentElement.style;
      s.setProperty("--mx", e.clientX + "px");
      s.setProperty("--my", e.clientY + "px");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onMove);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <>
      <div className="backdrop" aria-hidden="true" />
      <div className="progress" style={{ width: progress + "%" }} />
      <header className="nav">
        <div className="container nav-inner">
          <NavLink to="/" className="brand" aria-label="Beranda">
            <span className="mono">{profile.initials}</span>
            <span className="brand-name">Yesinka</span>
          </NavLink>
          <nav className={"nav-links" + (open ? " open" : "")}>
            {links.map(([to, label]) => (
              <NavLink key={to} to={to} end={to === "/"} className={({ isActive }) => (isActive ? "active" : "")}>
                {label}
              </NavLink>
            ))}
          </nav>
          <div className="nav-actions">
            <button
              className="icon-btn"
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}
              aria-label="Ganti tema"
              title="Ganti tema"
            >
              {theme === "light" ? "☾" : "☀"}
            </button>
            <button className="icon-btn menu-btn" onClick={() => setOpen(!open)} aria-label="Buka menu">
              {open ? "✕" : "☰"}
            </button>
          </div>
        </div>
      </header>

      <main key={pathname} className="page">
        <Outlet />
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span>© 2026 {profile.name}</span>
          <span className="footer-links">
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={"https://instagram.com/" + profile.instagram} target="_blank" rel="noreferrer">Instagram</a>
          </span>
        </div>
      </footer>
    </>
  );
}