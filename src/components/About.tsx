import { motion } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";
import { PROFILE } from "../data/profile";

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <h2 className="text-2xl font-bold text-white sm:text-3xl">
        About <span className="text-orange-400">Me</span>
      </h2>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35 }}
          className="rounded-2xl border border-white/10 bg-[#0d1424]/70 p-6 transition hover:border-orange-500/40"
        >
          <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-wider text-orange-400">
            <Briefcase className="h-4 w-4" />
            <span>Experience · {PROFILE.experience.period}</span>
          </div>
          <h3 className="mt-2 text-lg font-bold text-white">
            {PROFILE.experience.role} @ {PROFILE.experience.company}
          </h3>
          <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-slate-300">
            {PROFILE.experience.points.slice(0, 3).map((point) => (
              <li key={point} className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-400" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35, delay: 0.08 }}
          className="rounded-2xl border border-white/10 bg-[#0d1424]/70 p-6 transition hover:border-orange-500/40"
        >
          <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-wider text-orange-400">
            <GraduationCap className="h-4 w-4" />
            <span>Education · {PROFILE.education.period}</span>
          </div>
          <h3 className="mt-2 text-lg font-bold text-white">{PROFILE.education.degree}</h3>
          <p className="mt-1 text-xs font-medium text-slate-400">
            {PROFILE.education.school}
          </p>
          <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-orange-500/30 bg-orange-500/10 px-3 py-1.5 text-xs font-semibold text-orange-300">
            GPA: {PROFILE.education.gpa}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
