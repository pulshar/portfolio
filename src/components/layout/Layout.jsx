import { Routes, Route, useLocation } from "react-router-dom";
// import { lazy } from "react";

// const Header = lazy(() => import("../header/header"));
// const HomePage = lazy(() => import("../../pages/home/Home"));
// const AboutPage = lazy(() => import("../../pages/about/About"));
// const ContactPage = lazy(() => import("../../pages/contact/Contact"));
// const NotFoundPage = lazy(() => import("../../pages/notFound/NotFound"));

import { useEffect, useRef } from "react";

import Header from "../header/header";
import HomePage from "../../pages/home/Home";
import AboutPage from "../../pages/about/About";
import ExperiencePage from "../../pages/experience/Experience";
import ContactPage from "../../pages/contact/Contact";
import NotFoundPage from "../../pages/notFound/NotFound";

import { AnimatePresence } from "framer-motion";
import useScreenSize from "../../hooks/useScreenSize";

export default function Layout() {
  const location = useLocation();

  if (history.scrollRestoration) {
    history.scrollRestoration = "manual";
  }
  const scrollRef = useRef(null);
  const { width } = useScreenSize();

  useEffect(() => {
    (async () => {
      const LocomotiveScroll = (await import("locomotive-scroll")).default;
      scrollRef.current = new LocomotiveScroll({
        autoStart: false,
        lenisOptions: {
          lerp: 0.2,
        },
      });

      setTimeout(() => {
        scrollRef.current.start();
      }, 1000);
    })();
    // cleanup phase
    return () => {
      if (scrollRef.current) scrollRef.current.destroy();
    };
  }, []);

  useEffect(() => {
    const vh = window.innerHeight * 0.01;
    // Then we set the value in the --vh custom property to the root of the document
    document.documentElement.style.setProperty("--vh", `${vh}px`);
  }, [location.pathname, width]);

  return (
    <>
      <Header scroll={scrollRef} />
      <main>
        <AnimatePresence mode="wait" initial="false">
          <Routes location={location} key={location.pathname}>
            <Route index element={<HomePage scroll={scrollRef} />} />
            <Route path="/about" element={<AboutPage scroll={scrollRef} />} />
            <Route
              path="/experience"
              element={<ExperiencePage scroll={scrollRef} />}
            />
            <Route
              path="/contact"
              element={<ContactPage scroll={scrollRef} />}
            />
            <Route path="*" element={<NotFoundPage scroll={scrollRef} />} />
          </Routes>
        </AnimatePresence>
        {/* {location.pathname !== "/contact" && <Footer />} */}
        {/* <Footer /> */}
      </main>
    </>
  );
}
