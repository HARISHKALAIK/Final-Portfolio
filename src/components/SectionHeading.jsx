import Reveal from "./Reveal";

function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <Reveal className="section-heading" variant="up">
      {eyebrow && <span className="section-eyebrow">{eyebrow}</span>}
      <h2 className="section-title">{title}</h2>
      <div className="section-line">
        <span />
      </div>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </Reveal>
  );
}

export default SectionHeading;
