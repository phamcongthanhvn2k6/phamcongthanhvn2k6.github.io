import { Github, Mail, Phone } from "lucide-react";
import { PROFILE } from "../data/profile";

export function Footer() {
  return (
    <footer id="contact" className="border-t border-white/10 bg-[#090d16] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6">
        <div>
          <h2 className="text-lg font-bold text-white">
            Let&apos;s <span className="text-orange-400">Connect</span>
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            Open to Frontend, Full-stack, and Software Engineering opportunities.
          </p>
        </div>

        <div className="flex flex-wrap gap-4 text-xs text-slate-300">
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-1.5 transition hover:text-orange-400"
          >
            <Mail className="h-4 w-4 text-orange-400" />
            {PROFILE.email}
          </a>
          <a
            href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
            className="inline-flex items-center gap-1.5 transition hover:text-orange-400"
          >
            <Phone className="h-4 w-4 text-orange-400" />
            {PROFILE.phone}
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 transition hover:text-orange-400"
          >
            <Github className="h-4 w-4 text-orange-400" />
            GitHub
          </a>
        </div>
      </div>
      <div className="mx-auto mt-6 max-w-6xl px-4 text-xs text-slate-500 sm:px-6">
        &copy; {new Date().getFullYear()} {PROFILE.name}. Built with React, TypeScript &amp; Tailwind CSS.
      </div>
    </footer>
  );
}
