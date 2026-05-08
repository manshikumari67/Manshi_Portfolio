import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const duration = 2200;
    const interval = 20;
    const step = 100 / (duration / interval);

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next =
          prev + step + Math.random() * 2;

        if (next >= 100) {
          clearInterval(timer);

          setTimeout(() => {
            setIsExiting(true);
          }, 300);

          setTimeout(() => {
            onComplete();
          }, 900);

          return 100;
        }

        return next;
      });
    }, interval);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          className="
            fixed
            inset-0
            z-[100]
            bg-black
            flex
            flex-col
            items-center
            justify-center
            overflow-hidden
          "
          exit={{
            opacity: 0,
            y: -20,
          }}
          transition={{
            duration: 0.6,
            ease: [0.76, 0, 0.24, 1],
          }}
        >

          {/* PURPLE GLOW */}
          <div
            className="
              absolute
              w-[450px]
              h-[450px]
              bg-purple-500/10
              blur-[120px]
              rounded-full
            "
          />

          {/* GRID */}
          <div
            className="
              absolute
              inset-0
              opacity-[0.03]
              bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)]
              bg-[size:80px_80px]
            "
          />

          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.6,
              ease: [0.76, 0, 0.24, 1],
            }}
            className="text-center relative z-10"
          >

            {/* NAME */}
            <motion.h1
              className="
                text-5xl
                md:text-6xl
                lg:text-7xl
                font-black
                tracking-tight
                text-white
              "
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              Manshi
              <span className="text-purple-400">
                .
              </span>
            </motion.h1>

            {/* SUBTEXT */}
            <motion.p
              className="
                text-zinc-500
                text-xs
                tracking-[0.35em]
                uppercase
                mt-5
                mb-10
              "
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Loading Portfolio
            </motion.p>

            {/* PROGRESS BAR */}
            <div
              className="
                w-56
                h-[2px]
                bg-white/[0.08]
                rounded-full
                overflow-hidden
                mx-auto
              "
            >
              <motion.div
                className="
                  h-full
                  bg-purple-400
                  rounded-full
                "
                initial={{ width: "0%" }}
                animate={{
                  width: `${progress}%`,
                }}
                transition={{
                  ease: "linear",
                }}
              />
            </div>

            {/* PERCENT */}
            <motion.p
              className="
                text-zinc-400
                text-xs
                mt-5
                tabular-nums
              "
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              {Math.round(progress)}%
            </motion.p>

          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}