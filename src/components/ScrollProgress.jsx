import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  // Smooth the raw progress using a damped spring to avoid jitter
  const smooth = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 40,
    mass: 0.25,
  });

  return (
    <motion.div
      className="
        fixed
        top-0
        left-0
        right-0

        h-[2px]
        z-[90]

        origin-left

        bg-gradient-to-r
        from-purple-500
        via-white
        to-purple-400

        shadow-[0_0_20px_rgba(168,85,247,0.6)]
      "
      style={{
        scaleX: smooth,
        transformOrigin: "0 0",
        willChange: "transform, opacity",
      }}
    />
  );
}