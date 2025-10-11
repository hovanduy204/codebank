import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Vision from "@/components/Vision";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import PartnersLoop from "@/components/Partners";

export default function Home() {
  return (
    <main>
      <div id="home">
        <Hero />
      </div>
      <About />
      <Projects />
      <Vision />
      <Contact />
      <PartnersLoop/>
      <Footer />
    </main>
  );
} 