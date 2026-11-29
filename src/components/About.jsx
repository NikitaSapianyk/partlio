import { STATS } from "../data";
import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <SectionHeading
          label="01 — About"
          title="Design-minded code."
          accent="Purposeful interfaces."
        />

        <div className="about-grid">
          <div className="reveal">
            <p className="about-text">
              My name is Nikita. I am 16 years old, and I am from Ukraine. I'm a Front-End Developer with{" "}
              <strong>4 years of hands-on experience</strong> creating
              responsive websites and modern digital interfaces.
            </p>
            <p className="about-text" style={{ marginTop: 20 }}>
              I work between design and engineering — turning ideas into
              products that are visually strong, easy to use and technically
              clean.
            </p>
            <div className="about-note">
              I pay attention to the details: typography, spacing, hierarchy,
              responsive behavior, motion and the little interactions users
              remember.
            </div>
          </div>

          <div className="stats-grid reveal">
            {STATS.map(({ num, label }) => (
              <article className="stat-card" key={label}>
                <div className="stat-card__num">{num}</div>
                <div className="stat-card__label">{label}</div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
