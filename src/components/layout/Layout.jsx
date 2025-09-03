import { Routes, Route, useLocation } from "react-router-dom";
import { lazy } from "react";

import { useEffect } from "react";
import ReactGA from "react-ga4";

import { AnimatePresence } from "framer-motion";
import useScreenSize from "../../hooks/useScreenSize";
import ScrollContextProvider from "../../contexts/scrollContext";
import NetworkStatus from "../networkStatus/NetworkStatus";
import { HelmetProvider } from "react-helmet-async";

//pages
// import Header from "../header/header";
// import HomePage from "../../pages/home/Home";
// import AboutPage from "../../pages/about/About";
// import ExperiencePage from "../../pages/experience/Experience";
// import PlaygroundPage from "../../pages/playground/Playground";
// import ExercisesList from "../../pages/playground/components/ExercisesList";
// import ExerciseView from "../../pages/playground/components/ExerciseView";
// import ContactPage from "../../pages/contact/Contact";
// import NotFoundPage from "../../pages/notFound/NotFound";

const Header = lazy(() => import("../header/header"));
const HomePage = lazy(() => import("../../pages/home/Home"));
const AboutPage = lazy(() => import("../../pages/about/About"));
const ExperiencePage = lazy(() => import("../../pages/experience/Experience"));
const PlaygroundPage = lazy(() => import("../../pages/playground/Playground"));
const LinksPage = lazy(() => import("../../pages/links/Links"));
const ExercisesList = lazy(() =>
  import("../../pages/playground/components/ExercisesList")
);
const ExerciseView = lazy(() =>
  import("../../pages/playground/components/ExerciseView")
);
const ContactPage = lazy(() => import("../../pages/contact/Contact"));
const NotFoundPage = lazy(() => import("../../pages/notFound/NotFound"));

const TRACKING_ID = "G-0QYYELBNSE";
ReactGA.initialize(TRACKING_ID);

export default function Layout() {
  const location = useLocation();

  if (history.scrollRestoration) {
    history.scrollRestoration = "manual";
  }
  const { width } = useScreenSize();

  useEffect(() => {
    const vh = window.innerHeight * 0.01;
    // Then we set the value in the --vh custom property to the root of the document
    document.documentElement.style.setProperty("--vh", `${vh}px`);
  }, [location.pathname, width]);

  useEffect(() => {
    // Send pageview with a custom path
    ReactGA.send({
      hitType: "pageview",
      page: location.pathname,
    });
  }, [location.pathname]);

  return (
    <HelmetProvider>
      <ScrollContextProvider>
        <NetworkStatus />
        <Header />
        <main id="main">
          <AnimatePresence mode="wait" initial="false">
            <Routes location={location} key={location.pathname}>
              <Route index element={<HomePage />} />
              <Route path="about" element={<AboutPage />} />
              <Route path="experience" element={<ExperiencePage />} />
              <Route path="contact" element={<ContactPage />} />
              <Route path="links" element={<LinksPage />} />
              <Route path="playground" element={<PlaygroundPage />}>
                <Route index element={<ExercisesList />} />
                <Route path=":itemId" element={<ExerciseView />} />
              </Route>

              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </AnimatePresence>
          {/* {location.pathname !== "/contact" && <Footer />} */}
          {/* <Footer /> */}
        </main>
      </ScrollContextProvider>
    </HelmetProvider>
  );
}
