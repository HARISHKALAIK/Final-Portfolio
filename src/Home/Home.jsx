import React from "react";
import "./Home.css";
import heroImg from "../assets/hari.png";
import { FaLinkedin, FaGithub, FaArrowRight, FaJava, FaReact, FaNodeJs, FaLaptopCode } from "react-icons/fa";
import { SiSpringboot, SiMysql, SiAngular, SiMongodb } from "react-icons/si";
import allSkills from "../data/skills";
import Skills from "../Skills/Skills";
import Projects from "../Projects/Projects";
import Contact from "../Contact/Contact";
import About from "../About/about";
import Footer from "../Footer/footer";
import Counter from "../components/Counter";
import useTypewriter from "../hooks/useTypewriter";

const ROLES = [
  "Java Full Stack Developer",
  "React.js Developer",
  "Spring Boot Developer",
  "Problem Solver",
];

const NAME = "Harish K";

/* Icons orbiting the photo */
const ORBIT_OUTER = [
  { name: "React", Icon: FaReact, color: "#61dafb" },
  { name: "Java", Icon: FaJava, color: "#e76f00" },
  { name: "Spring Boot", Icon: SiSpringboot, color: "#6db33f" },
  { name: "Angular", Icon: SiAngular, color: "#dd0031" },
];

const ORBIT_INNER = [
  { name: "Node JS", Icon: FaNodeJs, color: "#539e43" },
  { name: "MySQL", Icon: SiMysql, color: "#00758f" },
  { name: "MongoDB", Icon: SiMongodb, color: "#47a248" },
];

function Orbit({ items, className, offset = 0 }) {
  return (
    <div className={`orbit ${className}`} aria-hidden="true">
      {items.map(({ name, Icon, color }, i) => (
        <span
          key={name}
          className="orbit-item"
          style={{ "--a": `${offset + (360 / items.length) * i}deg` }}
        >
          <span className="orbit-chip" title={name} style={{ color }}>
            <Icon />
          </span>
        </span>
      ))}
    </div>
  );
}

const projectsCount = 7;

const STATS = [
  { value: projectsCount, suffix: "+", label: "Projects Built" },
  { value: allSkills.length, suffix: "+", label: "Technologies" },
  { value: 2, suffix: "", label: "Companies" },
];

function Home() {
  const role = useTypewriter(ROLES, { startDelay: 1900 });

  return (
    <>
      <section className="hero" id="home">
        {/* Decorative floating shapes (transparent, background stays white) */}
        <div className="hero-shapes" aria-hidden="true">
          <span className="shape shape-circle" />
          <span className="shape shape-square" />
          <span className="shape shape-plus">+</span>
          <span className="shape shape-ring" />
        </div>

        <div className="hero-left">
          <span className="hero-badge intro" style={{ "--d": "0ms" }}>
            <span className="badge-dot" /> Available for opportunities
          </span>

          <p className="tag intro" style={{ "--d": "120ms" }}>
            Hi, I am
          </p>

          <h1 className="hero-name" aria-label={NAME}>
            {NAME.split("").map((ch, i) => (
              <span
                key={i}
                className="hero-name-char"
                style={{ "--d": `${250 + i * 55}ms` }}
                aria-hidden="true"
              >
                {ch === " " ? " " : ch}
              </span>
            ))}
          </h1>

          <h2 className="hero-role intro" style={{ "--d": "650ms" }}>
            <span className="hero-role-text">{role}</span>
            <span className="caret" aria-hidden="true" />
          </h2>

          <p className="desc intro" style={{ "--d": "800ms" }}>
            I love building clean and responsive modern web applications using React,
            Spring Boot, and MySQL.
          </p>

          <div className="hero-actions intro" style={{ "--d": "950ms" }}>
            <a href="#projects" className="btn btn-primary">
              View My Work
              <FaArrowRight className="btn-arrow" />
            </a>
            <a href="#contact" className="btn btn-outline">
              Let's Talk
            </a>
          </div>

          {/* Social Icons */}
          <div className="social-icons intro" style={{ "--d": "1100ms" }}>
            <a
              href="https://www.linkedin.com/in/harish2002"
              target="_blank"
              rel="noreferrer"
              data-name="LinkedIn"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://github.com/HARISHKALAIK"
              target="_blank"
              rel="noreferrer"
              data-name="GitHub"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>
          </div>

          <div className="hero-stats intro" style={{ "--d": "1250ms" }}>
            {STATS.map((s) => (
              <div className="stat" key={s.label}>
                <strong>
                  <Counter end={s.value} suffix={s.suffix} />
                </strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-right">
          <div className="hero-visual">
            <div className="hero-glow" aria-hidden="true" />
            <Orbit items={ORBIT_OUTER} className="orbit-outer" />
            <Orbit items={ORBIT_INNER} className="orbit-inner" offset={45} />

            <div className="hero-photo-bg" aria-hidden="true" />
            <div className="hero-photo">
              <img src={heroImg} alt="Harish K" />
            </div>

            <div className="hero-card card-top">
              <span className="hero-card-icon">
                <FaLaptopCode />
              </span>
              <div>
                <strong>Full Stack</strong>
                <small>Java · React · Spring Boot</small>
              </div>
            </div>

            <div className="hero-card card-bottom">
              <span className="badge-dot" />
              <div>
                <strong>{projectsCount}+ Projects</strong>
                <small>Web applications</small>
              </div>
            </div>
          </div>
        </div>

        <a href="#skills" className="scroll-indicator" aria-label="Scroll down">
          <span className="mouse">
            <span className="wheel" />
          </span>
          <span className="scroll-text">Scroll</span>
        </a>
      </section>

      <Skills />
      <About />
      <Projects />
      <Contact />
      <Footer />
    </>
  );
}

export default Home;
