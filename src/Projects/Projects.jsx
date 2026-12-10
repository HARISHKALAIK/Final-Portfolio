import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Projects.css";
import { FaGithub, FaExternalLinkAlt, FaExpandAlt, FaArrowRight } from "react-icons/fa";
import Reveal from "../components/Reveal";
import TiltCard from "../components/TiltCard";
import SectionHeading from "../components/SectionHeading";
import projectsData, { isRealLink } from "../data/projects";

const PREVIEW_LENGTH = 160;

/* Prevent link/button clicks inside a card from also opening the project page */
const stop = (e) => e.stopPropagation();

export function ProjectLinks({ project }) {
  const hasGithub = isRealLink(project.github);
  const hasVisit = isRealLink(project.visit);
  if (!hasGithub && !hasVisit) return null;

  return (
    <div className="project-links">
      {hasGithub && (
        <a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          className="link-btn github-btn"
          onClick={stop}
        >
          <FaGithub /> GitHub
        </a>
      )}
      {hasVisit && (
        <a
          href={project.visit}
          target="_blank"
          rel="noreferrer"
          className="link-btn visit-btn"
          onClick={stop}
        >
          <FaExternalLinkAlt /> Visit Site
        </a>
      )}
    </div>
  );
}

function ProjectCard({ project, index }) {
  const navigate = useNavigate();
  const url = `/projects/${project.slug}`;
  const open = () => navigate(url);

  const shortText =
    project.desc.length > PREVIEW_LENGTH
      ? project.desc.slice(0, PREVIEW_LENGTH).trimEnd() + "…"
      : project.desc;

  return (
    <TiltCard
      className="projects-content"
      max={5}
      onClick={open}
      role="link"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.target !== e.currentTarget) return; // ignore keys on inner links
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      }}
      aria-label={`Open case study: ${project.title}`}
    >
      <div className="projects-left">
        <img src={project.image} alt={project.title} loading="lazy" />
        <div className="projects-overlay">
          <span className="overlay-btn">
            <FaExpandAlt /> View Case Study
          </span>
        </div>
        <span className="project-number">{String(index + 1).padStart(2, "0")}</span>
        <span className="project-category">{project.category}</span>
      </div>

      <div className="projects-right">
        <h3 className="projects-subtitle">{project.title}</h3>

        <div className="project-details">
          <p>{shortText}</p>
          <Link to={url} className="view-more-btn" onClick={stop}>
            View Details
          </Link>
        </div>

        <ProjectLinks project={project} />
      </div>
    </TiltCard>
  );
}

function Projects() {
  return (
    <section className="projects" id="projects">
      <SectionHeading
        eyebrow="Portfolio"
        title="My Projects"
        subtitle="Here are some of the projects I have developed using React, Spring Boot, and MySQL with modern responsive designs."
      />

      <div className="projects-grid">
        {projectsData.map((project, index) => (
          <Reveal key={project.slug} variant="up" delay={(index % 2) * 150}>
            <ProjectCard project={project} index={index} />
          </Reveal>
        ))}
      </div>

      <Reveal className="projects-cta" variant="up">
        <p>Want to see the code behind these projects?</p>
        <Link to="/github" className="btn btn-primary">
          <FaGithub /> Explore my GitHub activity
          <FaArrowRight className="btn-arrow" />
        </Link>
      </Reveal>
    </section>
  );
}

export default Projects;
