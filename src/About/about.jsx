import "./about.css";
import profile from "../assets/harish.jpeg";
import { FaBriefcase, FaGraduationCap, FaDownload, FaMapMarkerAlt } from "react-icons/fa";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";

const EXPERIENCE = [
  {
    title: "Junior Software Developer",
    place: "Talent Turbo",
    detail: "Nagercoil, Tamil Nadu",
    period: "Present",
    current: true,
  },
  {
    title: "Software Developer (Promoted from Intern)",
    place: "MaDuSOFT Solutions",
    detail: "Coimbatore",
    period: "Dec 2024 – June 2025",
  },
];

const EDUCATION = [
  {
    title: "Master of Computer Applications (MCA)",
    place: "Mepco Schlenk Engineering College, Sivakasi",
    detail: "Anna University",
  },
  {
    title: "B.Sc Computer Science",
    place: "S.T. Hindu College, Nagercoil",
    detail: "Manonmaniam Sundaranar University",
  },
];

function Timeline({ icon: Icon, heading, items }) {
  return (
    <Reveal className="ab-col" variant="up">
      <h3 className="ab-col-title">
        <span>
          <Icon />
        </span>
        {heading}
      </h3>
      <ul className="ab-list">
        {items.map((it) => (
          <li key={it.title + it.place} className="ab-item">
            <div className="ab-item-top">
              <h4>{it.title}</h4>
              {it.period && (
                <span className={`ab-period ${it.current ? "is-current" : ""}`}>{it.period}</span>
              )}
            </div>
            <p className="ab-place">{it.place}</p>
            <p className="ab-detail">
              {it.period ? <FaMapMarkerAlt /> : null}
              {it.detail}
            </p>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}

function About() {
  return (
    <section className="about" id="about">
      <SectionHeading eyebrow="Get to know me" title="About Me" />

      <div className="ab-intro">
        <Reveal className="ab-photo" variant="left">
          <img src={profile} alt="Harish K" />
        </Reveal>

        <Reveal className="ab-text" variant="right" delay={120}>
          <span className="ab-kicker">Who I am</span>
          <h3 className="ab-headline">Full Stack Developer</h3>
          <p className="ab-bio">
            I'm Harish K from Nagercoil, Tamil Nadu. I build web applications with React.js,
            Spring Boot, Node.js, MongoDB and MySQL, from secure REST APIs to clean, responsive
            interfaces.
          </p>
          <a href="/resume.pdf" className="btn btn-primary" download>
            <FaDownload /> Download Resume
          </a>
        </Reveal>
      </div>

      <div className="ab-grid">
        <Timeline icon={FaBriefcase} heading="Experience" items={EXPERIENCE} />
        <Timeline icon={FaGraduationCap} heading="Education" items={EDUCATION} />
      </div>
    </section>
  );
}

export default About;
