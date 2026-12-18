import { motion } from "framer-motion";
import { ArrowDown, FileDown, Github, MapPin } from "lucide-react";
import { PROFILE } from "../data/profile";

export function Hero() {
  return (
    <section className="relative flex min-h-[calc(100vh-64px)] flex-col items-center justify-center overflow-hidden px-4 py-16 text-center sm:px-6">
      {/* Animated blurred background image (Ken Burns slow-pan) */}
      <motion.div
        animate={{
          scale: [1.06, 1.15, 1.06],
          x: [0, -18, 12, 0],
          y: [0, -10, 8, 0],
        }}
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute inset-0"
      >
        <img
          src="/images/hero-bg.jpg"
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover opacity-55 blur-[3px] saturate-125"
        />
      </motion.div>

      {/* Editorial dark vignette & radial aura */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#070709]/70 via-[#070709]/45 to-[#070709]" />
      <div className="pointer-events-none absolute top-0 left-1/2 h-[420px] w-[680px] -translate-x-1/2 rounded-full bg-gradient-to-b from-orange-500/15 via-amber-500/5 to-transparent blur-3xl" />

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center">
        {/* Centered Avatar */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative mb-6"
        >
          <div className="absolute -inset-1.5 rounded-full bg-gradient-to-tr from-orange-500/60 via-amber-400/30 to-white/20 opacity-75 blur-md" />
          <div className="relative h-32 w-32 overflow-hidden rounded-full border-2 border-white/20 bg-zinc-900 shadow-2xl sm:h-40 sm:w-40">
            <img
              src={PROFILE.avatarPath}
              alt={PROFILE.name}
              className="h-full w-full object-cover object-top"
            />
          </div>
          <span className="absolute right-1 bottom-1 flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-zinc-950/90 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-300 shadow-lg">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            Available
          </span>
        </motion.div>

        {/* Location & Role Pill */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1 text-xs font-medium text-zinc-300"
        >
          <MapPin className="h-3.5 w-3.5 text-orange-400" />
          <span>{PROFILE.location}</span>
          <span className="text-zinc-600">·</span>
          <span className="text-orange-300">Rikkeisoft Developer</span>
        </motion.div>

        {/* Editorial Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl"
        >
          {PROFILE.name}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-3 bg-gradient-to-r from-zinc-200 via-orange-300 to-zinc-400 bg-clip-text text-lg font-semibold text-transparent sm:text-2xl"
        >
          Crafting Scalable Web Products &amp; Clean Interfaces
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base"
        >
          IT undergraduate at PTIT HCMC with 1,385+ GitHub contributions.
          Specialized in React, TypeScript, Node.js, and Java enterprise systems.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-orange-400"
          >
            <span>Explore Projects</span>
            <ArrowDown className="h-4 w-4" />
          </a>

          <a
            href={PROFILE.cvPath}
            download
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-orange-400/50 hover:text-white"
          >
            <FileDown className="h-4 w-4 text-orange-400" />
            <span>Download CV</span>
          </a>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-zinc-300 transition hover:border-white/30 hover:text-white"
          >
            <Github className="h-4 w-4" />
            <span>GitHub</span>
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 6, 0] }}
        transition={{
          opacity: { delay: 0.9, duration: 0.5 },
          y: { duration: 2, repeat: Infinity, ease: "easeInOut" },
        }}
        className="mt-14 inline-flex flex-col items-center gap-1 text-[11px] font-medium tracking-widest text-zinc-500 uppercase hover:text-zinc-300"
      >
        <span>Scroll</span>
        <ArrowDown className="h-3.5 w-3.5" />
      </motion.a>
    </section>
  );
}
