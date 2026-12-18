import { motion } from "framer-motion";
import { SKILL_GROUPS } from "../data/skills";

export function TechStack() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <h2 className="text-2xl font-bold text-white sm:text-3xl">
        Tech <span className="text-orange-400">Stack</span>
      </h2>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {SKILL_GROUPS.map((group, idx) => (
          <motion.div
            key={group.category}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: idx * 0.06 }}
            whileHover={{ y: -3 }}
            className="rounded-2xl border border-white/10 bg-[#0d1424]/70 p-5 transition-colors hover:border-orange-500/40"
          >
            <h3 className="text-xs font-bold uppercase tracking-wider text-orange-400">
              {group.category}
            </h3>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {group.items.map((skill) => (
                <span
                  key={skill}
                  className="rounded-md bg-white/5 px-2.5 py-1 text-xs font-medium text-slate-200 transition hover:bg-orange-500/20 hover:text-orange-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
