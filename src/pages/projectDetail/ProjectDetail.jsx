import { useRef } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion, useScroll } from "framer-motion";

import AnimatedPage from "../../components/animatedPage/AnimatedPage";
import SEO from "../../components/SEO/SEO";
import Footer from "../../components/footer/Footer";
import ProjectPlaceholder from "../../components/projectPlaceholder/ProjectPlaceholder";
import { getProjectBySlug, getNextProject } from "../../data/projects";
import styles from "./ProjectDetail.module.scss";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];
const EASE_MASK = [0.76, 0, 0.24, 1];

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);
  const shouldReduceMotion = useReducedMotion();
  const articleRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: articleRef,
    offset: ["start start", "end end"],
  });

  if (!project) {
    return (
      <AnimatedPage>
        <section className={styles.detailSection}>
          <div className="container">
            <div className={styles.notFoundBox}>
              <span className="mono-label">Proyecto no encontrado</span>
              <h1 className={styles.title}>No hemos encontrado este proyecto.</h1>
              <Link to="/work" className={styles.backLink}>
                <ArrowLeft size={16} aria-hidden="true" />
                <span>Volver al archivo de proyectos</span>
              </Link>
            </div>
          </div>
        </section>
        <Footer />
      </AnimatedPage>
    );
  }

  const nextProject = getNextProject(project.slug);
  const { caseStudy, links, media } = project;
  const hasLiveUrl = Boolean(links?.liveUrl);
  const hasRepoUrl = Boolean(links?.repoUrl);
  const accentColor = project.visual?.accent || "var(--clr-brand)";

  return (
    <AnimatedPage>
      <SEO
        title={`${project.title} — ${project.subtitle} | Álvaro Quevedo`}
        description={project.summary}
        name={project.title}
        type="article"
        url={`https://profile-aq.netlify.app/work/${project.slug}`}
      />

      {!shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          className={styles.readingProgress}
          style={{
            scaleX: scrollYProgress,
            backgroundColor: accentColor,
          }}
        />
      )}

      <section
        ref={articleRef}
        className={styles.detailSection}
        style={{ "--project-accent": accentColor }}
      >
        <div className="container">
          <div className={styles.topBar}>
            <Link to="/work" className={styles.backLink}>
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Volver a proyectos</span>
            </Link>
            <span className="mono-label">
              {project.id} — {project.categoryLabel}
            </span>
          </div>

          <header className={styles.heroHeader}>
            <div className={styles.heroTitles}>
              <h1 className={styles.title}>{project.title}</h1>
              <p className={styles.subtitle}>{project.subtitle}</p>
            </div>

            <div className={styles.metaGrid}>
              <div className={styles.metaItem}>
                <span className="mono-label">Rol</span>
                <p>{project.role}</p>
              </div>
              <div className={styles.metaItem}>
                <span className="mono-label">Resumen</span>
                <p>{project.summary}</p>
              </div>
              {(hasLiveUrl || hasRepoUrl) && (
                <div className={styles.metaLinks}>
                  {hasLiveUrl && (
                    <a
                      href={links.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.externalLink}
                    >
                      <span>Visitar web</span>
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  )}
                  {hasRepoUrl && (
                    <a
                      href={links.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.externalLink}
                    >
                      <span>Ver repositorio</span>
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  )}
                </div>
              )}
            </div>
          </header>

          <motion.div
            className={styles.coverWrap}
            initial={
              shouldReduceMotion
                ? false
                : { clipPath: "inset(6% 0% 0% 0%)", opacity: 0 }
            }
            animate={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
            transition={{ duration: 0.6, ease: EASE_MASK }}
          >
            <ProjectPlaceholder
              media={media.cover}
              visual={project.visual}
              title={project.title}
              index={project.id}
            />
          </motion.div>

          <div className={styles.caseBody}>
            {caseStudy?.context?.text && (
              <motion.article
                className={styles.caseBlock}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
              >
                <span className="mono-label">01 — Contexto y necesidad</span>
                <p>{caseStudy.context.text}</p>
              </motion.article>
            )}

            {caseStudy?.solution?.text && (
              <motion.article
                className={styles.caseBlock}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: 0.06, ease: EASE_EDITORIAL }}
              >
                <span className="mono-label">02 — Solución y decisiones UX/UI</span>
                <p>{caseStudy.solution.text}</p>
              </motion.article>
            )}

            {caseStudy?.implementation?.text && (
              <motion.article
                className={styles.caseBlock}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
              >
                <span className="mono-label">03 — Desarrollo e implementación</span>
                <p>{caseStudy.implementation.text}</p>
              </motion.article>
            )}

            {caseStudy?.features?.length > 0 && (
              <motion.article
                className={styles.caseBlock}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: 0.06, ease: EASE_EDITORIAL }}
              >
                <span className="mono-label">04 — Funcionalidades relevantes</span>
                <ul className={styles.featureList}>
                  {caseStudy.features.map((feature, idx) => (
                    <li key={idx}>{feature}</li>
                  ))}
                </ul>
              </motion.article>
            )}
          </div>

          {media?.gallery?.length > 0 && (
            <div className={styles.gallery}>
              {media.gallery.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.5,
                    delay: shouldReduceMotion ? 0 : idx * 0.06,
                    ease: EASE_EDITORIAL,
                  }}
                  className={
                    item.layout === "full"
                      ? styles.galleryFull
                      : styles.galleryHalf
                  }
                >
                  <ProjectPlaceholder
                    media={item}
                    visual={project.visual}
                    title={item.alt}
                    index={`${project.id}.${idx + 1}`}
                  />
                </motion.div>
              ))}
            </div>
          )}

          {nextProject && (
            <div
              className={styles.nextProject}
              style={{
                "--next-accent":
                  nextProject.visual?.accent || "var(--clr-brand)",
              }}
            >
              <span className="mono-label">Siguiente proyecto</span>
              <Link
                to={`/work/${nextProject.slug}`}
                className={styles.nextLink}
              >
                <span>
                  {nextProject.id} — {nextProject.title}
                </span>
                <ArrowRight
                  size={22}
                  className={styles.nextArrow}
                  aria-hidden="true"
                />
              </Link>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </AnimatedPage>
  );
}
