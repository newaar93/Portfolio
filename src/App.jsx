import { useEffect } from "react";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Services from "./components/Services";

// Scroll to a section by its id ("home" or "top" means the very top)
const goTo = (id, smooth = true) => {
  const behavior = smooth ? "smooth" : "auto";
  if (id === "home" || id === "top" || id === "") {
    window.scrollTo({ top: 0, behavior });
    return;
  }
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior });
};

// The top-level component. It's just a layout made of
// smaller components — each section is its own file.
export default function App() {
  useEffect(() => {
    // 1. Clicking any "#section" link
    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href").slice(1);
      if (!id) return;
      e.preventDefault();
      goTo(id);
      history.pushState(null, "", id === "top" ? "/home" : "/" + id);
    };

    // 2. Browser back/forward buttons
    const onPop = () => goTo(location.pathname.slice(1));

    document.addEventListener("click", onClick);
    window.addEventListener("popstate", onPop);

    // 3. Someone opens /services directly
    const first = location.pathname.slice(1);
    if (first) setTimeout(() => goTo(first, false), 100);

    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("popstate", onPop);
    };
  }, []);

  return (
    <>
      {/* subtle violet glow at the top of the page */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,0.12),transparent_60%)]"
      />
      <Nav />
      <main>
        <Hero />
        <Services />
        <Projects />
        <Skills />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
