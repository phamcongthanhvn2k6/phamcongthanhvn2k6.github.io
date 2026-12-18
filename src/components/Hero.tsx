import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Briefcase, GitCommitHorizontal, GraduationCap, Sparkles } from "lucide-react";
import { PROFILE } from "../data/profile";

const ROLES = [
  "Frontend & Full-stack Developer",
  "React & TypeScript Engineer",
  "Node.js & Java Builder",
];

const STATS = [
  { label: "GitHub Contributions", value: "1,385+", icon: GitCommitHorizontal },
  { label: "Experience", value: "Rikkeisoft", icon: Briefcase },
  { label: "Education", value: "PTIT · GPA 7.8", icon: GraduationCap },
];

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="relative overflow-hidden pt-14 pb-16 md:pt-20">
      {/* Subtle animated ambient glow */}
      <div className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-sky-500/15 blur-3xl" />
      <div className="pointer-events-none absolute top-20 right-1/5 h-64 w-64 rounded-full bg-indigo-500/15 blur-3xl" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 md:grid-cols-[1fr_auto]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-medium text-emerald-300">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              Open to Work · {PROFILE.location}
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              {PROFILE.name}
            </h1>

            <div className="mt-3 h-8 overflow-hidden sm:h-9">
              <AnimatePresence mode="wait">
                <motion.p
                  key={ROLES[roleIndex]}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.35 }}
                  className="bg-gradient-to-r from-sky-400 via-cyan-300 to-indigo-400 bg-clip-text text-lg font-bold text-transparent sm:text-2xl"
                >
                  {ROLES[roleIndex]}
                </motion.p>
              </AnimatePresence>
            </div>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
              Building fast, type-safe web apps with React, TypeScript &amp; Node.js.
              Focused on clean UI, real-world architecture, and production quality.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/20 transition hover:bg-sky-400"
              >
                <Sparkles className="h-4 w-4" />
                View Projects
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-5 py-2.5 text-sm font-medium text-slate-200 transition hover:border-sky-500/50 hover:text-white"
              >
                Let&apos;s Talk
              </a>
            </div>
          </motion.div>

          {/* Avatar with glow ring */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            whileHover={{ scale: 1.03 }}
            className="relative mx-auto md:mx-0"
          >
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-sky-500/50 via-indigo-500/40 to-cyan-400/50 opacity-70 blur-md" />
            <div className="relative h-52 w-52 overflow-hidden rounded-3xl border border-slate-700/80 bg-slate-900 sm:h-60 sm:w-60">
              <img
                src={PROFILE.avatarPath}
                alt={PROFILE.name}
                className="h-full w-full object-cover object-top"
              />
            </div>
          </motion.div>
        </div>

        {/* Bento Quick Stats */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-12 grid gap-3 sm:grid-cols-3"
        >
          {STATS.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="flex items-center gap-3.5 rounded-2xl border border-slate-800/90 bg-slate-900/60 px-4 py-3.5 backdrop-blur-sm transition hover:border-sky-500/40"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-500/10 text-sky-400">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white">{stat.value}</p>
                  <p className="text-xs text-slate-400">{stat.label}</p>
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
