import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Sections ease up softly as they scroll into view, on every page.
 * Runs only with JavaScript and full motion, so content is never hidden otherwise.
 */
const ScrollReveal = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let observer: IntersectionObserver | null = null;
    let tries = 0;
    let frame = 0;
    const setup = () => {
      // Pages load on demand, so wait until this page's sections exist.
      if (!document.querySelector("main section") && tries++ < 20) {
        frame = window.setTimeout(setup, 150);
        return;
      }
      const sections = Array.from(document.querySelectorAll<HTMLElement>("main section, main footer, footer")).filter(
        (el, i, all) => all.indexOf(el) === i && !el.dataset.revealDone,
      );
      // Leave the first section (the page hero) alone: it has its own entrance.
      const targets = sections.slice(1).filter((el) => el.getBoundingClientRect().top > window.innerHeight * 0.9);
      targets.forEach((el) => el.classList.add("reveal-up"));
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target as HTMLElement;
            el.classList.add("is-revealed");
            el.dataset.revealDone = "1";
            observer?.unobserve(el);
          });
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.06 },
      );
      targets.forEach((el) => observer?.observe(el));
    };
    frame = window.setTimeout(setup, 120);

    return () => {
      window.clearTimeout(frame);
      observer?.disconnect();
    };
  }, [pathname]);

  return null;
};

export default ScrollReveal;
