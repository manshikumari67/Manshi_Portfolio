import { motion } from "framer-motion";
import { DURATION, EASE } from "../utils/animations";

const AboutSection = () => {
  return (
    <section
      id="about"
      className="
        relative
        py-32
        px-4
        sm:px-6
        lg:px-12
        overflow-hidden
      "
    >

      {/* BACKGROUND GLOW */}
      <motion.div
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.25, 0.4, 0.25],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          absolute
          top-20
          left-1/2
          -translate-x-1/2

          w-[420px]
          h-[420px]
          sm:w-[600px]
          sm:h-[600px]
          md:w-[700px]
          md:h-[700px]

          bg-white/[0.03]
          blur-[140px]
          rounded-full

          pointer-events-none
        "
      />

      <div
        className="
          max-w-7xl
          mx-auto
          grid
          lg:grid-cols-2
          gap-12
          items-start
          relative
          z-10
        "
      >

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: DURATION, ease: EASE }}
          viewport={{ once: false }}
        >

          {/* SMALL TAG */}
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: false }}
            className="
              text-white/70
              text-sm
              uppercase
              tracking-[0.3em]
            "
          >
            Profile
          </motion.span>

          {/* HEADING */}
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: DURATION, ease: EASE }}
            viewport={{ once: false }}
            className="
              mt-5
              text-5xl
              md:text-6xl
              lg:text-7xl
              font-black
              leading-none
              tracking-tight
            "
          >
            About{" "}

            <span
              className="
                text-transparent
                bg-clip-text
                bg-gradient-to-b
                from-zinc-500
                to-zinc-700
              "
            >
              Me
            </span>
          </motion.h2>

          {/* DESCRIPTION */}
          <div className="mt-10 space-y-8 max-w-3xl">

            <motion.p
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: DURATION, ease: EASE }}
              viewport={{ once: false }}
              className="
                text-lg
                md:text-xl
                text-zinc-400
                leading-relaxed
              "
            >
              Full-Stack Developer with MERN expertise,
              strong in DSA, REST APIs, and scalable systems.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: DURATION, ease: EASE }}
              viewport={{ once: false }}
              className="
                text-lg
                md:text-xl
                text-zinc-500
                leading-relaxed
              "
            >
              I specialize in crafting end-to-end web
              solutions that combine clean architecture
              with exceptional user experiences. From
              database design to pixel-perfect interfaces,
              I deliver production-grade applications that
              solve real problems.
            </motion.p>

          </div>
        </motion.div>

        {/* RIGHT STATS */}
        <div
          className="
            grid
            grid-cols-1
            sm:grid-cols-2
            gap-6
          "
        >

          {[
            {
              number: "3+",
              label: "Years Learning & Building",
            },
            {
              number: "10+",
              label: "Projects Built",
            },
            {
              number: "300+",
              label: "DSA Problems Solved",
            },
            {
              number: "3+",
              label: "Major Projects",
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15, duration: DURATION, ease: EASE }}
              whileHover={{ y: -6, scale: 1.015 }}
              viewport={{ once: false }}
              className="
                relative
                overflow-hidden

                rounded-[32px]

                border
                border-white/10

                bg-white/[0.03]
                backdrop-blur-2xl

                p-6
                sm:p-8

                min-h-[160px]
                sm:min-h-[200px]

                transition-transform
                duration-500

                shadow-[0_20px_80px_rgba(0,0,0,0.5)]
              "
            >

              {/* CARD LIGHT */}
              <motion.div
                animate={{
                  opacity: [0.2, 0.6, 0.2],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="
                  absolute
                  top-0
                  left-0

                  w-full
                  h-[1px]

                  bg-gradient-to-r
                  from-transparent
                  via-white/40
                  to-transparent
                "
              />

              {/* LABEL */}
              <p
                className="
                  text-xs
                  uppercase
                  tracking-[0.3em]
                  text-zinc-600
                "
              >
                {item.label}
              </p>

              {/* NUMBER */}
              <motion.h3
                initial={{ opacity: 0, scale: 0.7 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{
                  delay: index * 0.2,
                  duration: 0.6,
                }}
                viewport={{ once: false }}
                className="
                  mt-10
                  text-6xl
                  font-black
                  text-white
                "
              >
                {item.number}
              </motion.h3>

            </motion.div>
          ))}

        </div>

      </div>
      <div className="mt-16 h-px bg-gradient-to-r from-transparent via-purple-400/40 to-transparent" />
    </section>
  );
};

export default AboutSection;