"use client";

import { motion, type Variants } from "framer-motion";
import { profile } from "@/lib/data";
import { useSpecular } from "@/hooks/useSpecular";
import { useApp } from "./Providers";
import { Tilt } from "./Tilt";
import { Magnetic } from "./Magnetic";
import { LockedPhoto } from "./LockedPhoto";
import { Icon } from "./icons";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 28, filter: "blur(14px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { type: "spring", stiffness: 85, damping: 18 } },
};

const contacts = [
  { label: "Email", href: `mailto:${profile.email}`, icon: "mail", external: false },
  { label: "GitHub", href: profile.github, icon: "github", external: true },
  { label: "LinkedIn", href: profile.linkedin, icon: "linkedin", external: true },
];

export function Hero() {
  const { splashDone } = useApp();
  const spec = useSpecular();
  const state = splashDone ? "show" : "hidden";

  return (
    <section id="top" className="hero">
      <Tilt className="hero-main" max={2.5}>
        <motion.div className="hero-glass glass" variants={container} initial="hidden" animate={state} {...spec}>
          <motion.p variants={item} className="eyebrow">
            {profile.eyebrow}
          </motion.p>
          <h1 className="hero-title">
            <motion.span variants={item} className="hero-title-line">
              {profile.firstName}
            </motion.span>
            <motion.span variants={item} className="hero-title-line">
              {profile.lastName}
            </motion.span>
          </h1>
          <motion.p variants={item} className="hero-role">
            {profile.role}
          </motion.p>
          <motion.p variants={item} className="hero-desc">
            {profile.description}
          </motion.p>
          <motion.div variants={item} className="hero-cta">
            <Magnetic>
              <a href="#proyek" className="btn btn-primary">
                Lihat proyek saya
              </a>
            </Magnetic>
            <Magnetic>
              <a href="#kontak" className="btn btn-ghost">
                Hubungi saya
              </a>
            </Magnetic>
          </motion.div>
        </motion.div>
      </Tilt>

      <motion.div
        className="hero-side"
        variants={container}
        initial="hidden"
        animate={state}
        transition={{ delayChildren: 0.35 }}
      >
        <motion.div variants={item}>
          <LockedPhoto />
        </motion.div>
        <motion.div variants={item} className="stat-row">
          {contacts.map((c) => (
            <motion.a
              key={c.label}
              className="stat-pill glass"
              href={c.href}
              {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.94 }}
              transition={{ type: "spring", stiffness: 420, damping: 22 }}
              {...spec}
            >
              <span className="stat-icon">
                <Icon name={c.icon} size={20} />
              </span>
              <span className="stat-label">{c.label}</span>
            </motion.a>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
