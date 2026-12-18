import { About } from "./components/About";
import { Certificates } from "./components/Certificates";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Navbar } from "./components/Navbar";
import { Projects } from "./components/Projects";
import { TechStack } from "./components/TechStack";

export default function App() {
  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100">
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
  );
}
