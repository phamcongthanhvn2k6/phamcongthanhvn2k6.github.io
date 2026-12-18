import { motion } from "framer-motion";

interface PageLoaderProps {
  label?: string;
}

export function PageLoader({ label = "Loading..." }: PageLoaderProps) {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: "easeInOut" }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#070709]/95 backdrop-blur-xl"
    >
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="flex flex-col items-center"
      >
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-orange-500/40 bg-zinc-900 shadow-[0_0_35px_rgba(249,115,22,0.3)]">
          <span className="font-mono-code text-2xl font-extrabold text-orange-400">
            &lt;/&gt;
          </span>
        </div>

        <p className="mt-4 font-mono-code text-xs tracking-[0.25em] text-zinc-400 uppercase">
          {label}
        </p>

        <div className="mt-3 h-1 w-44 overflow-hidden rounded-full bg-zinc-800">
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: "100%" }}
            transition={{ duration: 0.8, repeat: Infinity, ease: "easeInOut" }}
            className="h-full w-1/2 rounded-full bg-gradient-to-r from-transparent via-orange-400 to-transparent"
          />
        </div>
      </motion.div>
    </motion.div>
  );
}

