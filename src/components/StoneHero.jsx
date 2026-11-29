import { useEffect, useRef, useState } from "react";
import { asset } from "../utils";

/* Весь текст героя — здесь, меняйте под себя */
const COPY = {
  titleRegularTop: "I create",
  titleItalic: "digital experiences",
  titleRegular: "people remember.",
  left: "",
  right:
    "",
  cta: "About me",
  ctaHref: "#about",
};

const SPOTLIGHT_R = 360;
const MEDIA_TRANSFORM = "translate(0px, 90px) scale(0.68)";

// Один мягкий круг: в центре видео на 100%, к краю плавно переходит в камень
const spotlight = (x, y) =>
  `radial-gradient(circle ${SPOTLIGHT_R}px at ${x}px ${y}px, ` +
  "rgba(255,255,255,1) 0%, rgba(255,255,255,1) 55%, " +
  "rgba(255,255,255,.8) 68%, rgba(255,255,255,.5) 80%, " +
  "rgba(255,255,255,.2) 91%, rgba(255,255,255,0) 100%)";

const HIDDEN_MASK = spotlight(-999, -999);

export default function StoneHero() {
  const maskRef = useRef(null);
  const [isMobile, setIsMobile] = useState(
    () => window.matchMedia("(max-width: 639px)").matches
  );

  useEffect(() => {
    const media = window.matchMedia("(max-width: 639px)");
    const onChange = (event) => setIsMobile(event.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const mask = maskRef.current;
    if (isMobile || !mask) return;

    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const mouse = { x: -999, y: -999 };
    const smooth = { x: -999, y: -999 };
    let lastX = NaN;
    let lastY = NaN;
    let raf = 0;

    const onMouseMove = (event) => {
      mouse.x = event.clientX;
      mouse.y = event.clientY;
    };
    if (finePointer) window.addEventListener("mousemove", onMouseMove);

    const tick = (time) => {
      raf = requestAnimationFrame(tick);

      // Герой закрыт «шторой» контента — ничего не рисуем
      if (window.scrollY > window.innerHeight * 1.2) return;

      if (!finePointer) {
        // На тачскринах «фонарик» медленно кружит вокруг камня
        const cx = window.innerWidth / 2;
        const cy = window.innerHeight * 0.55;
        const r = Math.min(window.innerWidth, window.innerHeight) * 0.22;
        const t = time * 0.0004;
        mouse.x = cx + Math.cos(t) * r;
        mouse.y = cy + Math.sin(t) * r * 0.7;
      }

      smooth.x += (mouse.x - smooth.x) * 0.1;
      smooth.y += (mouse.y - smooth.y) * 0.1;

      if (Math.abs(smooth.x - lastX) < 0.05 && Math.abs(smooth.y - lastY) < 0.05) {
        return;
      }
      lastX = smooth.x;
      lastY = smooth.y;

      const value = spotlight(smooth.x, smooth.y);
      mask.style.maskImage = value;
      mask.style.webkitMaskImage = value;
    };
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(raf);
    };
  }, [isMobile]);

  const videoSrc = asset("assets/reveal.mp4");

  return (
    <section className="stone-hero" id="home">
      {isMobile ? (
        <video
          className="stone-hero__video-mobile"
          src={videoSrc}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        />
      ) : (
        <>
          <div
            className="stone-hero__base"
            style={{
              backgroundImage: `url(${asset("assets/stone.jpg")})`,
              transform: MEDIA_TRANSFORM,
            }}
          />
          {/* Маска — на неподвижной обёртке, чтобы «фонарик» жил в координатах окна */}
          <div
            ref={maskRef}
            className="stone-hero__reveal"
            style={{ maskImage: HIDDEN_MASK, WebkitMaskImage: HIDDEN_MASK }}
          >
            <video
              src={videoSrc}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              style={{ transform: MEDIA_TRANSFORM }}
            />
          </div>
        </>
      )}

      <div className="stone-hero__title-wrap">
        <h1 className="stone-hero__title">
          <span
            className="stone-anim stone-reveal stone-hero__line stone-hero__line--regular"
            style={{ animationDelay: "0.10s" }}
          >
            {COPY.titleRegularTop}
          </span>
          <span
            className="stone-anim stone-reveal stone-hero__line stone-hero__line--italic"
            style={{ animationDelay: "0.25s" }}
          >
            {COPY.titleItalic}
          </span>
          <span
            className="stone-anim stone-reveal stone-hero__line stone-hero__line--regular"
            style={{ animationDelay: "0.42s" }}
          >
            {COPY.titleRegular}
          </span>
        </h1>
      </div>

      <div
        className="stone-anim stone-fade stone-hero__left"
        style={{ animationDelay: "0.7s" }}
      >
        <p>{COPY.left}</p>
      </div>

      <div
        className="stone-anim stone-fade stone-hero__right"
        style={{ animationDelay: "0.85s" }}
      >
        
      </div>
    </section>
  );
}
