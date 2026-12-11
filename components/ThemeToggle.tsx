"use client";

import { flushSync } from "react-dom";
import { Icon } from "./icons";

type ViewTransitionDoc = Document & {
  startViewTransition?: (cb: () => void) => { ready: Promise<void> };
};

export function ThemeToggle() {
  const toggle = async (e: React.MouseEvent<HTMLButtonElement>) => {
    const root = document.documentElement;
    const apply = () => {
      const isLight = root.getAttribute("data-theme") === "light";
      if (isLight) root.removeAttribute("data-theme");
      else root.setAttribute("data-theme", "light");
      try {
        localStorage.setItem("portfolio-theme", isLight ? "dark" : "light");
      } catch {
        /* penyimpanan tidak tersedia, abaikan */
      }
    };

    const doc = document as ViewTransitionDoc;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!doc.startViewTransition || reduce) {
      apply();
      return;
    }

    // Efek gelombang melingkar dari titik tombol, seperti pergantian tema iOS.
    const rect = e.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

    const transition = doc.startViewTransition(() => flushSync(apply));
    await transition.ready;
    root.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      { duration: 750, easing: "cubic-bezier(0.16, 1, 0.3, 1)", pseudoElement: "::view-transition-new(root)" },
    );
  };

  return (
    <button
      type="button"
      className="icon-btn glass"
      onClick={toggle}
      aria-label="Ganti tema terang/gelap"
      title="Ganti tema"
    >
      <span className="theme-icon icon-sun">
        <Icon name="sun" size={18} />
      </span>
      <span className="theme-icon icon-moon">
        <Icon name="moon" size={18} />
      </span>
    </button>
  );
}
