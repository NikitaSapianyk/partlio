import { useCallback, useEffect, useState } from "react";

/* ---------- Тема (dark / light) ---------- */
export function useTheme() {
  // Начальное значение уже выставлено inline-скриптом в index.html
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme || "dark"
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggleTheme = useCallback(() => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* localStorage может быть недоступен — не страшно */
    }
  }, [theme]);

  return [theme, toggleTheme];
}

/* ---------- Подсветка пункта меню по текущей секции ---------- */
export function useActiveSection(ids) {
  const [activeId, setActiveId] = useState(null);

  useEffect(() => {
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [ids]);

  return activeId;
}

/* ---------- Плавное появление элементов .reveal ---------- */
export function useReveal() {
  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -50px 0px" }
    );

    elements.forEach((element, index) => {
      element.style.transitionDelay = `${Math.min(index * 65, 320)}ms`;
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);
}

/* ---------- Плавный скролл по якорям (#about, #contact ...) ---------- */
export function useSmoothAnchors() {
  useEffect(() => {
    const onClick = (event) => {
      const link = event.target.closest?.('a[href^="#"]');
      if (!link) return;

      const id = link.getAttribute("href");
      if (id.length < 2) return;

      const target = document.querySelector(id);
      if (!target) return;

      event.preventDefault();

      // #home — закреплённый (sticky) камень: scrollIntoView на нём работает
      // некорректно, поэтому просто едем в самый верх страницы.
      if (id === "#home") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      target.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
}
