"use client";

import { useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { navItems, profile } from "@/lib/data";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useApp } from "./Providers";
import { ThemeToggle } from "./ThemeToggle";
import { Icon } from "./icons";

const ids = navItems.map((i) => i.id);
const lensSpring = { type: "spring", stiffness: 420, damping: 32, mass: 0.8 } as const;

export function Navbar() {
  const { splashDone } = useApp();
  const active = useActiveSection(ids);
  const [compact, setCompact] = useState(false);
  const { scrollY } = useScroll();

  // Tab bar mobile mengecil saat scroll turun, melebar lagi saat scroll naik (seperti iOS 26).
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    if (y > prev && y > 120) setCompact(true);
    else if (y < prev) setCompact(false);
  });

  return (
    <>
      <header className="navwrap">
        <motion.nav
          className="glass navbar"
          aria-label="Navigasi utama"
          initial={{ opacity: 0, y: -60, scale: 0.92 }}
          animate={splashDone ? { opacity: 1, y: 0, scale: 1 } : undefined}
          transition={{ type: "spring", stiffness: 140, damping: 18, delay: 0.1 }}
        >
          <a href="#top" className="brand">
            {profile.brand}
            <span>.dev</span>
          </a>

          <ul className="nav-links">
            {navItems
              .filter((i) => !i.mobileOnly)
              .map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="nav-link"
                    aria-current={active === item.id ? "location" : undefined}
                  >
                    {active === item.id && <motion.span layoutId="nav-lens" className="lens" transition={lensSpring} />}
                    <span className="nav-label">{item.label}</span>
                  </a>
                </li>
              ))}
          </ul>

          <div className="nav-actions">
            <ThemeToggle />
            <a className="btn btn-primary btn-sm cv-btn" href={profile.cv} download>
              <Icon name="download" size={15} strokeWidth={2.2} />
              <span>Unduh CV</span>
            </a>
          </div>
        </motion.nav>
      </header>

      <motion.nav
        className={`tabbar glass${compact ? " is-compact" : ""}`}
        aria-label="Navigasi tab"
        initial={{ opacity: 0, y: 60 }}
        animate={splashDone ? { opacity: 1, y: 0 } : undefined}
        transition={{ type: "spring", stiffness: 140, damping: 18, delay: 0.2 }}
      >
        {navItems.map((item) => (
          <motion.a
            key={item.id}
            href={`#${item.id}`}
            className="tab"
            aria-current={active === item.id ? "location" : undefined}
            whileTap={{ scale: 0.9 }}
            transition={{ type: "spring", stiffness: 500, damping: 22 }}
          >
            {active === item.id && <motion.span layoutId="tab-lens" className="lens" transition={lensSpring} />}
            <span className="tab-icon">
              <Icon name={item.icon} size={22} strokeWidth={1.8} />
            </span>
            <span className="tab-label">{item.label}</span>
          </motion.a>
        ))}
      </motion.nav>
    </>
  );
}
