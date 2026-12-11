"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { experiences } from "@/lib/data";
import { useSpecular } from "@/hooks/useSpecular";
import { Section } from "./Section";

export function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const spec = useSpecular();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 55%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 26 });

  return (
    <Section id="pengalaman" title="Pengalaman" subtitle="Perjalanan saya dalam dunia kerja.">
      <div className="timeline" ref={ref}>
        <span className="timeline-track" aria-hidden="true">
          <motion.span className="timeline-fill" style={{ scaleY }} />
        </span>
        {experiences.map((e) => (
          <div className="timeline-item" key={e.title}>
            <motion.span
              className="timeline-dot"
              initial={{ scale: 0.4, opacity: 0.4 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, margin: "-20% 0px -20% 0px" }}
              transition={{ type: "spring", stiffness: 380, damping: 14 }}
            />
            <motion.div
              className="timeline-card glass"
              initial={{ opacity: 0, x: 36, filter: "blur(8px)" }}
              whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ type: "spring", stiffness: 100, damping: 20 }}
              {...spec}
            >
              <span className="timeline-date">{e.date}</span>
              <h3>{e.title}</h3>
              <p>{e.text}</p>
            </motion.div>
          </div>
        ))}
      </div>
    </Section>
  );
}
