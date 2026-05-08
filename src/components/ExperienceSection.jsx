import { motion } from "framer-motion";

const experiences = [
  {
    role: "Full Stack Developer Trainee",
    company: "Infosys Springboard",
    duration: "Feb 2026 – Apr 2026",
    status: "Internship",

    description:
      "Built and deployed a full-stack task management platform using React.js, Node.js, and Express.js. Integrated secure REST APIs with JWT authentication, improved task handling efficiency by 30%, and optimized frontend performance with faster page load times.",

    tech: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT Auth",
      "REST APIs",
      "Vercel",
      "Agile",
    ],
  },

  {
    role: "Bachelor of Technology in IT",
    company: "Bengal College of Engineering & Technology",
    duration: "2022 – 2026",
    status: "Education",

    description:
      "Final Year B.Tech IT student with strong foundations in Full-Stack Development, Data Structures & Algorithms, DBMS, REST APIs, and scalable MERN applications focused on solving real-world problems.",

    tech: [
      "MERN Stack",
      "DSA",
      "DBMS",
      "REST APIs",
      "Agile Methodology",
      "System Design",
    ],
  },
];

const ExperienceSection = () => {
  return (
    <section
      id="experience"
      className="
        relative
        py-32
        px-4
        sm:px-6
        lg:px-12
        overflow-hidden
      "
    >

      <div className="max-w-7xl mx-auto relative z-10">

        {/* HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: false }}
        >

          <span
            className="
              text-cyan-400
              text-sm
              uppercase
              tracking-[0.35em]
            "
          >
            Professional Journey
          </span>

          <h2
            className="
              mt-5
              text-5xl
              md:text-6xl
              lg:text-7xl
              font-black
              tracking-tight
              leading-none
            "
          >
            Experience &{" "}

            <span
              className="
                text-transparent
                bg-clip-text
                bg-gradient-to-b
                from-zinc-500
                to-zinc-700
              "
            >
              Education
            </span>
          </h2>

        </motion.div>

        {/* TIMELINE */}
        <div className="relative mt-24">

          {/* LINE */}
          <div
            className="
              absolute
              left-4
              top-0
              bottom-0

              w-[2px]

              bg-gradient-to-b
              from-cyan-400/50
              via-white/10
              to-transparent
            "
          />

          <div className="space-y-16">

            {experiences.map((item, index) => (
              <motion.div
                key={index}
                initial={{
                  opacity: 0,
                  y: 60,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.2,
                }}
                viewport={{ once: false }}
                className="
                  relative
                  pl-6
                  sm:pl-10
                  md:pl-16
                "
              >

                {/* TIMELINE DOT */}
                <div
                  className="
                    absolute
                    left-0
                    top-8

                    w-8
                    h-8

                    rounded-full

                    border
                    border-cyan-400/30

                    bg-black

                    flex
                    items-center
                    justify-center

                    shadow-[0_0_25px_rgba(34,211,238,0.4)]
                  "
                >

                  <div
                    className="
                      w-3
                      h-3

                      rounded-full

                      bg-cyan-400

                      animate-pulse
                    "
                  />

                </div>

                {/* CARD */}
                <motion.div
                  whileHover={{
                    y: -6,
                  }}
                  className="
                    group
                    relative
                    overflow-hidden

                    rounded-[36px]

                    border
                    border-white/10

                    bg-white/[0.03]
                    backdrop-blur-2xl

                    p-10

                    transition-all
                    duration-500

                    shadow-[0_20px_80px_rgba(0,0,0,0.45)]

                    hover:border-cyan-400/20
                  "
                >

                  {/* DIV LIGHTING */}
                  <div
                    className="
                      absolute
                      inset-0

                      opacity-0
                      group-hover:opacity-100

                      transition-all
                      duration-700

                      bg-gradient-to-br
                      from-cyan-500/10
                      via-transparent
                      to-purple-500/10

                      blur-2xl
                    "
                  />

                  {/* TOP LIGHT */}
                  <div
                    className="
                      absolute
                      top-0
                      left-0

                      w-full
                      h-[1px]

                      bg-gradient-to-r
                      from-transparent
                      via-cyan-400/50
                      to-transparent
                    "
                  />

                  {/* STATUS */}
                  <div
                    className="
                      relative
                      z-10

                      inline-flex
                      items-center

                      px-4
                      py-2

                      rounded-full

                      border
                      border-cyan-400/20

                      bg-cyan-500/5

                      text-xs
                      uppercase
                      tracking-[0.25em]

                      text-cyan-300
                    "
                  >
                    {item.status}
                  </div>

                  {/* CONTENT */}
                  <div className="relative z-10 mt-8">

                    <div
                      className="
                        flex
                        flex-col
                        md:flex-row
                        md:items-center
                        md:justify-between
                        gap-4
                      "
                    >

                      <div>

                        <h3
                          className="
                            text-3xl
                            font-bold
                            text-white
                          "
                        >
                          {item.role}
                        </h3>

                        <p
                          className="
                            mt-2
                            text-xl
                            text-zinc-400
                          "
                        >
                          {item.company}
                        </p>

                      </div>

                      <div
                        className="
                          px-5
                          py-3

                          rounded-full

                          border
                          border-white/10

                          bg-black/40

                          text-sm
                          text-zinc-400
                        "
                      >
                        {item.duration}
                      </div>

                    </div>

                    {/* DESCRIPTION */}
                    <p
                      className="
                        mt-8

                        text-lg
                        leading-relaxed

                        text-zinc-500

                        max-w-4xl
                      "
                    >
                      {item.description}
                    </p>

                    {/* TECH STACK */}
                    <div className="flex flex-wrap gap-4 mt-10">

                      {item.tech.map((tech, i) => (
                        <motion.div
                          key={i}
                          whileHover={{
                            scale: 1.05,
                          }}
                          className="
                            group
                            relative
                            overflow-hidden

                            px-5
                            py-3

                            rounded-full

                            border
                            border-white/10

                            bg-black/40

                            text-sm
                            text-zinc-300

                            hover:border-cyan-400/20

                            transition-all
                            duration-300
                          "
                        >

                          {/* TECH LIGHT */}
                          <div
                            className="
                              absolute
                              inset-0

                              opacity-0
                              group-hover:opacity-100

                              transition-all
                              duration-500

                              bg-gradient-to-r
                              from-cyan-500/10
                              to-purple-500/10

                              blur-xl
                            "
                          />

                          <span className="relative z-10">
                            {tech}
                          </span>

                        </motion.div>
                      ))}

                    </div>

                  </div>

                </motion.div>

              </motion.div>
            ))}

          </div>

        </div>

      </div>
      <div className="mt-16 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
    </section>
  );
};

export default ExperienceSection;