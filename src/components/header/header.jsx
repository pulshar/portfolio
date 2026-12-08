import styles from "./header.module.scss";

import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import BgOverlay from "./nav/bgOverlay/bgOverlay";
import Nav from "./nav/nav";
import MagneticRounded from "../common/magneticItem/MagneticRounded";
import ThemeToggle from "./themeToggle/ThemeToggle";
import { useScrollContext } from "../../contexts/scrollContext";
import LetterLogo from "../../assets/svg/Letter";
import useScreenSize from "../../hooks/useScreenSize";
import { NAVIGATION_ITEMS } from "../../data/navigation";

export default function Header() {
  const { scroll } = useScrollContext();
  const { pathname } = useLocation();
  const { width } = useScreenSize();
  const { scrollY } = useScroll();

  const [isActive, setIsActive] = useState(false);
  const [showFloatingBtn, setShowFloatingBtn] = useState(() => width < 960);

  const path = pathname.startsWith("/playground")
    ? "/playground"
    : pathname.startsWith("/work")
    ? "/work"
    : pathname;

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (width >= 960) {
      const shouldShow = latest > window.innerHeight * 0.45;
      if (shouldShow !== showFloatingBtn) {
        setShowFloatingBtn(shouldShow);
        if (!shouldShow && isActive) {
          closeSideNav();
        }
      }
    }
  });

  useEffect(() => {
    if (width < 960) {
      setShowFloatingBtn(true);
    } else {
      setShowFloatingBtn(window.scrollY > window.innerHeight * 0.45);
    }
  }, [width]);

  const openSideNav = useCallback(() => {
    document.body.classList.add("noScroll", "opacity");
    if (scroll.current) {
      scroll.current.stop();
    }
    setIsActive(true);
  }, [scroll]);

  const closeSideNav = useCallback(() => {
    document.body.classList.remove("noScroll", "opacity");
    if (scroll.current) {
      scroll.current.start();
    }
    setIsActive(false);
  }, [scroll]);

  useEffect(() => {
    setIsActive((prev) => {
      if (prev) {
        document.body.classList.remove("noScroll", "opacity");
        if (scroll.current) {
          scroll.current.start();
        }
      }
      return false;
    });
  }, [pathname, scroll]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape" && isActive) {
        closeSideNav();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isActive, closeSideNav]);

  return (
    <>
      <motion.div
        className={styles.headerButtonContainer}
        initial={false}
        animate={
          showFloatingBtn || isActive
            ? { scale: 1, opacity: 1, pointerEvents: "auto" }
            : { scale: 0, opacity: 0, pointerEvents: "none" }
        }
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <MagneticRounded
          className={styles.buttonCircle}
          isSticky
          onClick={() => {
            isActive ? closeSideNav() : openSideNav();
          }}
        >
          <button
            type="button"
            aria-label={isActive ? "Cerrar menú de navegación" : "Abrir menú de navegación"}
            aria-expanded={isActive}
            style={{
              background: "transparent",
              border: "none",
              width: "100%",
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
            }}
          >
            <div
              className={`${styles.burger} ${
                isActive ? styles.burgerActive : ""
              }`}
            />
          </button>
        </MagneticRounded>
      </motion.div>

      <AnimatePresence mode="wait">
        {isActive && <Nav currentLang="es" navItems={NAVIGATION_ITEMS} />}
      </AnimatePresence>
      <AnimatePresence mode="wait">
        {isActive && <BgOverlay closeSideNav={closeSideNav} />}
      </AnimatePresence>

      <header className={styles.header}>
        <Link
          to="/"
          aria-label="Ir a la página de inicio"
          className={styles.logoContainer}
        >
          <motion.div
            className={styles.logo}
            initial={{ y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <LetterLogo />
          </motion.div>
        </Link>

        <nav className={styles.nav} aria-label="Navegación principal">
          <ul className={styles.list}>
            {NAVIGATION_ITEMS.slice(1).map((item) => (
              <li
                key={item.id}
                className={`${styles.navItem} ${
                  item.url === path ? styles.active : ""
                }`}
              >
                <div className={styles.wrapper}>
                  <Link to={item.url}>
                    <span className={styles.text1}>{item.name}</span>
                    <span className={styles.text2} aria-hidden="true">
                      {item.name}
                    </span>
                  </Link>
                  {item.url === path && (
                    <motion.span
                      layoutId="indicator"
                      transition={{
                        duration: 0.3,
                        ease: [0.17, 0.67, 0.22, 1],
                      }}
                      className={styles.indicator}
                    />
                  )}
                </div>
              </li>
            ))}
            <li>
              <ThemeToggle />
            </li>
          </ul>
        </nav>
      </header>
    </>
  );
}
