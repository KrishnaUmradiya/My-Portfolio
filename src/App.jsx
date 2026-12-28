import { useCallback, useEffect, useState } from "react";

import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import Toast from "./components/Toast/Toast";

import Hero from "./sections/Hero/Hero";
import About from "./sections/About/About";
import Skills from "./sections/Skills/Skills";
import Projects from "./sections/Projects/Projects";
import Experience from "./sections/Experience/Experience";
import Contact from "./sections/Contact/Contact";

import useScrollReveal from "./hooks/useScrollReveal";
import useSpotlight from "./hooks/useSpotlight";

export default function App() {
  const [toast, setToast] = useState({
    message: "",
    visible: false,
  });

  useScrollReveal();
  useSpotlight();

  const showToast = useCallback((message) => {
    setToast({ message, visible: true });
  }, []);

  useEffect(() => {
    if (!toast.visible) return undefined;

    const timer = window.setTimeout(() => {
      setToast((current) => ({
        ...current,
        visible: false,
      }));
    }, 2800);

    return () => window.clearTimeout(timer);
  }, [toast]);

  return (
    <>
      <div className="ambient-glow" aria-hidden="true">
        <span />
        <span />
      </div>

      <Header />

      <main className="main-content">
        <Hero onToast={showToast} />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact onToast={showToast} />
      </main>

      <Footer />

      <Toast message={toast.message} visible={toast.visible} />
    </>
  );
}
