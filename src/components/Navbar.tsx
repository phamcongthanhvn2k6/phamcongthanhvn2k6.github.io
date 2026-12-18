import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FileDown, Github } from "lucide-react";
import { PROFILE } from "../data/profile";

export type PageId = "home" | "about" | "projects" | "credentials";

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "credentials", label: "Skills & Certs" },
];

function formatClock(date: Date) {
  return date.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

export function Navbar({ activePage, onNavigate }: NavbarProps) {
  const [time, setTime] = useState(() => formatClock(new Date()));

  useEffect(() => {
    const id = window.setInterval(() => setTime(formatClock(new Date())), 10000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#070709]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <button
          type="button"
          onClick={() => onNavigate("home")}
          className="group flex items-center gap-2.5 text-left text-sm font-bold text-white"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-orange-500/40 bg-zinc-900 font-mono-code text-xs font-extrabold text-orange-400 transition group-hover:bg-orange-500 group-hover:text-zinc-950">
            &lt;/&gt;
          </span>
          <span className="tracking-tight">{PROFILE.name}</span>
        </button>

        <nav className="hidden items-center gap-1 rounded-xl border border-white/10 bg-white/[0.03] p-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`relative rounded-lg px-3.5 py-1.5 text-xs font-medium transition ${
                  isActive ? "text-zinc-950" : "text-zinc-400 hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navbarActivePill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-lg bg-white"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <span className="hidden items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono-code text-[11px] text-zinc-400 sm:inline-flex">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-orange-400" />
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
            className="inline-flex items-center gap-1.5 rounded-lg bg-orange-500 px-3 py-1.5 text-xs font-semibold text-zinc-950 transition hover:bg-orange-400"
          >
            <FileDown className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Resume</span>
          </a>
        </div>
      </div>

      {/* Mobile page tabs */}
      <div className="flex justify-center gap-1 border-t border-white/5 px-3 py-2 md:hidden">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onNavigate(item.id)}
            className={`rounded-lg px-3 py-1 text-xs font-medium transition ${
              activePage === item.id
                ? "bg-white text-zinc-950"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
    </header>
  );
}
