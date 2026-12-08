import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

import AnimatedPage from "../../components/animatedPage/AnimatedPage";
import SEO from "../../components/SEO/SEO";
import Footer from "../../components/footer/Footer";
import useTranslations from "../../hooks/useTranslations";
import useContentful from "../../hooks/useContentful";
import { METHODOLOGY_PILLARS, TOOL_GROUPS } from "../../data/about";
import styles from "./About.module.scss";

export default function AboutPage() {
  const { t } = useTranslations();
  const { getJobs } = useContentful();
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    let active = true;
    getJobs("es").then((response) => {
      if (active && Array.isArray(response)) {
        setJobs(response);
      }
    });
    return () => {
      active = false;
    };
  }, [getJobs]);

  return (
    <AnimatedPage>
      <SEO
        title="Sobre mí | Álvaro Quevedo"
        description="Perfil híbrido de diseño UX/UI y desarrollo frontend y full-stack de productos digitales de principio a fin."
        name="Sobre mí | Álvaro Quevedo"
        type="website"
        url="https://profile-aq.netlify.app/about/"
      />

      <section className={styles.aboutHero}>
        <div className="container">
          <div className={styles.heroGrid}>
            <div className={styles.heroMain}>
              <span className="mono-label">Sobre mí · Perfil híbrido</span>
              <h1 className={styles.title}>
                Diseño UX/UI y desarrollo web de principio a fin.
              </h1>
              <p className={styles.lead}>
                He llevado personalmente el diseño y el desarrollo completo de
                los proyectos de este portfolio, conectando la definición de
                experiencia e interfaces con su arquitectura e implementación
                funcional.
              </p>
            </div>
            <div className={styles.heroAside}>
              <p className={styles.asideText}>
                {t("page.about.description01")}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.timelineSection}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className="mono-label">01 — Evolución y trayectoria</span>
            <h2 className={styles.sectionTitle}>
              De la animación interactiva al diseño de producto y desarrollo
              full-stack.
            </h2>
          </div>

          <div className={styles.timelineList}>
            <article className={styles.timelineItem}>
              <span className="mono-label">Etapa 01</span>
              <div className={styles.timelineContent}>
                <h3>{t("page.about.subtitle01")}</h3>
                <p>{t("page.about.description01")}</p>
              </div>
            </article>

            <article className={styles.timelineItem}>
              <span className="mono-label">Etapa 02</span>
              <div className={styles.timelineContent}>
                <h3>{t("page.about.subtitle02")}</h3>
                <p className="preserve-linebreaks">
                  {t("page.about.description02")}
                </p>
              </div>
            </article>

            {jobs.map((job, idx) => (
              <article key={job.company || idx} className={styles.timelineItem}>
                <span className="mono-label">{job.years || "Experiencia"}</span>
                <div className={styles.timelineContent}>
                  <h3>
                    {job.company}
                    {job.position ? ` — ${job.position}` : ""}
                  </h3>
                  {job.roles && (
                    <ul className={styles.roleList}>
                      {job.roles.split("|").map((rol, i) => (
                        <li key={i}>{rol.trim()}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.processSection}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className="mono-label">02 — Forma de trabajar e IA</span>
            <h2 className={styles.sectionTitle}>
              Proceso de diseño, desarrollo y refinamiento continuo.
            </h2>
          </div>

          <div className={styles.processGrid}>
            {METHODOLOGY_PILLARS.map((pillar) => (
              <article key={pillar.index} className={styles.processCard}>
                <span className="mono-label">{pillar.index}</span>
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.toolsSection}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className="mono-label">03 — Herramientas y tecnologías</span>
            <h2 className={styles.sectionTitle}>
              Stack técnico orientado a producto.
            </h2>
          </div>

          <div className={styles.toolsGrid}>
            {TOOL_GROUPS.map((group) => (
              <div key={group.index} className={styles.toolGroup}>
                <span className="mono-label">
                  {group.index} — {group.title}
                </span>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className={styles.aboutFooterCta}>
            <p className={styles.personalNote}>
              {t("page.about.animatedParagraph")}
            </p>
            <Link to="/work" className={styles.workLink}>
              <span>Explorar los 8 proyectos</span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </AnimatedPage>
  );
}
