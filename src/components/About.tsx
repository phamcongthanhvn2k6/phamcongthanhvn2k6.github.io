import { motion } from "framer-motion";
import { Briefcase, GitCommitHorizontal, GraduationCap } from "lucide-react";
import { PROFILE } from "../data/profile";
import { SpotlightCard } from "./SpotlightCard";

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ duration: 0.55 }}
        className="mb-8"
      >
        <span className="font-mono-code text-xs uppercase tracking-widest text-orange-400">
          00 / Overview
        </span>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-4xl">
          Experience &amp; Background
        </h2>
      </motion.div>

      <div className="grid gap-5 md:grid-cols-3">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="md:col-span-2"
        >
          <SpotlightCard className="h-full p-6">
            <div className="flex items-center justify-between gap-2 text-xs font-medium text-orange-400">
              <span className="inline-flex items-center gap-2 uppercase tracking-wider">
                <Briefcase className="h-4 w-4" />
                {PROFILE.experience.company}
              </span>
              <span className="font-mono-code text-zinc-400">
                {PROFILE.experience.period}
              </span>
            </div>

            <h3 className="mt-2 text-lg font-bold text-white">
              {PROFILE.experience.role}
            </h3>

            <ul className="mt-4 space-y-2 text-sm leading-relaxed text-zinc-400">
              {PROFILE.experience.points.slice(0, 3).map((point) => (
                <li key={point} className="flex gap-2.5">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-orange-400" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </SpotlightCard>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="flex flex-col gap-5"
        >
          <SpotlightCard className="p-6">
            <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-orange-400">
              <GraduationCap className="h-4 w-4" />
              <span>Education</span>
            </div>
            <h3 className="mt-2 text-base font-bold text-white">
              {PROFILE.education.degree}
            </h3>
            <p className="mt-1 text-xs text-zinc-400">PTIT HCMC · {PROFILE.education.period}</p>
            <p className="mt-3 font-mono-code text-xs font-semibold text-zinc-200">
              GPA {PROFILE.education.gpa}
            </p>
          </SpotlightCard>

          <SpotlightCard className="p-6">
            <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-orange-400">
              <GitCommitHorizontal className="h-4 w-4" />
              <span>Open Source Activity</span>
            </div>
            <p className="mt-2 text-2xl font-extrabold text-white">1,385+</p>
            <p className="text-xs text-zinc-400">
              GitHub contributions across 65+ repositories
            </p>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
}
