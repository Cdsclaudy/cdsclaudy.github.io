/**
 * app/page.tsx — Root page (Server Component)
 *
 * Assembles all sections in scroll order. The Navbar is sticky at the top;
 * each section has a matching id for in-page anchor navigation.
 */
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      {/* Sticky navigation bar */}
      <Navbar />

      {/* Main content — each section id matches navbar links */}
      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
