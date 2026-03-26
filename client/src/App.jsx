import { useEffect } from "react";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import SkillsSection from "./components/SkillsSection";
import ProjectsSection from "./components/ProjectsSection";
import ResumeSection from "./components/ResumeSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

function App() {
  // Change this to: "subtle", "balanced", or "flashy".
  const animationMode = "balanced";

  useEffect(() => {
    const delayStepByMode = {
      subtle: 45,
      balanced: 70,
      flashy: 110
    };

    document.body.dataset.motion = animationMode;

    const sections = Array.from(document.querySelectorAll(".section"));
    sections.forEach((section) => section.classList.add("reveal-section"));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        root: null,
        rootMargin: "0px 0px -12% 0px",
        threshold: 0.15
      }
    );

    sections.forEach((section, index) => {
      section.style.setProperty(
        "--reveal-delay",
        `${index * delayStepByMode[animationMode]}ms`
      );
      observer.observe(section);
    });

    return () => {
      observer.disconnect();
      delete document.body.dataset.motion;
    };
  }, [animationMode]);

  return (
    <>
      <Header />
      <main className="liquid-shell">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ResumeSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}

export default App;
