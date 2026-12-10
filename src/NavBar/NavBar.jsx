import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FaDownload } from "react-icons/fa";
import "./NavBar.css";
import logo from "../assets/logo.png";
import ThemeToggle from "../components/ThemeToggle";

const navItems = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Projects", path: "/projects" },
  { name: "Skills", path: "/Skills" },
  { name: "GitHub", path: "/github" },
  { name: "Contact", path: "/Contact" },
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Navbar style on scroll
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu with Escape
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""} ${menuOpen ? "menu-open" : ""}`}>
      <div className="nav-content">
        {/* LOGO */}
        <Link to="/" className="logo-link" onClick={closeMenu}>
          <img src={logo} alt="Harish K logo" className="logo invert-dark" />
        </Link>

        {/* NAV LINKS */}
        <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
          {navItems.map((item, i) => (
            <li key={item.name} style={{ "--i": i }}>
              <NavLink
                to={item.path}
                end={item.path === "/"}
                onClick={closeMenu}
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                {item.name}
              </NavLink>
            </li>
          ))}

          {/* MOBILE RESUME BUTTON */}
          <li className="mobile-resume" style={{ "--i": navItems.length }}>
            <a href="/resume.pdf" className="resume-btn" download>
              <FaDownload /> Download Resume
            </a>
          </li>
        </ul>

        <div className="nav-actions">
          <ThemeToggle />

          {/* DESKTOP RESUME BUTTON */}
          <a href="/resume.pdf" className="resume-btn desktop-resume" download>
            <span className="resume-btn-icon">
              <FaDownload />
            </span>
            Download Resume
          </a>

          {/* MOBILE MENU TOGGLE */}
        <button
          className={`menu-toggle ${menuOpen ? "is-open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          <span />
          <span />
          <span />
        </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
