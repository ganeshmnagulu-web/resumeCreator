import { lazy, Suspense, useEffect, useState } from "react";
import {
  HashRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { AnimatePresence } from "framer-motion";

import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Loader from "./components/Loader.jsx";
import ScrollTop from "./components/ScrollTop.jsx";
import ProgressBar from "./components/ProgressBar.jsx";
import PageTransition from "./components/PageTransition.jsx";
import ScrollToTopOnRoute from "./utils/ScrollToTopOnRoute.jsx";
import useTheme from "./hooks/useTheme.js";

// Lazy load pages for better initial load
const Home = lazy(() => import("./pages/Home.jsx"));
const About = lazy(() => import("./pages/About.jsx"));
const Skills = lazy(() => import("./pages/Skills.jsx"));
const Projects = lazy(() => import("./pages/Projects.jsx"));
const Experience = lazy(() => import("./pages/Experience.jsx"));
const Certificates = lazy(() => import("./pages/Certificates.jsx"));
const Contact = lazy(() => import("./pages/Contact.jsx"));
const NotFound = lazy(() => import("./pages/NotFound.jsx"));

/**
 * Inner routes component so we can access useLocation for AnimatePresence.
 */
function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <PageTransition>
              <Home />
            </PageTransition>
          }
        />
        <Route
          path="/about"
          element={
            <PageTransition>
              <About />
            </PageTransition>
          }
        />
        <Route
          path="/skills"
          element={
            <PageTransition>
              <Skills />
            </PageTransition>
          }
        />
        <Route
          path="/projects"
          element={
            <PageTransition>
              <Projects />
            </PageTransition>
          }
        />
        <Route
          path="/experience"
          element={
            <PageTransition>
              <Experience />
            </PageTransition>
          }
        />
        <Route
          path="/certificates"
          element={
            <PageTransition>
              <Certificates />
            </PageTransition>
          }
        />
        <Route
          path="/contact"
          element={
            <PageTransition>
              <Contact />
            </PageTransition>
          }
        />
        <Route
          path="*"
          element={
            <PageTransition>
              <NotFound />
            </PageTransition>
          }
        />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [booting, setBooting] = useState(true);

  useEffect(() => {
    // Small artificial delay so the Loader animation completes gracefully
    const t = setTimeout(() => setBooting(false), 1100);
    return () => clearTimeout(t);
  }, []);

  if (booting) return <Loader />;

  return (
    <Router>
      <ScrollToTopOnRoute />
      <ProgressBar />
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <Suspense fallback={<Loader />}>
        <AnimatedRoutes />
      </Suspense>
      <Footer />
      <ScrollTop />
    </Router>
  );
}
