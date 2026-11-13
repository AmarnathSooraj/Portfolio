import About from "@/components/About";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Github from "@/components/Github";
import Hero from "@/components/Hero";
import Now from "@/components/Now";
import Projects from "@/components/Projects";
import ScrollProgress from "@/components/ScrollProgress";
import SiteHeader from "@/components/SiteHeader";
import Skills from "@/components/Skills";
import Statement from "@/components/Statement";
import Ticker from "@/components/Ticker";

export default function Home() {
  return (
    <main className="relative min-h-screen w-full max-w-full overflow-x-clip bg-paper">
      <ScrollProgress />
      <SiteHeader />
      <Hero />
      <Ticker />
      <About />
      <Now />
      <Skills />
      <Statement />
      <Projects />
      <Experience />
      <Github />
      <Contact />
      <Footer />
    </main>
  );
}
