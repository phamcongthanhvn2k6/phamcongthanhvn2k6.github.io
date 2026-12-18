import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { AnimatedBackdrop } from "./components/AnimatedBackdrop";
import { About } from "./components/About";
import { Certificates } from "./components/Certificates";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Navbar, type PageId } from "./components/Navbar";
import { PageLoader } from "./components/PageLoader";
import { Projects } from "./components/Projects";
import { TechStack } from "./components/TechStack";

const PAGE_LABELS: Record<PageId, string> = {
  home: "Loading Home...",
  about: "Loading Background...",
  projects: "Loading Projects...",
  credentials: "Loading Skills & Certs...",
};

export default function App() {
  const [activePage, setActivePage] = useState<PageId>("home");
  const [isLoading, setIsLoading] = useState(true);
  const [loaderText, setLoaderText] = useState("Pham Cong Thanh");

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 24 });

  // Initial splash loader
  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 750);
    return () => window.clearTimeout(timer);
  }, []);

  const handleNavigate = (page: PageId) => {
    if (page === activePage) return;
    setLoaderText(PAGE_LABELS[page]);
    setIsLoading(true);
    window.setTimeout(() => {
      setActivePage(page);
      window.scrollTo({ top: 0, behavior: "instant" });
      setIsLoading(false);
    }, 360);
  };

  return (
    <div className="relative min-h-screen bg-[#070709] text-zinc-100">
      <AnimatedBackdrop />

      {/* Top scroll progress bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 right-0 left-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-orange-500 via-amber-400 to-orange-500"
      />

      <AnimatePresence>
        {isLoading && <PageLoader label={loaderText} />}
      </AnimatePresence>

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar activePage={activePage} onNavigate={handleNavigate} />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePage}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            >
              {activePage === "home" && (
                <>
                  <Hero onNavigate={handleNavigate} />
                  <About />
                  <Projects />
                  <TechStack />
                  <Certificates />
                </>
              )}
              {activePage === "about" && <About />}
              {activePage === "projects" && <Projects />}
              {activePage === "credentials" && (
                <>
                  <TechStack />
                  <Certificates />
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer />
      </div>
    </div>
  );
}
