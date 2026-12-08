import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

import AnimatedPage from "../../components/animatedPage/AnimatedPage";
import SEO from "../../components/SEO/SEO";
import Footer from "../../components/footer/Footer";
import ProjectPlaceholder from "../../components/projectPlaceholder/ProjectPlaceholder";
import { PROJECTS, PROJECT_FILTERS } from "../../data/projects";
import styles from "./Work.module.scss";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

export default function WorkPage() {
  const [activeFilter, setActiveFilter] = useState("all");
  const shouldReduceMotion = useReducedMotion();

  const filteredProjects =
    activeFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => project.filterGroup === activeFilter);

  return (
    <AnimatedPage>
      <SEO
        title="Proyectos | Álvaro Quevedo"
        description="Archivo completo de proyectos de diseño UX/UI y desarrollo frontend y full-stack."
        name="Proyectos | Álvaro Quevedo"
        type="website"
        url="https://profile-aq.netlify.app/work/"
      />

      <section className={styles.workSection}>
        <div className="container">
          <header className={styles.header}>
            <span className="mono-label">Archivo · 08 Proyectos</span>
            <h1 className={styles.title}>
              Productos digitales y experiencias web de principio a fin.
            </h1>
            <p className={styles.subtitle}>
              Selección completa de plataformas empresariales, configuradores
              interactivos, herramientas de cálculo, portales educativos y webs
              editoriales e institucionales diseñadas y desarrolladas
              íntegramente.
            </p>

            <div
              className={styles.filters}
              role="group"
              aria-label="Filtrar proyectos por categoría"
            >
              {PROJECT_FILTERS.map((filter) => {
                const count =
                  filter.id === "all"
                    ? PROJECTS.length
                    : PROJECTS.filter((p) => p.filterGroup === filter.id).length;
                const isActive = activeFilter === filter.id;

                return (
                  <button
                    key={filter.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveFilter(filter.id)}
                    className={`${styles.filterBtn} ${
                      isActive ? styles.filterActive : ""
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId={shouldReduceMotion ? undefined : "workFilterPill"}
                        className={styles.filterPillBg}
                        transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
                      />
                    )}
                    <span className={styles.filterLabel}>{filter.label}</span>
                    <span className={styles.filterCount}>{count}</span>
                  </button>
                );
              })}
            </div>
          </header>

          <motion.div
            layout={!shouldReduceMotion}
            className={styles.grid}
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, idx) => {
                const isFeaturedRow = activeFilter === "all" && idx % 3 === 0;

                return (
                  <motion.article
                    key={project.slug}
                    layout={!shouldReduceMotion}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                    className={`${styles.card} ${
                      isFeaturedRow ? styles.cardSpanWide : ""
                    }`}
                    style={{
                      "--project-accent":
                        project.visual?.accent || "var(--clr-brand)",
                    }}
                  >
                    <Link
                      to={`/work/${project.slug}`}
                      className={styles.cardLink}
                    >
                      <ProjectPlaceholder
                        media={project.media.cover}
                        visual={project.visual}
                        title={project.title}
                        index={project.id}
                        className={styles.placeholder}
                      />

                      <div className={styles.cardBody}>
                        <div className={styles.metaRow}>
                          <span className="mono-label">
                            {project.id} — {project.categoryLabel}
                          </span>
                          <span className={styles.actionCue}>
                            Ver caso
                            <ArrowUpRight size={15} aria-hidden="true" />
                          </span>
                        </div>
                        <h2 className={styles.projectTitle}>{project.title}</h2>
                        <p className={styles.projectSubtitle}>
                          {project.subtitle}
                        </p>
                        <p className={styles.projectSummary}>
                          {project.summary}
                        </p>
                      </div>
                    </Link>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <Footer />
    </AnimatedPage>
  );
}
