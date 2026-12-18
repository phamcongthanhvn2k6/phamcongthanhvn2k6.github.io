import { motion } from "framer-motion";
import { SKILL_GROUPS } from "../data/skills";
import { SpotlightCard } from "./SpotlightCard";

export function TechStack() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ duration: 0.55 }}
      >
        <span className="font-mono-code text-xs uppercase tracking-widest text-orange-400">
          02 / Capabilities
        </span>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-4xl">
          Tech Stack
        </h2>
      </motion.div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {SKILL_GROUPS.map((group, idx) => (
          <motion.div
            key={group.category}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.45, delay: idx * 0.08 }}
          >
            <SpotlightCard className="h-full p-5">
              <h3 className="font-mono-code text-xs font-semibold uppercase tracking-wider text-orange-400">
                {group.category}
              </h3>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs font-medium text-zinc-200 transition hover:border-orange-400/40 hover:text-orange-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
