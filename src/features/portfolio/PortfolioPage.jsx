import { useEffect, useState } from "react";
import { portfolioData } from "./data/portfolioData";
import { theme } from "./theme/theme";
import Navbar from "../../layouts/Navbar";
import Footer from "../../layouts/Footer";
import Hero from "./components/Hero";
import About from "./components/About";
import Stats from "./components/Stats";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";

export default function PortfolioPage() {
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(true);
  const t = dark ? theme.dark : theme.light;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id) => document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="portfolio-page" style={{ 
      background: t.pageBg, 
      color: t.text,
      "--text": t.text,
      "--text-muted": t.textMuted,
      "--text-sub": t.textSub,
      "--pill-border": t.pillBorder,
      "--accent": t.accent,
      "--section-label": t.sectionLabel,
      "--accent-bg": t.accent + "1A",
      "--btn-bg": t.themeBtnBg,
      "--btn-border": t.themeBtnBorder
    }}>
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <Navbar t={t} dark={dark} setDark={setDark} scrolled={scrolled} go={go} />
      <main>
        <Hero data={portfolioData} t={t} go={go} />
        <About data={portfolioData} t={t} />
        <Stats data={portfolioData} t={t} />
        <Skills data={portfolioData} t={t} />
        <Projects data={portfolioData} t={t} />
        <Education data={portfolioData} t={t} />
        <Certifications data={portfolioData} t={t} />
        <Contact data={portfolioData} t={t} />
      </main>
      <Footer t={t} dark={dark} />
    </div>
  );
}
