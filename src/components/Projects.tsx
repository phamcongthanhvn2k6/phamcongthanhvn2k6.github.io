import { useState } from "react";
import { ExternalLink, Github, Star } from "lucide-react";
import { PROJECTS, type ProjectCategory } from "../data/projects";

const CATEGORIES: ProjectCategory[] = ["All", "Full-stack", "Frontend", "Backend / OOP"];

export function Projects() {
  const [selected, setSelected] = useState<ProjectCategory>("All");

  const filtered =
    selected === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selected);

  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h2 className="text-2xl font-bold text-white sm:text-3xl">Featured Projects</h2>
          <p className="mt-1 text-sm text-slate-400">
            Selected real-world applications showcasing full-stack architecture, UI/UX, and QA.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelected(category)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                selected === category
                  ? "bg-sky-500 text-slate-950"
                  : "border border-slate-800 bg-slate-900 text-slate-300 hover:border-slate-600"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {filtered.map((project) => (
          <article
            key={project.id}
            className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/60 p-6 transition hover:border-sky-500/40"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-sky-400">
                    {project.category} · {project.role}
                  </span>
                  <h3 className="mt-1 text-lg font-bold text-white">{project.title}</h3>
                </div>
                {project.featured && (
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-medium text-amber-300">
                    <Star className="h-3 w-3 fill-amber-300" />
                    Featured
                  </span>
                )}
              </div>

              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                {project.summary}
              </p>

              <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-slate-400">
                {project.highlights.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-sky-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-slate-800 bg-slate-950 px-2 py-0.5 text-[11px] font-medium text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-800/80 pt-4">
              {project.demoUrl ? (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-sky-500 px-3.5 py-2 text-xs font-semibold text-slate-950 transition hover:bg-sky-400"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Live Demo
                </a>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-xs font-medium text-slate-500">
                  Demo URL pending deploy
                </span>
              )}

              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:border-slate-500 hover:text-white"
              >
                <Github className="h-3.5 w-3.5" />
                Source Code
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

