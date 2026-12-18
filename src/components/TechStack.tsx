import { SKILL_GROUPS } from "../data/skills";

export function TechStack() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h2 className="text-2xl font-bold text-white sm:text-3xl">Technical Skills</h2>
      <p className="mt-1 text-sm text-slate-400">
        Core technologies and tools I use to build and ship production software.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {SKILL_GROUPS.map((group) => (
          <div
            key={group.category}
            className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5"
          >
            <h3 className="text-sm font-semibold text-sky-400">{group.category}</h3>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {group.items.map((skill) => (
                <span
                  key={skill}
                  className="rounded-md bg-slate-800/80 px-2.5 py-1 text-xs font-medium text-slate-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

