import { motion } from "framer-motion";
import { DURATION, EASE } from "../utils/animations";

const achievements = [
  {
    title: "SIH 2024 Grand Finalist",
    description:
      "Selected among top teams in Smart India Hackathon 2024 for building an innovative real-world solution with impactful implementation.",
    year: "2024",
  },

  {
    title: "Infosys Springboard",
    description:
      "Selected for Infosys Springboard learning initiative focused on professional development and industry-ready technical skills.",
    year: "2026",
  },

  {
    title: "300+ LeetCode Problems",
    description:
      "Solved 300+ DSA problems covering arrays, recursion, trees, graphs, dynamic programming, and interview-focused algorithms.",
    year: "2026",
  },

  {
    title: "Frontend & MERN Projects",
    description:
      "Built multiple production-grade frontend and MERN stack projects with responsive UI, REST APIs, and scalable architecture.",
    year: "2026",
  },
];

const stats = [
  {
    value: "300+",
    label: "LeetCode Problems",
  },

  {
    value: "8.0",
    label: "CGPA in B.Tech",
  },

  {
    value: "10+",
    label: "Web Projects Completed",
  },
];

const Achievements = () => {
  return (
    <section
      id="achievements"
      className="
        py-32
        px-4
        sm:px-6
        lg:px-12
      "
    >
      <div className="max-w-7xl mx-auto">

        {/* HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: DURATION, ease: EASE }}
          viewport={{ once: false }}
          className="text-center mb-24"
        >

          <span
            className="
              text-purple-400
              text-sm
              uppercase
              tracking-[0.35em]
            "
          >
            ACHIEVEMENTS
          </span>

          <h2
            className="
              mt-5
              text-5xl
              md:text-6xl
              lg:text-7xl
              font-black
              tracking-tight
            "
          >
            Career{" "}

            <span
              className="
                text-transparent
                bg-clip-text
                bg-gradient-to-b
                from-zinc-500
                to-zinc-700
              "
            >
              Milestones
            </span>
          </h2>

          <p
            className="
              mt-6
              text-lg
              text-zinc-500
              max-w-3xl
              mx-auto
              leading-relaxed
            "
          >
            Recognition, achievements, and technical milestones throughout my
            journey in full-stack development and software engineering.
          </p>

        </motion.div>

        {/* TIMELINE */}
        <div
          className="
            relative
            grid
            md:grid-cols-2
            gap-10
          "
        >

          {/* CENTER LINE */}
          <div
            className="
              hidden
              md:block
              absolute
              left-1/2
              top-0
              -translate-x-1/2
              w-px
              h-full
              bg-gradient-to-b
              from-transparent
              via-white/10
              to-transparent
            "
          />

          {achievements.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: DURATION,
                delay: index * 0.1,
                ease: EASE,
              }}
              viewport={{ once: false }}
              className="
                group
                relative
                overflow-hidden
                rounded-[32px]
                border
                border-white/10
                bg-[#0a0a0a]
                p-8
                hover:-translate-y-1
                transition-transform
                duration-500
              "
            >

              {/* PURPLE HOVER REFLECTION */}
              <div
                className="
                  absolute
                  inset-0
                  opacity-0
                  group-hover:opacity-100
                  transition-all
                  duration-700
                  bg-gradient-to-br
                  from-purple-500/10
                  via-transparent
                  to-fuchsia-500/10
                "
              />

              {/* TIMELINE DOT */}
              <div
                className={`
                  hidden
                  md:block
                  absolute
                  top-10
                  w-5
                  h-5
                  rounded-full
                  bg-purple-400
                  shadow-[0_0_30px_rgba(192,132,252,0.9)]

                  ${index % 2 === 0
                    ? "-right-[49px]"
                    : "-left-[49px]"
                  }
                `}
              />

              <div className="relative z-10">

                {/* YEAR */}
                <div
                  className="
                    inline-flex
                    px-4
                    py-2
                    rounded-full
                    border
                    border-purple-400/20
                    bg-purple-500/5
                    text-purple-300
                    text-xs
                    uppercase
                    tracking-[0.25em]
                  "
                >
                  {item.year}
                </div>

                {/* TITLE */}
                <h3
                  className="
                    mt-6
                    text-3xl
                    font-bold
                    text-white
                    leading-tight
                  "
                >
                  {item.title}
                </h3>

                {/* DESCRIPTION */}
                <p
                  className="
                    mt-5
                    text-lg
                    leading-[1.9]
                    text-zinc-500
                  "
                >
                  {item.description}
                </p>

              </div>

            </motion.div>
          ))}

        </div>

        {/* STATS */}
        <div
          className="
            grid
            md:grid-cols-3
            gap-8
            mt-28
          "
        >

          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: DURATION, ease: EASE }}
              viewport={{ once: false }}
              className="
                group
                relative
                overflow-hidden
                rounded-[30px]
                border
                border-white/10
                bg-[#0a0a0a]
                p-10
                text-center
              "
            >

              {/* PURPLE REFLECTION */}
              <div
                className="
                  absolute
                  inset-0
                  opacity-0
                  group-hover:opacity-100
                  transition-opacity
                  duration-500
                  bg-gradient-to-br
                  from-purple-500/10
                  via-transparent
                  to-fuchsia-500/10
                "
              />

              <div className="relative z-10">

                <h3
                  className="
                    text-6xl
                    font-black
                    text-purple-400
                  "
                >
                  {stat.value}
                </h3>

                <p
                  className="
                    mt-4
                    text-xl
                    text-zinc-400
                  "
                >
                  {stat.label}
                </p>

              </div>

            </motion.div>
          ))}

        </div>

      </div>
      <div className="mt-16 h-px bg-gradient-to-r from-transparent via-purple-400/40 to-transparent" />
    </section>
  );
};

export default Achievements;