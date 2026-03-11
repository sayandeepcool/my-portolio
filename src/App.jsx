import React, { useEffect, useState } from "react";
import "./styles/style.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import LoadingScreen from "./components/LoadingScreen";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
// import SkillsTicker from "./SkillsTicker.css";

const App = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(t);
  }, []);

  // Navbar background on scroll (throttled)
  useEffect(() => {
    let timeout = null;
    const handler = () => {
      if (timeout) return;
      timeout = setTimeout(() => {
        const header = document.querySelector("header");
        if (header) {
          header.style.background =
            window.scrollY > 100 ? "rgba(15, 23, 42, 0.98)" : "rgba(15, 23, 42, 0.95)";
        }
        timeout = null;
      }, 100);
    };
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  // Reduced motion preference
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      document.documentElement.style.setProperty("--animation-duration", "0s");
    }
    console.log("🚀 Sayandeep Roy Portfolio - Loaded successfully!");
  }, []);

  return (
    <>
      {loading && <LoadingScreen />}
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
};

export default App;