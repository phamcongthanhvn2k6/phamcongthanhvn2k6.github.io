import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Database,
  Music,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Terminal,
  User,
  Volume2,
} from "lucide-react";
import { PROFILE } from "../data/profile";

const ROLES = [
  "Full Stack Software Engineer",
  "React & TypeScript Developer",
  "Node.js & Java Builder",
];

const ORBIT_BADGES = [
  { label: "React 19", color: "text-sky-600" },
  { label: "TypeScript", color: "text-blue-600" },
  { label: "MySQL", color: "text-orange-500" },
  { label: "Node.js", color: "text-emerald-600" },
  { label: "Java", color: "text-red-500" },
];

const TRACKS = [
  { title: "Focus Flow", artist: "Ambient Synth", freqs: [220, 277.18, 329.63] },
  { title: "Deep Work", artist: "Minimal Pad", freqs: [196, 246.94, 293.66] },
];

export function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [badgeIdx, setBadgeIdx] = useState(0);

  // Mini ambient player state
  const [playing, setPlaying] = useState(false);
  const [trackIdx, setTrackIdx] = useState(0);
  const [progress, setProgress] = useState(24);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscNodesRef = useRef<OscillatorNode[]>([]);

  // Typewriter effect
  useEffect(() => {
    const current = ROLES[roleIdx];
    const speed = deleting ? 38 : 68;

    const timer = window.setTimeout(() => {
      if (!deleting && displayed.length < current.length) {
        setDisplayed(current.slice(0, displayed.length + 1));
      } else if (!deleting && displayed.length === current.length) {
        window.setTimeout(() => setDeleting(true), 1400);
      } else if (deleting && displayed.length > 0) {
        setDisplayed(current.slice(0, displayed.length - 1));
      } else {
        setDeleting(false);
        setRoleIdx((prev) => (prev + 1) % ROLES.length);
      }
    }, speed);

    return () => window.clearTimeout(timer);
  }, [displayed, deleting, roleIdx]);

  // Rotate floating tech badge on avatar ring
  useEffect(() => {
    const id = window.setInterval(() => {
      setBadgeIdx((prev) => (prev + 1) % ORBIT_BADGES.length);
    }, 2600);
    return () => window.clearInterval(id);
  }, []);

  // Progress bar ticker when playing
  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [playing]);

  const stopAudio = () => {
    oscNodesRef.current.forEach((osc) => {
      try {
        osc.stop();
        osc.disconnect();
      } catch {
        // ignore
      }
    });
    oscNodesRef.current = [];
  };

  const startAmbientChord = (freqs: number[]) => {
    stopAudio();
    const Ctx = window.AudioContext;
    if (!Ctx) return;
    if (!audioCtxRef.current) {
      audioCtxRef.current = new Ctx();
    }
    const ctx = audioCtxRef.current;
    if (ctx.state === "suspended") {
      void ctx.resume();
    }

    const masterGain = ctx.createGain();
    masterGain.gain.value = 0.035;
    masterGain.connect(ctx.destination);

    oscNodesRef.current = freqs.map((f) => {
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.value = f;
      osc.connect(masterGain);
      osc.start();
      return osc;
    });
  };

  const togglePlay = () => {
    if (playing) {
      stopAudio();
      setPlaying(false);
    } else {
      startAmbientChord(TRACKS[trackIdx].freqs);
      setPlaying(true);
    }
  };

  const switchTrack = (dir: 1 | -1) => {
    const next = (trackIdx + dir + TRACKS.length) % TRACKS.length;
    setTrackIdx(next);
    setProgress(0);
    if (playing) {
      startAmbientChord(TRACKS[next].freqs);
    }
  };

  useEffect(() => () => stopAudio(), []);

  const activeBadge = ORBIT_BADGES[badgeIdx];
  const activeTrack = TRACKS[trackIdx];

  return (
    <section className="relative flex min-h-[calc(100vh-60px)] flex-col justify-between overflow-hidden bg-[#090d16] pt-14 pb-8 md:pt-20">
      {/* Unique Tech Grid + Animated Radial Spotlight Backdrop */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      <motion.div
        animate={{ scale: [1, 1.12, 1], opacity: [0.18, 0.28, 0.18] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-28 -left-20 h-96 w-96 rounded-full bg-orange-500/25 blur-[120px]"
      />
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.15, 0.25, 0.15] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="pointer-events-none absolute right-0 bottom-10 h-96 w-96 rounded-full bg-indigo-500/20 blur-[130px]"
      />
      {/* Subtle bottom fade into next section */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#090d16] to-transparent" />

      {/* Main Hero Content */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-12 md:grid-cols-[1.15fr_0.85fr]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <div className="mb-4 inline-flex items-center gap-2.5 rounded-full border border-orange-500/30 bg-orange-500/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-orange-400 uppercase">
              <Terminal className="h-3.5 w-3.5" />
              <span>Software Engineering Portfolio</span>
            </div>

            <p className="text-xl font-bold text-slate-200 sm:text-2xl">
              Hello, I&apos;m
            </p>
            <h1 className="mt-1 text-4xl font-extrabold tracking-tight text-orange-400 sm:text-6xl">
              {PROFILE.name}
            </h1>

            {/* Typewriter line */}
            <div className="mt-4 flex h-8 items-center font-mono-code text-base text-slate-200 sm:text-xl">
              <span>{displayed}</span>
              <span className="ml-0.5 inline-block h-5 w-[2px] animate-pulse bg-orange-400" />
            </div>

            <p className="mt-4 max-w-lg text-sm leading-relaxed text-slate-400 sm:text-base">
              IT undergraduate at PTIT HCMC &amp; Developer at Rikkeisoft with
              1,385+ GitHub contributions, crafting clean React, TypeScript &amp;
              Node.js applications.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-lg bg-orange-500 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-orange-500/20 transition hover:bg-orange-400"
              >
                <span>View Portfolio</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href="#about"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-slate-200 backdrop-blur-sm transition hover:border-orange-500/50 hover:text-white"
              >
                <span>About Me</span>
                <User className="h-4 w-4 text-slate-400" />
              </a>
            </div>
          </motion.div>

          {/* Right: Circular Avatar with Orbital Rings & Floating Tech Pill */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="relative mx-auto flex h-72 w-72 items-center justify-center sm:h-84 sm:w-84"
          >
            {/* Outer dashed rotating orbit */}
            <div className="animate-spin-slow absolute inset-0 rounded-full border border-dashed border-orange-400/25">
              <span className="absolute top-1/2 -right-1.5 h-3 w-3 -translate-y-1/2 rounded-full bg-orange-400 shadow-[0_0_12px_#fb923c]" />
            </div>

            {/* Inner subtle counter-rotating ring */}
            <div className="animate-spin-reverse-slow absolute inset-4 rounded-full border border-white/10" />

            {/* Floating tech badge */}
            <div className="absolute top-4 left-2 z-20 sm:top-5 sm:left-0">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeBadge.label}
                  initial={{ opacity: 0, y: 6, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="flex items-center gap-1.5 rounded-xl bg-white px-3 py-1.5 text-xs font-bold text-slate-900 shadow-xl"
                >
                  <Database className={`h-3.5 w-3.5 ${activeBadge.color}`} />
                  <span>{activeBadge.label}</span>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Glowing orange circular avatar */}
            <div className="relative h-56 w-56 overflow-hidden rounded-full border-2 border-orange-400/80 shadow-[0_0_45px_rgba(249,115,22,0.22)] sm:h-64 sm:w-64">
              <img
                src={PROFILE.avatarPath}
                alt={PROFILE.name}
                className="h-full w-full object-cover object-top"
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Mini Ambient Player */}
      <div className="relative z-10 mx-auto mt-10 w-full max-w-md px-4">
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#0d1424]/85 px-4 py-2.5 shadow-2xl backdrop-blur-md">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-orange-500/30 to-indigo-500/30 text-orange-400">
              <Music className="h-4 w-4" />
            </div>
            <div>
              <p className="text-xs font-semibold text-white">{activeTrack.title}</p>
              <p className="text-[10px] text-slate-400">{activeTrack.artist}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => switchTrack(-1)}
              aria-label="Previous track"
              className="p-1 text-slate-400 transition hover:text-white"
            >
              <SkipBack className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={togglePlay}
              aria-label={playing ? "Pause ambient sound" : "Play ambient sound"}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-500 text-slate-950 transition hover:bg-orange-400"
            >
              {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="ml-0.5 h-3.5 w-3.5" />}
            </button>
            <button
              type="button"
              onClick={() => switchTrack(1)}
              aria-label="Next track"
              className="p-1 text-slate-400 transition hover:text-white"
            >
              <SkipForward className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="hidden items-center gap-2 sm:flex">
            <div className="h-1 w-16 overflow-hidden rounded-full bg-slate-700">
              <div
                className="h-full bg-orange-400 transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
            <Volume2 className="h-3.5 w-3.5 text-slate-400" />
          </div>
        </div>
      </div>
    </section>
  );
}
