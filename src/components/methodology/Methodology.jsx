import { motion, useReducedMotion } from "framer-motion";
import { METHODOLOGY_PILLARS } from "../../data/about";
import styles from "./Methodology.module.scss";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

export default function Methodology() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="container">
      <div className={styles.header}>
        <span className="mono-label">02 — Metodología y criterio</span>
        <h2 className={styles.title}>
          Conectando pensamiento visual, arquitectura técnica y producto real.
        </h2>
      </div>

      <motion.div
        className={styles.hairline}
        initial={shouldReduceMotion ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
      />

      <div className={styles.grid}>
        {METHODOLOGY_PILLARS.map((pillar, index) => (
          <motion.article
            key={pillar.index}
            className={styles.pillar}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.45,
              delay: shouldReduceMotion ? 0 : index * 0.08,
              ease: EASE_EDITORIAL,
            }}
          >
            <span className={`mono-label ${styles.pillarIndex}`}>
              {pillar.index}
            </span>
            <h3 className={styles.pillarTitle}>{pillar.title}</h3>
            <p className={styles.pillarDesc}>{pillar.description}</p>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
