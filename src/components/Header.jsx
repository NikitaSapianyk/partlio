import { useCallback, useEffect, useRef, useState } from "react";
import { NAV_ITEMS } from "../data";
import { useActiveSection } from "../hooks";

const NAV_IDS = NAV_ITEMS.map((item) => item.id);

// Хедер становится «стеклянной» плашкой, когда контент-штора доезжает до верха
const CURTAIN_OFFSET = 72;

function StoneMark() {
  return (
    <svg width="26" height="26" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
      <path d="M 256 256 L 128 256 L 0 128 L 128 128 Z M 256 128 L 128 128 L 0 0 L 128 0 Z" />
    </svg>
  );
}

function BurgerIcon({ open }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {open ? (
        <>
          <path d="M18 6L6 18" />
          <path d="M6 6l12 12" />
        </>
      ) : (
        <>
          <path d="M4 6h16" />
          <path d="M4 12h16" />
          <path d="M4 18h16" />
        </>
      )}
    </svg>
  );
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [atHome, setAtHome] = useState(true);
  const menuRef = useRef(null);
  const burgerRef = useRef(null);
  const sectionId = useActiveSection(NAV_IDS);
  const activeId = atHome ? "home" : sectionId === "home" ? null : sectionId;

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  // Состояние «после героя»
  useEffect(() => {
    const update = () => {
      const curtain = document.getElementById("curtain");
      const top = curtain ? curtain.getBoundingClientRect().top : window.scrollY;
      setScrolled(top <= CURTAIN_OFFSET);
      // Пока камень занимает большую часть экрана — активен пункт Home
      setAtHome(top > window.innerHeight * 0.45);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  // Блокируем скролл страницы, пока открыто мобильное меню
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Закрытие по клику вне меню и по Escape
  useEffect(() => {
    if (!menuOpen) return;

    const onClick = (event) => {
      if (
        menuRef.current?.contains(event.target) ||
        burgerRef.current?.contains(event.target)
      ) {
        return;
      }
      closeMenu();
    };
    const onKeyDown = (event) => {
      if (event.key === "Escape") closeMenu();
    };

    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen, closeMenu]);

  // Закрываем меню при переходе на десктопную ширину
  useEffect(() => {
    const media = window.matchMedia("(min-width: 768px)");
    const onChange = (event) => {
      if (event.matches) closeMenu();
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, [closeMenu]);

  const links = (className) =>
    NAV_ITEMS.map(({ id, label }) => (
      <a
        key={id}
        href={`#${id}`}
        className={`${className}${activeId === id ? " is-active" : ""}`}
        onClick={closeMenu}
      >
        {label}
      </a>
    ));

  return (
    <header
      className={`stone-header stone-anim stone-fade-down${scrolled ? " is-scrolled" : ""}`}
      style={{ animationDelay: "0.1s" }}
    >
      <a className="stone-logo" href="#home" aria-label="Nikita Sapianyk — Home">
        <StoneMark />
        <span className="stone-logo__text">Nikita Sapianyk</span>
      </a>

      <nav className="stone-pill" aria-label="Main navigation">
        {links("stone-pill__link")}
      </nav>

      <div className="stone-tools">

        <a className="stone-cta" href="#contact">
          Let's talk
        </a>

        <button
          ref={burgerRef}
          className="stone-burger"
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="navMenu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <BurgerIcon open={menuOpen} />
        </button>
      </div>

      <nav
        ref={menuRef}
        id="navMenu"
        className={`stone-menu${menuOpen ? " is-open" : ""}`}
        aria-label="Mobile navigation"
      >
        {links("stone-menu__link")}
        <a className="stone-menu__cta" href="#contact" onClick={closeMenu}>
          Let's talk
        </a>
      </nav>
    </header>
  );
}
