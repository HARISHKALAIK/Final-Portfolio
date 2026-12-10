import "./footer.css";
import logo from "../assets/logoo.png";
import { FaGithub, FaLinkedinIn, FaEnvelope, FaHeart } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import Reveal from "../components/Reveal";

/* id = section on the home page, path = standalone page */
const links = [
  { label: "Skills", id: "skills", path: "/Skills" },
  { label: "About", id: "about", path: "/about" },
  { label: "Projects", id: "projects", path: "/projects" },
  { label: "GitHub", id: null, path: "/github" },
  { label: "Contact", id: "contact", path: "/Contact" },
];

function Footer() {
  const navigate = useNavigate();

  // Scroll if the section is on this page, otherwise open its page
  const go = (e, link) => {
    e.preventDefault();
    const el = link.id && document.getElementById(link.id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    else navigate(link.path);
  };

  return (
    <footer className="footer">
      <div className="footer-glow-line" aria-hidden="true" />

      <Reveal className="footer-inner" variant="up">
        <div className="footer-left">
          <img src={logo} alt="Harish K logo" className="footer-logo" />
        </div>

        <nav className="footer-nav" aria-label="Footer">
          {links.map((l) => (
            <a key={l.label} href={l.path} onClick={(e) => go(e, l)}>
              {l.label}
            </a>
          ))}
        </nav>

        <div className="footer-right">
          <div className="footer-social">
            <a href="https://github.com/HARISHKALAIK" target="_blank" rel="noreferrer" aria-label="GitHub">
              <FaGithub />
            </a>
            <a href="https://www.linkedin.com/in/harish2002/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <FaLinkedinIn />
            </a>
            <a href="mailto:kharish23k@gmail.com" aria-label="Email">
              <FaEnvelope />
            </a>
          </div>
          <h3>© 2026 Harish K Portfolio</h3>
          <p>
            Made with <FaHeart className="heart" /> by Harish K
          </p>
        </div>
      </Reveal>
    </footer>
  );
}

export default Footer;
