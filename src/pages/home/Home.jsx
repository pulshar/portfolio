import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import AnimatedPage from "../../components/animatedPage/AnimatedPage";
import SEO from "../../components/SEO/SEO";
import SelectedWork from "../../components/selectedWork/SelectedWork";
import Methodology from "../../components/methodology/Methodology";
import SliderHome from "../../components/slider/SliderHome";
import Footer from "../../components/footer/Footer";
import Image from "../../components/common/image/Image";
import styles from "./Home.module.scss";

gsap.registerPlugin(ScrollTrigger);

const HERO_LINES = ["Ideas que", "toman forma", "digital."];
const EASE_MASK = [0.76, 0, 0.24, 1];
const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

export default function HomePage() {
  const shouldReduceMotion = useReducedMotion();
  const heroRef = useRef(null);
  const portraitRef = useRef(null);

  useGSAP(
    () => {
      if (shouldReduceMotion || !portraitRef.current || !heroRef.current) return;

      const mm = gsap.matchMedia();
      mm.add("(min-width: 60em) and (prefers-reduced-motion: no-preference)", () => {
        gsap.to(portraitRef.current, {
          y: -20,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: heroRef, dependencies: [shouldReduceMotion] }
  );

  return (
    <AnimatedPage>
      <SEO
        title="Álvaro Quevedo | Diseño UX/UI y Desarrollo Frontend & Full-Stack"
        description="Diseño experiencias UX/UI y desarrollo productos digitales frontend y full-stack de principio a fin, conectando pensamiento visual, tecnología y funcionalidad."
        name="Álvaro Quevedo"
        type="website"
        url="https://profile-aq.netlify.app/"
        isHome
      />

      <section ref={heroRef} className={styles.heroSection}>
        <div className="container">
          <div className={styles.heroGrid}>
            <div className={styles.heroMain}>
              <motion.span
                className="mono-label"
                initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
              >
                Álvaro Quevedo · UX/UI &amp; Desarrollo Frontend / Full-Stack
              </motion.span>

              <h1 className={styles.heroTitle}>
                {HERO_LINES.map((line, index) => (
                  <span key={line} className={styles.lineMask}>
                    <motion.span
                      className={styles.lineInner}
                      initial={shouldReduceMotion ? false : { y: "105%" }}
                      animate={{ y: "0%" }}
                      transition={{
                        duration: 0.56,
                        delay: shouldReduceMotion ? 0 : 0.06 + index * 0.08,
                        ease: EASE_MASK,
                      }}
                    >
                      {line}
                    </motion.span>
                  </span>
                ))}
              </h1>

              <motion.p
                className={styles.heroSubtitle}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.48,
                  delay: shouldReduceMotion ? 0 : 0.24,
                  ease: EASE_EDITORIAL,
                }}
              >
                Diseño experiencias UX/UI y desarrollo aplicaciones y plataformas
                web completas, desde la arquitectura de producto y la interfaz
                hasta el código frontend y backend en producción.
              </motion.p>

              <motion.div
                className={styles.heroActions}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.48,
                  delay: shouldReduceMotion ? 0 : 0.32,
                  ease: EASE_EDITORIAL,
                }}
              >
                <Link to="/work" className={styles.primaryBtn}>
                  <span>Ver proyectos</span>
                  <ArrowUpRight
                    size={17}
                    className={styles.btnArrow}
                    aria-hidden="true"
                  />
                </Link>
                <Link to="/contact" className={styles.secondaryBtn}>
                  <span>Hablemos</span>
                </Link>
              </motion.div>
            </div>

            <div ref={portraitRef} className={styles.heroVisual}>
              <motion.div
                className={styles.portraitFrame}
                initial={
                  shouldReduceMotion
                    ? false
                    : { clipPath: "inset(10% 0% 0% 0%)", opacity: 0 }
                }
                animate={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
                transition={{
                  duration: 0.65,
                  delay: shouldReduceMotion ? 0 : 0.16,
                  ease: EASE_MASK,
                }}
              >
                <Image
                  src="https://images.ctfassets.net/4uyjn751wq0h/6Z12SfyUxohx6uWqeDtVZQ/4740e02de8de0991dc3a4034c100088c/me_pic.png?fm=webp&w=580"
                  fallback="https://images.ctfassets.net/4uyjn751wq0h/6Z12SfyUxohx6uWqeDtVZQ/4740e02de8de0991dc3a4034c100088c/me_pic.png?w=580"
                  width={580}
                  height={638}
                  alt="Álvaro Quevedo"
                />
              </motion.div>
              <p className={`mono-label ${styles.portraitMeta}`}>
                Diseño de producto · Interfaces · Desarrollo end-to-end
              </p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <SelectedWork />
      </section>

      <section>
        <Methodology />
      </section>

      <SliderHome />

      <Footer />
    </AnimatedPage>
  );
}
