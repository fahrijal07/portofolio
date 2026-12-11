"use client";

import { motion, type Variants } from "framer-motion";
import { skills } from "@/lib/data";
import { useSpecular } from "@/hooks/useSpecular";
import { Section } from "./Section";
import { Icon } from "./icons";

const grid: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.035 } },
};
const tile: Variants = {
  hidden: { opacity: 0, scale: 0.8, y: 20 },
  show: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 260, damping: 20 } },
};

export function Skills() {
  const spec = useSpecular();
  return (
    <Section id="skill" title="Skill" subtitle="Tools dan kemampuan yang saya gunakan dalam bidang IT.">
      <motion.ul
        className="skill-icon-grid"
        variants={grid}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-60px" }}
      >
        {skills.map((s) => (
          <motion.li
            key={s.label}
            className="skill-tile glass"
            variants={tile}
            whileHover={{ y: -6, scale: 1.04 }}
            whileTap={{ scale: 0.92 }}
            {...spec}
          >
            {s.icon.type === "svg" ? (
              <span className="skill-icon skill-icon-custom">
                <Icon name={s.icon.name} size={34} strokeWidth={1.6} />
              </span>
            ) : (
              <i className={`${s.icon.className} skill-icon`} aria-hidden="true" />
            )}
            <span>{s.label}</span>
          </motion.li>
        ))}
      </motion.ul>
    </Section>
  );
}
