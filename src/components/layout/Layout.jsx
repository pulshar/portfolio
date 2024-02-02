import { Routes, Route, useLocation } from "react-router-dom";
import SmoothScroll from "../smoothScroll/SmoothScroll";

import Header from "../header/header";
import AboutPage from "../../pages/about/About";
import HomePage from "../../pages/home/Home";
import NotFoundPage from "../../pages/notFound/NotFound";

import { AnimatePresence } from "framer-motion";
import ContactPage from "../../pages/contact/Contact";
import Footer from "../footer/Footer";

export default function Layout() {
  const location = useLocation();

  return (
    <SmoothScroll>
      <Header />
      <main>
        <AnimatePresence mode="wait" initial="false">
          <Routes location={location} key={location.pathname}>
            <Route index element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </AnimatePresence>
        {location.pathname !== "/contact" && <Footer />}
      </main>
    </SmoothScroll>
  );
}
