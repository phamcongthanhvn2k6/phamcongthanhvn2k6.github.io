import { useEffect, useState } from "react";
import { FileDown, Github } from "lucide-react";
import { PROFILE } from "../data/profile";

function formatClock(date: Date) {
  return date.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

export function Navbar() {
  const [time, setTime] = useState(() => formatClock(new Date()));

  useEffect(() => {
    const id = window.setInterval(() => setTime(formatClock(new Date())), 10000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-[#070709]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <a href="#" className="flex items-center gap-2 text-sm font-bold text-white">
          <span className="font-mono-code text-orange-400">&lt;/&gt;</span>
          <span className="tracking-tight">{PROFILE.name}</span>
        </a>

        <nav className="hidden items-center gap-7 text-xs font-medium tracking-wide text-zinc-400 md:flex">
          <a href="#about" className="transition hover:text-white">
            About
          </a>
          <a href="#projects" className="transition hover:text-white">
            Projects
          </a>
          <a href="#skills" className="transition hover:text-white">
            Skills
          </a>
          <a href="#certificates" className="transition hover:text-white">
            Certificates
          </a>
          <a href="#contact" className="transition hover:text-white">
            Contact
          </a>
        </nav>

        <div className="flex items-center gap-2.5">
          <span className="hidden items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono-code text-[11px] text-zinc-400 sm:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-orange-400" />
            HCM {time}
          </span>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-zinc-300 transition hover:border-white/25 hover:text-white"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.cvPath}
            download
            className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-zinc-950 transition hover:bg-orange-400"
          >
            <FileDown className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Resume</span>
          </a>
        </div>
      </div>
    </header>
  );
}
