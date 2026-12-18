import { motion } from "framer-motion";
import { ArrowRight, FileDown, Github, MapPin } from "lucide-react";
import { PROFILE } from "../data/profile";
import type { PageId } from "./Navbar";

interface HeroProps {
  onNavigate?: (page: PageId) => void;
}

export function Hero({ onNavigate }: HeroProps) {
  return (
    <section className="relative flex min-h-[calc(100vh-64px)] flex-col items-center justify-center overflow-hidden px-4 py-14 text-center sm:px-6">
      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center">
        {/* Larger Centered Avatar */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative mb-7"
        >
          <div className="absolute -inset-2 rounded-full bg-gradient-to-tr from-orange-500/70 via-amber-400/40 to-white/25 opacity-80 blur-lg" />
          <div className="relative h-48 w-48 overflow-hidden rounded-full border-2 border-white/25 bg-zinc-900 shadow-2xl sm:h-60 sm:w-60">
            <img
              src={PROFILE.avatarPath}
              alt={PROFILE.name}
              className="h-full w-full object-cover object-top"
            />
          </div>
          <span className="absolute right-3 bottom-3 flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-zinc-950/90 px-3 py-1 text-xs font-semibold text-emerald-300 shadow-lg">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            Available
          </span>
        </motion.div>

        {/* Location & Role Pill */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-zinc-950/60 px-3.5 py-1 text-xs font-medium text-zinc-200 backdrop-blur-md"
        >
          <MapPin className="h-3.5 w-3.5 text-orange-400" />
          <span>{PROFILE.location}</span>
          <span className="text-zinc-600">·</span>
          <span className="text-orange-300">Rikkeisoft Developer</span>
        </motion.div>

        {/* Editorial Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.55, delay: 0.15 }}
          className="text-4xl font-extrabold tracking-tight text-white drop-shadow sm:text-6xl lg:text-7xl"
        >
          {PROFILE.name}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.55, delay: 0.25 }}
          className="mt-3 bg-gradient-to-r from-zinc-100 via-orange-300 to-zinc-300 bg-clip-text text-lg font-semibold text-transparent sm:text-2xl"
        >
          Crafting Scalable Web Products &amp; Clean Interfaces
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.55, delay: 0.35 }}
          className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-base"
        >
          IT undergraduate at PTIT HCMC with 1,385+ GitHub contributions.
          Specialized in React, TypeScript, Node.js, and Java enterprise systems.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.55, delay: 0.45 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <button
            type="button"
            onClick={() => onNavigate?.("projects")}
            className="group inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-zinc-950 shadow-lg transition hover:bg-orange-400"
          >
            <span>Explore Projects</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>

          <a
            href={PROFILE.cvPath}
            download
            className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-zinc-950/60 px-5 py-2.5 text-sm font-medium text-zinc-200 backdrop-blur-md transition hover:border-orange-400/50 hover:text-white"
          >
            <FileDown className="h-4 w-4 text-orange-400" />
            <span>Download CV</span>
          </a>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-zinc-950/60 px-4 py-2.5 text-sm font-medium text-zinc-200 backdrop-blur-md transition hover:border-white/40 hover:text-white"
          >
            <Github className="h-4 w-4" />
            <span>GitHub</span>
          </a>
        </motion.div>
      </div>

      {/* Quick page jump indicator */}
      <motion.button
        type="button"
        onClick={() => onNavigate?.("about")}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 6, 0] }}
        transition={{
          opacity: { delay: 0.8, duration: 0.5 },
          y: { duration: 2, repeat: Infinity, ease: "easeInOut" },
        }}
        className="relative z-10 mt-12 inline-flex flex-col items-center gap-1 text-[11px] font-medium tracking-widest text-zinc-400 uppercase hover:text-orange-400"
      >
        <span>About Me</span>
        <ArrowRight className="h-3.5 w-3.5" />
      </motion.button>
    </section>
  );
}
