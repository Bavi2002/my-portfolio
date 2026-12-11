import Cursor      from "@/components/Cursor";
import Navbar      from "@/components/Navbar";
import Hero        from "@/components/sections/Hero";
import Ticker      from "@/components/sections/Ticker";
import Experience  from "@/components/sections/Experience";
import Skills      from "@/components/sections/Skills";
import SaaSProducts from "@/components/sections/SaaSProducts";
import Projects    from "@/components/sections/Projects";
import About       from "@/components/sections/About";
import Services    from "@/components/sections/Services";
import Contact     from "@/components/sections/Contact";
import Footer      from "@/components/sections/Footer";
import ScrollReveal from "@/components/ScrollReveal";

export default function Home() {
  return (
    <>
      <div id="noise" aria-hidden />
      <Cursor />
      <ScrollReveal />
      <Navbar />
      <main>
        <Hero />
        <Ticker />
        <Experience />
        <Skills />
        <SaaSProducts />
        <Projects />
        <About />
        <Services />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
