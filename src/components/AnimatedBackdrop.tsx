import { motion } from "framer-motion";

export function AnimatedBackdrop() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#070709]">
      {/* Noticeable moving & zooming abstract 3D wallpaper across the entire page */}
      <motion.div
        animate={{
          scale: [1.05, 1.22, 1.08, 1.05],
          x: [0, -35, 25, 0],
          y: [0, -24, 18, 0],
        }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0"
      >
        <img
          src="/images/hero-bg.jpg"
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover opacity-75 blur-[1.5px] saturate-150"
        />
      </motion.div>

      {/* Drifting luminous amber & indigo gradient waves for extra motion */}
      <motion.div
        animate={{
          x: ["-15%", "20%", "-15%"],
          y: ["-10%", "15%", "-10%"],
          opacity: [0.22, 0.38, 0.22],
        }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-24 -left-24 h-[460px] w-[460px] rounded-full bg-orange-500/30 blur-[120px]"
      />
      <motion.div
        animate={{
          x: ["15%", "-20%", "15%"],
          y: ["10%", "-15%", "10%"],
          opacity: [0.18, 0.34, 0.18],
        }}
        transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -right-24 -bottom-24 h-[500px] w-[500px] rounded-full bg-indigo-500/25 blur-[130px]"
      />

      {/* Subtle dark veil so text remains crisp and readable */}
      <div className="absolute inset-0 bg-[#070709]/45" />
    </div>
  );
}

