"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { profile } from "@/lib/data";
import { useApp } from "./Providers";

export function Splash() {
  const { finishSplash } = useApp();
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const html = document.documentElement;
    html.classList.add("no-scroll");
    const t = setTimeout(() => {
      setVisible(false);
      finishSplash();
      html.classList.remove("no-scroll");
    }, reduce ? 500 : 2500);
    return () => {
      clearTimeout(t);
      html.classList.remove("no-scroll");
    };
  }, [finishSplash, reduce]);

  const words = profile.name.split(" ");

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="splash"
          aria-hidden="true"
          exit={{ opacity: 0, scale: 1.06, filter: "blur(22px)" }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.span
            className="splash-orb"
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 50, damping: 14, delay: 0.1 }}
          />
          <div className="splash-inner">
            <motion.span
              className="splash-greeting"
              initial={{ opacity: 0, y: 12, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            >
              Selamat datang di portofolio saya
            </motion.span>
            <h1 className="splash-name">
              {words.map((word, i) => (
                <motion.span
                  key={word}
                  className="splash-word"
                  initial={{ opacity: 0, y: 24, scale: 0.92, filter: "blur(14px)" }}
                  animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                  transition={{ type: "spring", stiffness: 80, damping: 16, delay: 0.55 + i * 0.14 }}
                >
                  {word}
                </motion.span>
              ))}
            </h1>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
