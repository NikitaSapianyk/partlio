import { HERO_TAGS } from "../data";
import { asset } from "../utils";
import { ArrowUpRight } from "./Icons";

export default function Hero() {
  // Лёгкий 3D-наклон фото на десктопе
  const handleMouseMove = (event) => {
    if (window.innerWidth < 900) return;

    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    const rotateX = (0.5 - y) * 5;
    const rotateY = (x - 0.5) * 5;

    card.style.transform = `perspective(1100px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  };

  const handleMouseLeave = (event) => {
    event.currentTarget.style.transform = "rotate(1.8deg)";
  };

  return (
    <section className="hero">
      <div className="container hero__grid">
        <div className="hero__content reveal">
          <span className="hero__eyebrow">Front-End Developer</span>

          <h1 className="hero__title">
            I create
            <br />
            <em>digital experiences</em>
            <br />
            people remember.
          </h1>

          <p className="hero__desc">
            I'm Nikita Sapianyk — a Front-End Developer focused on modern
            interfaces, responsive systems, thoughtful interactions and clean
            implementation.
          </p>

          <div className="hero__actions">
            <a className="btn btn--primary" href="#projects">
              Explore my work
              <ArrowUpRight />
            </a>
            <a className="btn btn--ghost" href="#contact">
              Let's talk
            </a>
          </div>

          <div className="hero__tags">
            {HERO_TAGS.map((tag) => (
              <span className="tag" key={tag}>
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div
          className="hero__visual reveal"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <img
            className="hero__photo"
            src={asset("photo.png")}
            alt="Portrait of Nikita Sapianyk"
            width="640"
            height="680"
            fetchPriority="high"
            decoding="async"
          />
          <div className="photo-floating-card">
            <div className="photo-floating-top">Available for work</div>
            <div className="photo-floating-value">Front-End / UI</div>
          </div>
        </div>
      </div>
    </section>
  );
}
