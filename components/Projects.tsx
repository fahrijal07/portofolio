"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { categoryLabel, projectFilters, projects, type Category, type Project } from "@/lib/data";
import { useSpecular } from "@/hooks/useSpecular";
import { Section } from "./Section";

type Filter = "all" | Category;
const lensSpring = { type: "spring", stiffness: 420, damping: 32, mass: 0.8 } as const;

function ProjectImage({ project }: { project: Project }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div className="project-fallback" aria-hidden="true">
        {project.title.slice(0, 2)}
      </div>
    );
  }
  return (
    <Image
      src={project.image}
      alt={`Tampilan proyek ${project.title}`}
      fill
      sizes="(max-width: 560px) 100vw, (max-width: 860px) 50vw, 380px"
      onError={() => setFailed(true)}
    />
  );
}

export function Projects() {
  const [filter, setFilter] = useState<Filter>("all");
  const spec = useSpecular();
  const visible = projects.filter((p) => filter === "all" || p.category === filter);

  return (
    <Section id="proyek" title="Proyek" subtitle="Beberapa proyek yang pernah saya kerjakan.">
      <div className="filter-bar glass" role="tablist" aria-label="Filter kategori proyek">
        {projectFilters.map((f) => {
          const active = filter === f.id;
          return (
            <motion.button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={active}
              className={`filter-btn${active ? " is-active" : ""}`}
              onClick={() => setFilter(f.id)}
              whileTap={{ scale: 0.94 }}
            >
              {active && <motion.span layoutId="filter-lens" className="lens" transition={lensSpring} />}
              <span className="filter-label">{f.label}</span>
            </motion.button>
          );
        })}
      </div>

      <motion.div className="project-grid" layout>
        <AnimatePresence mode="popLayout">
          {visible.map((p) => (
            <motion.article
              key={p.title}
              layout
              className="project-card glass"
              initial={{ opacity: 0, scale: 0.9, y: 24 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.88 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ type: "spring", stiffness: 240, damping: 24 }}
              whileTap={{ scale: 0.985 }}
              {...spec}
            >
              <div className="project-media">
                <ProjectImage project={p} />
                <span className="project-tag-corner">{categoryLabel[p.category]}</span>
              </div>
              <div className="project-body">
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <ul className="tech-tags">
                  {p.tech.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <div className="project-links">
                  {p.links.map((l) => (
                    <a key={l.label} href={l.href} className="link-arrow" target="_blank" rel="noopener noreferrer">
                      {l.label}
                    </a>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </Section>
  );
}
