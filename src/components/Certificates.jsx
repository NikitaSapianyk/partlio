import { CERTIFICATES } from "../data";
import { ArrowUpRight, StarIcon } from "./Icons";
import SectionHeading from "./SectionHeading";

export default function Certificates() {
  return (
    <section className="section" id="certificates">
      <div className="container">
        <SectionHeading
          label="04 — Certificates"
          title="Always"
          accent="learning."
        />

        <div className="certs-grid">
          {CERTIFICATES.map(({ title, desc, date, href }) => (
            <article className="cert reveal" key={title}>
              <div className="cert__icon">
                <StarIcon />
              </div>

              <h3 className="cert__title">{title}</h3>
              <p className="cert__desc">{desc}</p>

              <div className="cert__footer">
                <time className="cert__date">{date}</time>
                <a
                  className="project__link"
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View certificate
                  <ArrowUpRight />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
