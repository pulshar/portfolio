import styles from "./header.module.scss";

import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
// import RoundedButton from "../common/roundedButton/RoundedButton";
import { useEffect, useRef, useState } from "react";
import BgOverlay from "./nav/bgOverlay/bgOverlay";
import Nav from "./nav/nav";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
// import MagneticItem from "../common/magneticItem/MagneticItem";
import useTranslations from "../../hooks/useTranslations";
import MagneticRounded from "../common/magneticItem/MagneticRounded";
// import LogoSite from "../../assets/svg/LogoSite";

import ThemeToggle from "./themeToggle/ThemeToggle";
import { useScrollContext } from "../../contexts/scrollContext";
import LetterLogo from "../../assets/svg/Letter";
import useScreenSize from "../../hooks/useScreenSize";

export default function Header() {
  const { t, i18n } = useTranslations();
  const currentLang = i18n.language.slice(0, 2);

  const { scroll } = useScrollContext();
  const navigationObject = t("navigation");
  const textos = Object.values(navigationObject).splice(1);
  const urls = Object.keys(navigationObject).splice(1);
  // const textos = Object.values(navigationObject);
  // const urls = Object.keys(navigationObject);

  const { pathname } = useLocation();
  const urlTo =
    pathname === "/"
      ? "home"
      : pathname.startsWith("/playground")
      ? "playground"
      : pathname.slice(1);

  const buttonNav = useRef(null);

  const [isActive, setIsActive] = useState(false);
  const body = document.querySelector("body");

  const { width } = useScreenSize();
  const openSideNav = () => {
    body.classList.add("noScroll", "opacity");
    if (scroll.current) {
      scroll.current.stop();
    }
    setIsActive(true);
  };
  const closeSideNav = () => {
    body.classList.remove("noScroll", "opacity");
    if (scroll.current) {
      scroll.current.start();
    }
    setIsActive(false);
  };

  useGSAP(() => {
    let mm = gsap.matchMedia();

    // add a media query. When it matches, the associated function will run
    mm.add("(max-width: 59.99em)", () => {
      gsap.set(buttonNav.current, {
        scale: 0,
        opacity: 0,
      });
      gsap.to(buttonNav.current, {
        scale: 1,
        opacity: 1,
        duration: 0.8,
        ease: "elastic.out(1,0.5)",
        delay: 0.9,
      });
    });
    mm.add("(min-width: 60em)", () => {
      gsap.registerPlugin(ScrollTrigger);
      gsap.to(buttonNav.current, {
        scrollTrigger: {
          trigger: document.documentElement,
          start: 0,
          end: window.innerHeight / 2,
          onLeave: () => {
            gsap.to(buttonNav.current, {
              scale: 1,
              opacity: 1,
              duration: 0.8,
              ease: "elastic.out(1,0.5)",
            });
          },
          onEnterBack: () => {
            gsap.to(
              buttonNav.current,
              { scale: 0, opacity: 0, duration: 0.6, ease: "back.inOut(3)" },
              setIsActive(false)
            );
          },
        },
      });
      let navLinks = gsap.utils.toArray(".anim");
      gsap.set(navLinks, {
        y: 20,
        opacity: 0,
      });
      gsap.to(navLinks, {
        y: 0,
        opacity: 1,
        delay: 0.9,
        ease: "power3",
        stagger: 0.03, // 0.1 seconds between when each ".box" element starts animating
      });
    });
    gsap.set(".animLogo", {
      y: 40,
      opacity: 0,
    });
    gsap.to(".animLogo", {
      y: 0,
      opacity: 1,
      delay: 0.8,
      ease: "power3",
    });
  });

  useEffect(() => {
    //hack firefox
    if (width >= 960) {
      gsap.to(buttonNav.current, {
        scale: 0,
        opacity: 0,
        duration: 0.6,
        delay: 0.9,
        ease: "back.inOut(3)",
      });
    }

    //
    if (isActive) closeSideNav();
  }, [pathname, width]);

  return (
    <>
      <div ref={buttonNav} className={styles.headerButtonContainer}>
        {/* <MagneticItem>
          <RoundedButton
            className={styles.buttonCircle}
            // active={isActive ? "true" : "false"}
            onClick={() => {
              isActive ? closeSideNav() : openSideNav();
            }}
          >
            <div
              className={`${styles.burger} ${
                isActive ? styles.burgerActive : ""
              }`}
            ></div>
          </RoundedButton>
        </MagneticItem> */}
        <MagneticRounded
          // bgColor="hsl(30 100% 50%)"
          className={styles.buttonCircle}
          onClick={() => {
            isActive ? closeSideNav() : openSideNav();
          }}
        >
          <div
            className={`${styles.burger} ${
              isActive ? styles.burgerActive : ""
            }`}
          ></div>
        </MagneticRounded>
      </div>
      <AnimatePresence mode="wait">
        {isActive && <Nav currentLang={currentLang} translations={t} />}
      </AnimatePresence>
      <AnimatePresence mode="wait">
        {isActive && <BgOverlay closeSideNav={closeSideNav} />}
      </AnimatePresence>
      <header className={styles.header}>
        {/* <div className={styles.logo}>
        <p className={styles.copyright}>©</p>
        <div className={styles.name}>
          <p className={styles.codeBy}>Code by</p>
          <p className={styles.firstname}>Álvaro</p>
          <p className={styles.surname}>Quevedo</p>
        </div>
      </div> */}
        {/* <Link
          to="/"
          aria-label="Link to Home Page"
          className={styles.logoWrapper}
        >
          <div className={styles.logo}>
            <LogoSite />
          </div>
        </Link> */}
        <Link
          to="/"
          aria-label="Link to Home Page"
          className={styles.logoContainer}
        >
          <div className={`animLogo ${styles.logo}`}>
            <LetterLogo />
          </div>
        </Link>
        <nav className={styles.nav}>
          <ul className={styles.list}>
            {textos.map((title, index) => {
              return (
                <li
                  key={title}
                  className={`anim ${styles.navItem} ${
                    urls[index] === urlTo ? styles.active : ""
                  }`}
                >
                  <div className={styles.wrapper}>
                    <Link to={urls[index] === "home" ? "/" : urls[index]}>
                      <span className={styles.text1}>{title}</span>
                      <span className={styles.text2} aria-hidden="true">
                        {title}
                      </span>
                    </Link>
                    {urls[index] === urlTo && (
                      <motion.span
                        layoutId="indicator"
                        transition={{
                          duration: 0.3,
                          ease: [0.17, 0.67, 0.22, 1],
                        }}
                        className={styles.indicator}
                      ></motion.span>
                    )}
                  </div>
                </li>
              );
            })}
            <li className="anim">
              <ThemeToggle />
            </li>
          </ul>
        </nav>
      </header>
    </>
  );
}
