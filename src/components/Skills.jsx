import { SKILLS } from "../data";
import SectionHeading from "./SectionHeading";

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <SectionHeading
          label="02 — Skills"
          title="Built for"
          accent="production."
        />

        <div className="skills-grid">
          {SKILLS.map(({ title, level, pct, desc, tags }) => (
            <article className="skill-item reveal" key={title}>
              <div className="skill-item__head">
                <h3>{title}</h3>
                <span className="skill-item__level">{level}</span>
              </div>

              <p className="skill-item__desc">{desc}</p>

              <div className="skill-item__bar" aria-label={`${pct} percent`}>
                <span style={{ "--pct": `${pct}%` }}></span>
              </div>

              <div className="skill-item__tags">
                {tags.map((tag) => (
                  <span className="tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
