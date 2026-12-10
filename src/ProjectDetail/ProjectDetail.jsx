import { useEffect, useRef } from "react";
import { Link, useParams } from "react-router-dom";
import {
  FaArrowLeft,
  FaArrowRight,
  FaGithub,
  FaExternalLinkAlt,
  FaCheckCircle,
  FaLayerGroup,
  FaGlobe,
  FaCode,
  FaChevronRight,
  FaLock,
} from "react-icons/fa";
import "./ProjectDetail.css";
import projects, { isRealLink, getDomain } from "../data/projects";
import Reveal from "../components/Reveal";
import NotFound from "../NotFound/NotFound";
import Footer from "../Footer/footer";

/** Image drifts slightly slower than the page for a parallax feel. */
function useParallax(strength = 0.12) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      const rect = el.parentElement.getBoundingClientRect();
      const offset = (rect.top + rect.height / 2 - window.innerHeight / 2) * strength;
      el.style.transform = `translateY(${offset}px) scale(1.12)`;
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, [strength]);
  return ref;
}

function ProjectDetail() {
  const { slug } = useParams();
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];
  const imgRef = useParallax();

  useEffect(() => {
    if (project) document.title = `${project.title} | Harish Portfolio`;
    return () => {
      document.title = "Harish Portfolio";
    };
  }, [project]);

  if (!project) return <NotFound />;

  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const hasGithub = isRealLink(project.github);
  const hasVisit = isRealLink(project.visit);
  const summary = project.desc.split(". ")[0].replace(/\.?$/, ".");

  return (
    <>
      <article className="pd" key={project.slug}>
        {/* ============ HEADER ============ */}
        <header className="pd-header">
          <nav className="pd-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <FaChevronRight />
            <Link to="/projects">Projects</Link>
            <FaChevronRight />
            <span>{project.title}</span>
          </nav>

          <div className="pd-meta pd-in" style={{ "--d": "0ms" }}>
            <span className="pd-chip">{project.category}</span>
            <span className="pd-count">
              {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
            </span>
          </div>

          <h1 className="pd-title">
            {project.title.split(" ").map((word, i) => (
              <span className="pd-word" key={i}>
                <span style={{ "--d": `${120 + i * 90}ms` }}>{word}</span>
              </span>
            ))}
          </h1>

          <p className="pd-summary pd-in" style={{ "--d": "350ms" }}>
            {summary}
          </p>

          {(hasGithub || hasVisit) && (
            <div className="pd-actions pd-in" style={{ "--d": "480ms" }}>
              {hasVisit && (
                <a href={project.visit} target="_blank" rel="noreferrer" className="btn btn-primary">
                  <FaExternalLinkAlt /> Live Demo
                </a>
              )}
              {hasGithub && (
                <a href={project.github} target="_blank" rel="noreferrer" className="btn btn-outline">
                  <FaGithub /> Source Code
                </a>
              )}
            </div>
          )}
        </header>

        {/* ============ BROWSER MOCKUP ============ */}
        <div className="pd-browser pd-in" style={{ "--d": "600ms" }}>
          <div className="pd-browser-bar">
            <span className="dot red" />
            <span className="dot yellow" />
            <span className="dot green" />
            <div className="pd-url">
              <FaLock /> {hasVisit ? getDomain(project.visit) : project.slug}
            </div>
          </div>
          <div className="pd-browser-view">
            <img ref={imgRef} src={project.image} alt={`${project.title} screenshot`} />
          </div>
        </div>

        {/* ============ OVERVIEW + INFO ============ */}
        <div className="pd-body">
          <Reveal className="pd-overview" variant="up">
            <span className="pd-kicker">Overview</span>
            <h2>About the project</h2>
            <p>{project.desc}</p>
          </Reveal>

          <Reveal as="aside" className="pd-info" variant="right" delay={120}>
            <h3>Project Info</h3>
            <dl>
              <div>
                <dt>
                  <FaLayerGroup /> Category
                </dt>
                <dd>{project.category}</dd>
              </div>
              {hasVisit && (
                <div>
                  <dt>
                    <FaGlobe /> Website
                  </dt>
                  <dd>
                    <a href={project.visit} target="_blank" rel="noreferrer">
                      {getDomain(project.visit)}
                    </a>
                  </dd>
                </div>
              )}
              {hasGithub && (
                <div>
                  <dt>
                    <FaGithub /> Repository
                  </dt>
                  <dd>
                    <a href={project.github} target="_blank" rel="noreferrer">
                      View on GitHub
                    </a>
                  </dd>
                </div>
              )}
              {project.tech && (
                <div>
                  <dt>
                    <FaCode /> Tech Stack
                  </dt>
                  <dd className="pd-tech">
                    {project.tech.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </dd>
                </div>
              )}
            </dl>
            {hasVisit && (
              <span className="pd-live">
                <span className="badge-dot" /> Live &amp; deployed
              </span>
            )}
          </Reveal>
        </div>

        {/* ============ FEATURES ============ */}
        <section className="pd-features">
          <Reveal variant="up">
            <span className="pd-kicker">Highlights</span>
            <h2>Key Features</h2>
          </Reveal>
          <div className="pd-feature-grid">
            {project.features.map((f, i) => (
              <Reveal key={f} variant="up" delay={(i % 3) * 100}>
                <div className="pd-feature">
                  <span className="pd-feature-num">{String(i + 1).padStart(2, "0")}</span>
                  <FaCheckCircle className="pd-feature-icon" />
                  <p>{f}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ============ PREV / NEXT ============ */}
        <nav className="pd-pager" aria-label="More projects">
          <Link to={`/projects/${prev.slug}`} className="pd-pager-card prev">
            <img src={prev.image} alt="" />
            <div>
              <small>
                <FaArrowLeft /> Previous project
              </small>
              <strong>{prev.title}</strong>
            </div>
          </Link>
          <Link to={`/projects/${next.slug}`} className="pd-pager-card next">
            <img src={next.image} alt="" />
            <div>
              <small>
                Next project <FaArrowRight />
              </small>
              <strong>{next.title}</strong>
            </div>
          </Link>
        </nav>

        <div className="pd-back">
          <Link to="/projects" className="btn btn-outline">
            <FaArrowLeft /> All Projects
          </Link>
        </div>
      </article>
      <Footer />
    </>
  );
}

export default ProjectDetail;
