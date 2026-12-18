import { AnimatedBackdrop } from "./components/AnimatedBackdrop";
import { About } from "./components/About";
import { Certificates } from "./components/Certificates";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Navbar } from "./components/Navbar";
import { Projects } from "./components/Projects";
import { TechStack } from "./components/TechStack";

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#070709] text-zinc-100">
      <AnimatedBackdrop />
      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Projects />
          <TechStack />
          <Certificates />
        </main>
        <Footer />
      </div>
    </div>
  );
}
