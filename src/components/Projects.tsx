import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Github, X } from "lucide-react";
import { PROJECTS, type ProjectCategory, type ProjectItem } from "../data/projects";
import { SpotlightCard } from "./SpotlightCard";

const CATEGORIES: ProjectCategory[] = ["All", "Full-stack", "Frontend", "Backend / OOP"];

function ProjectPreview({ project, indexLabel }: { project: ProjectItem; indexLabel: string }) {
  const accentMap: Record<string, string> = {
    traveleasy: "from-orange-500/25 via-rose-500/15 to-zinc-900",
    "movie-booking": "from-amber-500/20 via-orange-500/10 to-zinc-900",
    "bach-hoa-xanh": "from-emerald-500/20 via-teal-500/10 to-zinc-900",
    "personal-finance": "from-sky-500/20 via-indigo-500/10 to-zinc-900",
    "meeting-room-java": "from-rose-500/20 via-orange-500/10 to-zinc-900",
    "food-delivery": "from-amber-500/20 via-orange-500/10 to-zinc-900",
    "vocab-app": "from-violet-500/20 via-indigo-500/10 to-zinc-900",
  };

  const gradient = accentMap[project.id] ?? "from-zinc-700/20 to-zinc-900";

  return (
    <div
      className={`relative mb-5 h-32 overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br ${gradient} p-3.5`}
    >
      {/* Mini browser top dots */}
      <div className="flex items-center justify-between">
        <div className="flex gap-1.5">
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="h-2 w-2 rounded-full bg-white/25" />
        </div>
        <span className="font-mono-code text-xs font-bold text-white/50">
          {indexLabel}
        </span>
      </div>

      {/* Stylized UI skeleton */}
      <div className="mt-4 space-y-2">
        <div className="h-2.5 w-2/3 rounded bg-white/15" />
        <div className="h-2 w-1/2 rounded bg-white/10" />
        <div className="mt-3 flex gap-2">
          <div className="h-6 w-16 rounded-md bg-white/10" />
          <div className="h-6 w-16 rounded-md bg-white/10" />
        </div>
      </div>
    </div>
  );
}

export function Projects() {
  const [selected, setSelected] = useState<ProjectCategory>("All");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filtered =
    selected === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selected);

  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ duration: 0.55 }}
        className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
      >
        <div>
          <span className="font-mono-code text-xs uppercase tracking-widest text-orange-400">
            01 / Selected Work
          </span>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-4xl">
            Featured Projects
          </h2>
        </div>

        <div className="flex flex-wrap gap-1.5 rounded-xl border border-white/10 bg-zinc-950 p-1">
          {CATEGORIES.map((category) => {
            const isActive = selected === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelected(category)}
                className={`relative rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                  isActive ? "text-zinc-950" : "text-zinc-400 hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="editorialFilterPill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-lg bg-white"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>
      </motion.div>

      <motion.div layout className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((project, index) => {
            const num = String(index + 1).padStart(2, "0");
            return (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                whileHover={{ y: -4 }}
              >
                <SpotlightCard
                  onClick={() => setActiveProject(project)}
                  className="group flex h-full cursor-pointer flex-col justify-between p-5"
                >
                  <div>
                    <ProjectPreview project={project} indexLabel={num} />

                    <div className="flex items-center justify-between text-[11px] font-medium uppercase tracking-wider text-orange-400">
                      <span>{project.category}</span>
                      <span className="text-zinc-500">{project.role}</span>
                    </div>

                    <h3 className="mt-2 text-lg font-bold tracking-tight text-white transition-colors group-hover:text-orange-300">
                      {project.title}
                    </h3>

                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-zinc-400">
                      {project.summary}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.techStack.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 text-[11px] text-zinc-300"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.techStack.length > 3 && (
                        <span className="rounded-md bg-white/[0.03] px-2 py-0.5 text-[11px] text-zinc-500">
                          +{project.techStack.length - 3}
                        </span>
                      )}
                    </div>
                  </div>

                  <div
                    className="mt-6 flex items-center justify-between border-t border-white/10 pt-3.5"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {project.demoUrl ? (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-orange-400 transition hover:text-orange-300"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>Live Demo</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-200 transition hover:text-orange-400"
                      >
                        <span>Inspect Details</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    )}

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-zinc-400 transition hover:text-white"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>GitHub</span>
                    </a>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 14 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl rounded-2xl border border-white/15 bg-zinc-950 p-6 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono-code text-xs uppercase tracking-wider text-orange-400">
                    {activeProject.category} · {activeProject.role}
                  </span>
                  <h3 className="mt-1 text-xl font-bold text-white">
                    {activeProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="rounded-lg p-1.5 text-zinc-400 transition hover:bg-white/10 hover:text-white"
                  aria-label="Close modal"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                {activeProject.summary}
              </p>

              <div className="mt-5">
                <h4 className="font-mono-code text-xs uppercase tracking-wider text-zinc-500">
                  Architecture &amp; Highlights
                </h4>
                <ul className="mt-2.5 space-y-2 text-sm text-zinc-300">
                  {activeProject.highlights.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {activeProject.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs text-zinc-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-3 border-t border-white/10 pt-4">
                {activeProject.demoUrl && (
                  <a
                    href={activeProject.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-semibold text-zinc-950 transition hover:bg-orange-400"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Open Live Demo
                  </a>
                )}
                <a
                  href={activeProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.03] px-4 py-2 text-xs font-medium text-zinc-200 transition hover:border-white/30 hover:text-white"
                >
                  <Github className="h-3.5 w-3.5" />
                  View Source Code
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
