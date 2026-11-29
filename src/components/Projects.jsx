 import { PROJECTS } from "../data";
import { asset } from "../utils";
import { ArrowUpRight } from "./Icons";
import SectionHeading from "./SectionHeading";

function ProjectCard({ index, type, image, title, desc, tags, href }) {
  return (
    <article className="project reveal">
      <div className="project__content">
        <div className="project__top">
          <span className="project__num">
            PROJECT {String(index + 1).padStart(2, "0")}
          </span>
          <span className="project__type">{type}</span>
        </div>

        <div className="project__shot">
          <img src={asset(`assets/${image}`)} alt={`${title} preview`} loading="lazy" />
        </div>

        <h3 className="project__title">{title}</h3>
        <p className="project__desc">{desc}</p>

        <div className="project__tags">
          {tags.map((tag) => (
            <span className="project__tag" key={tag}>
              {tag}
            </span>
          ))}
        </div>

        <div className="project__footer">
          <a
            className="project__link"
            href={href}
            target="_blank"
            rel="noopener noreferrer"
          >
            View live project
            <ArrowUpRight />
          </a>
        </div>
      </div>
    </article>
  );
}

function CtaCard() {
  return (
    <article className="project reveal">
      <div className="project__content">
        <div className="project__top">
          <span className="project__num">NEXT PROJECT</span>
          <span className="project__type">AVAILABLE</span>
        </div>

        <div className="project__shot">
          <div className="shot-mock shot-mock--cta" aria-hidden="true"></div>
        </div>

        <h3 className="project__title">Your idea.</h3>
        <p className="project__desc">
          A landing page, redesign, startup product or custom web experience —
          this could be the next project here.
        </p>

        <div className="project__footer">
          <a className="project__link" href="#contact">
            Let's build it
            <ArrowUpRight />
          </a>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="container">
        <SectionHeading
          label="03 — Selected work"
          title="Projects with"
          accent="purpose."
        />

        <div className="projects-grid">
          {PROJECTS.map((project, index) => (
            <ProjectCard key={project.title} index={index} {...project} />
          ))}
          <CtaCard />
        </div>
      </div>
    </section>
  );
}
