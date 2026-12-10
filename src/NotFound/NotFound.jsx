import { useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaHome, FaArrowLeft, FaFolderOpen, FaUser, FaEnvelope, FaGithub } from "react-icons/fa";
import "./NotFound.css";

const QUICK_LINKS = [
  { to: "/projects", label: "Projects", icon: FaFolderOpen },
  { to: "/about", label: "About", icon: FaUser },
  { to: "/github", label: "GitHub", icon: FaGithub },
  { to: "/Contact", label: "Contact", icon: FaEnvelope },
];

function NotFound() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "Page not found | Harish Portfolio";
    return () => {
      document.title = "Harish Portfolio";
    };
  }, []);

  return (
    <section className="nf">
      <div className="nf-stars" aria-hidden="true">
        {Array.from({ length: 24 }).map((_, i) => (
          <span
            key={i}
            style={{
              left: `${(i * 37) % 100}%`,
              top: `${(i * 53) % 100}%`,
              animationDelay: `${(i % 6) * 0.5}s`,
            }}
          />
        ))}
      </div>

      <div className="nf-code" aria-hidden="true">
        <span className="nf-digit">4</span>
        <span className="nf-zero">
          <span className="nf-orbit">
            <span className="nf-planet" />
          </span>
          <span className="nf-core" />
        </span>
        <span className="nf-digit d2">4</span>
      </div>

      <h1 className="nf-title">Lost in space?</h1>
      <p className="nf-text">
        The page <code>{pathname}</code> doesn't exist or has been moved. Let's get you back on
        track.
      </p>

      <div className="nf-actions">
        <Link to="/" className="btn btn-primary">
          <FaHome /> Back to Home
        </Link>
        <button type="button" className="btn btn-outline" onClick={() => navigate(-1)}>
          <FaArrowLeft /> Go Back
        </button>
      </div>

      <div className="nf-links">
        <span>Or try one of these:</span>
        <div>
          {QUICK_LINKS.map(({ to, label, icon: Icon }) => (
            <Link key={to} to={to}>
              <Icon /> {label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default NotFound;
