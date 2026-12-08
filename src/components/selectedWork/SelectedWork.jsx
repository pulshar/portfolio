import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import { getFeaturedProjects } from "../../data/projects";
import ProjectPlaceholder from "../projectPlaceholder/ProjectPlaceholder";
import styles from "./SelectedWork.module.scss";

gsap.registerPlugin(ScrollTrigger);

export default function SelectedWork() {
  const featured = getFeaturedProjects();
  const [heroProject, secondProject, thirdProject, fourthProject, fifthProject] =
    featured;

  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const heroMediaRef = useRef(null);
  const compactColRef = useRef(null);
  const mediumColRef = useRef(null);

  useGSAP(
    () => {
      if (shouldReduceMotion || !sectionRef.current) return;

      const mm = gsap.matchMedia();
      mm.add("(min-width: 60em) and (prefers-reduced-motion: no-preference)", () => {
        if (heroMediaRef.current) {
          gsap.fromTo(
            heroMediaRef.current,
            { scale: 0.97 },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: heroMediaRef.current,
                start: "top 92%",
                end: "top 35%",
                scrub: 0.7,
              },
            }
          );
        }

        [compactColRef.current, mediumColRef.current].forEach((el) => {
          if (!el) return;
          gsap.fromTo(
            el,
            { y: 22 },
            {
              y: -16,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.7,
              },
            }
          );
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [shouldReduceMotion] }
  );

  const renderCard = (project, variantClass, mediaRef = null, colRef = null) => {
    if (!project) return null;

    return (
      <article
        key={project.slug}
        ref={colRef}
        className={`${styles.card} ${variantClass}`}
        style={{ "--project-accent": project.visual?.accent || "var(--clr-brand)" }}
      >
        <Link to={`/work/${project.slug}`} className={styles.cardLink}>
          <div ref={mediaRef} className={styles.mediaWrap}>
            <ProjectPlaceholder
              media={project.media.cover}
              visual={project.visual}
              title={project.title}
              index={project.id}
              className={styles.placeholder}
            />
          </div>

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

            <h3 className={styles.projectTitle}>{project.title}</h3>
            <p className={styles.projectSubtitle}>{project.subtitle}</p>
            <p className={styles.projectSummary}>{project.summary}</p>
          </div>
        </Link>
      </article>
    );
  };

  return (
    <div ref={sectionRef} className="container">
      <div className={styles.sectionHeader}>
        <div className={styles.headerLeft}>
          <span className="mono-label">01 — Selección de proyectos</span>
          <h2 className={styles.sectionTitle}>
            Cinco trabajos de diseño y desarrollo integral.
          </h2>
        </div>
        <p className={styles.headerNote}>
          Cada proyecto abarca desde la arquitectura de experiencia y el diseño
          UX/UI hasta la implementación funcional completa.
        </p>
      </div>

      <div className={styles.showcase}>
        {renderCard(heroProject, styles.cardHero, heroMediaRef)}

        <div className={styles.rowAsymWide}>
          {renderCard(secondProject, styles.cardWide)}
          {renderCard(thirdProject, styles.cardCompact, null, compactColRef)}
        </div>

        <div className={styles.rowAsymInverse}>
          {renderCard(fourthProject, styles.cardMedium, null, mediumColRef)}
          {renderCard(fifthProject, styles.cardWide)}
        </div>
      </div>

      <div className={styles.archiveFooter}>
        <Link to="/work" className={styles.archiveLink}>
          <span>Ver los 8 proyectos en el archivo completo</span>
          <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
