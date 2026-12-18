import { Certificates } from "./components/Certificates";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Navbar } from "./components/Navbar";
import { Projects } from "./components/Projects";
import { TechStack } from "./components/TechStack";

export default function App() {
  return (
    <div className="bg-grid-pattern min-h-screen bg-slate-950 text-slate-100">
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <TechStack />
        <Certificates />
      </main>
      <Footer />
    </div>
  );
}

