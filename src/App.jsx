import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Services from "./components/Services";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

// Scrolls to the section that matches the URL ("/skills" -> id="skills")
function ScrollToSection() {
  const { pathname, key } = useLocation();

  useEffect(() => {
    const id = pathname.slice(1);
    const el = id ? document.getElementById(id) : null;
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [pathname, key]);

  return null;
}

export default function App() {
  return (
    <>
      <ScrollToSection />
      <Nav />
      <main>
        <Hero />
        <Skills />
        <Projects />
        <Services />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
