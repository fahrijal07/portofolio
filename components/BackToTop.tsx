"use client";

import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Icon } from "./icons";

export function BackToTop() {
  const { scrollY, scrollYProgress } = useScroll();
  const [show, setShow] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setShow(y > 500));

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          type="button"
          className="fab glass"
          aria-label="Kembali ke atas"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          initial={{ opacity: 0, scale: 0.4, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.4, y: 24 }}
          whileTap={{ scale: 0.88 }}
          transition={{ type: "spring", stiffness: 380, damping: 22 }}
        >
          <svg className="fab-ring" viewBox="0 0 48 48" aria-hidden="true">
            <g transform="rotate(-90 24 24)">
              <circle cx="24" cy="24" r="21.5" className="fab-ring-track" />
              <motion.circle cx="24" cy="24" r="21.5" className="fab-ring-fill" style={{ pathLength: scrollYProgress }} />
            </g>
          </svg>
          <Icon name="arrowUp" size={19} strokeWidth={2.2} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
