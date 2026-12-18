import { Code2, FileDown, Github } from "lucide-react";
import { PROFILE } from "../data/profile";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <a
          href="#"
          className="flex items-center gap-2 text-sm font-bold tracking-wide text-white"
        >
          <Code2 className="h-5 w-5 text-sky-400" />
          <span>PHAM CONG THANH</span>
        </a>

        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-300 md:flex">
          <a href="#projects" className="transition hover:text-sky-400">
            Projects
          </a>
          <a href="#skills" className="transition hover:text-sky-400">
            Skills
          </a>
          <a href="#certificates" className="transition hover:text-sky-400">
            Certificates
          </a>
          <a href="#contact" className="transition hover:text-sky-400">
            Contact
          </a>
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-slate-500 hover:text-white"
          >
            <Github className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">GitHub</span>
          </a>
          <a
            href={PROFILE.cvPath}
            download
            className="inline-flex items-center gap-1.5 rounded-lg bg-sky-500 px-3 py-1.5 text-xs font-semibold text-slate-950 transition hover:bg-sky-400"
          >
            <FileDown className="h-3.5 w-3.5" />
            <span>Download CV</span>
          </a>
        </div>
      </div>
    </header>
  );
}

