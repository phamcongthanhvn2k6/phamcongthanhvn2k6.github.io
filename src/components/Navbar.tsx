import { useEffect, useState } from "react";
import { FileDown, Github } from "lucide-react";
import { PROFILE } from "../data/profile";

function formatClock(date: Date) {
  return date.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
}

export function Navbar() {
  const [time, setTime] = useState(() => formatClock(new Date()));

  useEffect(() => {
    const id = window.setInterval(() => setTime(formatClock(new Date())), 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-[#090d16]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <a href="#" className="flex items-center gap-2 text-sm font-bold text-white">
          <span className="font-mono-code text-base font-extrabold text-orange-400">
            &lt;/&gt;
          </span>
          <span>{PROFILE.name}</span>
        </a>

        <nav className="hidden items-center gap-7 text-sm font-medium text-slate-300 md:flex">
          <a
            href="#"
            className="border-b-2 border-orange-500 pb-0.5 text-white transition"
          >
            Home
          </a>
          <a href="#about" className="transition hover:text-orange-400">
            About
          </a>
          <a href="#projects" className="transition hover:text-orange-400">
            Projects
          </a>
          <a href="#certificates" className="transition hover:text-orange-400">
            Certificates
          </a>
        </nav>

        <div className="flex items-center gap-3">
          {/* Live clock pill */}
          <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-mono-code text-slate-300 sm:inline-flex">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-orange-400" />
            <span>{time}</span>
          </div>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub Profile"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition hover:border-orange-500/50 hover:text-orange-400"
          >
            <Github className="h-4 w-4" />
          </a>

          <a
            href={PROFILE.cvPath}
            download
            className="inline-flex items-center gap-1.5 rounded-lg bg-orange-500 px-3 py-1.5 text-xs font-semibold text-slate-950 transition hover:bg-orange-400"
          >
            <FileDown className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Download CV</span>
          </a>
        </div>
      </div>
    </header>
  );
}
