import "./Skills.css";
import Reveal from "../components/Reveal";
import TiltCard from "../components/TiltCard";
import SectionHeading from "../components/SectionHeading";
import allSkills from "../data/skills";

function SkillIcon({ skill, decorative = false }) {
  if (skill.Icon) {
    const { Icon } = skill;
    return (
      <Icon
        className="skill-svg"
        style={{ color: skill.color }}
        aria-hidden={decorative || undefined}
        title={decorative ? undefined : skill.name}
      />
    );
  }
  return (
    <img
      src={skill.icon}
      alt={decorative ? "" : skill.name}
      loading="lazy"
      className={skill.invert ? "invert-dark" : ""}
    />
  );
}

function Skills() {
  return (
    <section className="skills" id="skills">
      <SectionHeading eyebrow="What I work with" title="My Skills" />

      {/* Infinite marquee */}
      <Reveal className="skills-marquee" variant="blur" aria-hidden="true">
        <div className="marquee-track">
          {[...allSkills, ...allSkills].map((skill, i) => (
            <span className="marquee-item" key={i}>
              <SkillIcon skill={skill} decorative />
              {skill.name}
              <span className="marquee-sep">✦</span>
            </span>
          ))}
        </div>
      </Reveal>

      <div className="skills-grid">
        {allSkills.map((skill, index) => (
          <Reveal key={skill.name} variant="up" delay={(index % 7) * 70}>
            <TiltCard className="skill-card" max={14}>
              <div className="skill-icon">
                <SkillIcon skill={skill} />
              </div>
              <h3>{skill.name}</h3>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export default Skills;
