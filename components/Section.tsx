"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

type Props = { id: string; title: string; subtitle: string; children: ReactNode };

export function Section({ id, title, subtitle, children }: Props) {
  return (
    <section id={id} className="section">
      <motion.div
        className="section-head"
        initial={{ opacity: 0, y: 22, filter: "blur(12px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ type: "spring", stiffness: 90, damping: 20 }}
      >
        <h2>{title}</h2>
        <p className="section-sub">{subtitle}</p>
      </motion.div>
      {children}
    </section>
  );
}
