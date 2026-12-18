import { ArrowRight, Briefcase, GraduationCap, MapPin } from "lucide-react";
import { PROFILE } from "../data/profile";

export function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-4 pt-12 pb-14 sm:px-6 md:pt-16">
      <div className="grid items-center gap-10 md:grid-cols-[1fr_auto]">
        <div>
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            Available for Frontend & Full-stack Roles
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Hi, I&apos;m <span className="text-sky-400">{PROFILE.name}</span>
          </h1>
          <p className="mt-2 text-base font-medium text-slate-300 sm:text-lg">
            {PROFILE.tagline}
          </p>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
            {PROFILE.summary}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
            >
              Explore Projects
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:text-white"
            >
              Contact Me
            </a>
          </div>

          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-sky-400" />
              {PROFILE.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Briefcase className="h-3.5 w-3.5 text-sky-400" />
              {PROFILE.experience.role} @ {PROFILE.experience.company} ({PROFILE.experience.period})
            </span>
            <span className="inline-flex items-center gap-1.5">
              <GraduationCap className="h-3.5 w-3.5 text-sky-400" />
              PTIT HCMC · GPA {PROFILE.education.gpa}
            </span>
          </div>
        </div>

        <div className="mx-auto md:mx-0">
          <div className="relative h-48 w-48 overflow-hidden rounded-2xl border-2 border-slate-800 bg-slate-900 shadow-xl shadow-sky-950/30 sm:h-56 sm:w-56">
            <img
              src={PROFILE.avatarPath}
              alt={PROFILE.name}
              className="h-full w-full object-cover object-top"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

