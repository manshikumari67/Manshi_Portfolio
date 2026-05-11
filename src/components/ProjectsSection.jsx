import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { DURATION, DURATION_LONG, EASE } from "../utils/animations";
import CareerPathAI from "../image/CareerPath_AI.png";
import AquaVeda from "../image/AquaVeda.png";
import HireNext from "../image/HireNext.png";
import HireHelper from "../image/HireHelper.png";

import {
  FaGithub,
  FaExternalLinkAlt,
  FaTimes,
} from "react-icons/fa";

import {
  FiLayers,
  FiCpu,
  FiZap,
} from "react-icons/fi";

const projects = [
  {
    title: "CareerPath AI",

    shortDesc:
      "AI-powered personalized career roadmap generator with structured learning paths.",

    fullDesc:
      "Developed an AI-powered career roadmap generator using React.js and keyword-based content mapping, reducing user effort by 40% in generating structured, role-specific learning paths. Integrated YouTube Data API v3 with client-side caching for optimized educational content delivery and improved performance under traffic spikes.",

    architecture:
      "Built using React.js with reusable component architecture and scalable frontend structure optimized for responsiveness, maintainability, and performance.",

    features:
      "Integrated personalized roadmap generation, dynamic UI rendering, educational content recommendations, responsive layouts, and optimized API handling for seamless user experience.",

    extra:
      "Focused on clean architecture, reusable UI systems, scalable frontend workflows, and performance optimization for real-world deployment.",

    image: CareerPathAI,

    tech: [
      "React.js",
      "Tailwind CSS",
      "JavaScript",
      "YouTube API",
    ],

    github: "https://github.com/manshikumari67/CareerPath-AI",
    live: "https://career-path-ai-seven.vercel.app/",
  },

  {
    title: "HireHelper",

    shortDesc:
      "AI-powered interview assistant platform focused on smart preparation and user guidance.",

    fullDesc:
      "Developed HireHelper, an intelligent interview preparation platform designed to help users practice technical concepts, explore curated interview questions, and improve job readiness through interactive learning experiences. Built scalable frontend architecture with reusable React components and responsive UI systems optimized for smooth navigation and performance.",

    architecture:
      "Built using React.js with modular component architecture, reusable UI sections, optimized routing structure, and scalable frontend engineering practices.",

    features:
      "Integrated topic-wise interview preparation modules, responsive dashboards, interactive question-answer sections, reusable layouts, and optimized rendering for better user experience.",

    extra:
      "Focused on clean UI systems, scalable frontend workflows, responsive design, and immersive cinematic user experience inspired by premium developer portfolios.",

    image: HireHelper,

    tech: [
      "React.js",
      "Tailwind CSS",
      "JavaScript",
      "REST APIs",
    ],

    github: "https://github.com/manshikumari67/HireHelper-Batch3",
    live: "https://hire-helper-red.vercel.app/",
  },

  {
    title: "AquaVeda",

    shortDesc:
      "SIH 2024 finalist water conservation platform built using the MERN stack.",

    fullDesc:
      "Built and shipped AquaVeda end-to-end using the MERN stack for live water data collection and community reporting. Designed reusable React components with Tailwind CSS and implemented responsive layouts across multiple breakpoints to improve accessibility and cross-device consistency.",

    architecture:
      "Developed using the MERN stack with modular frontend architecture, responsive UI sections, reusable components, and scalable backend integration.",

    features:
      "Implemented real-time reporting workflows, interactive dashboards, responsive layouts, reusable forms, and optimized rendering for seamless cross-device usage.",

    extra:
      "Focused on accessibility, responsive experience, scalable architecture, and production-ready frontend implementation during SIH development.",

    image: AquaVeda,

    tech: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
    ],

    github: "https://github.com/manshikumari67/AquaVeda2",
    live: "https://aquaveda.vercel.app/",
  },

  {
    title: "HireNext",

    shortDesc:
      "Smart interview preparation platform with quizzes, Q&A forum, and leaderboard.",

    fullDesc:
      "Engineered a smart interview preparation platform with live Q&A forum, quiz engine, leaderboard system, and user-specific dashboards. Optimized React rendering performance using targeted bundle splitting, reducing average render time by 20% while improving user engagement through interactive learning modules.",

    architecture:
      "Designed scalable frontend architecture with reusable React components, modular routing structure, and optimized rendering strategies.",

    features:
      "Integrated quizzes, interview Q&A modules, leaderboard system, authentication flows, topic-wise dashboards, and interactive UI experiences.",

    extra:
      "Focused on immersive UI, clean state management, optimized performance, and scalable frontend engineering practices.",

    image: HireNext,

    tech: [
      "React.js",
      "Tailwind CSS",
      "REST APIs",
      "JavaScript",
    ],

    github: "https://github.com/manshikumari67/NextHire-Smart-Interview-Preparation-Platform",
    live: "https://hirenext.netlify.app/",
  },
];

const ProjectsSection = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section
      id="projects"
      className="
        relative
        py-32
        px-4
        sm:px-6
        lg:px-12
        overflow-hidden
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
              text-cyan-400
              text-sm
              uppercase
              tracking-[0.35em]
            "
          >
            Featured Projects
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
            Things I’ve{" "}

            <span
              className="
                text-transparent
                bg-clip-text
                bg-gradient-to-b
                from-zinc-500
                to-zinc-700
              "
            >
              Built
            </span>
          </h2>

        </motion.div>

        {/* PROJECTS */}
        <div className="space-y-24">

          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: DURATION, ease: EASE }}
              viewport={{ once: false }}
              className="
                grid
                lg:grid-cols-2
                gap-10
                lg:gap-14
                items-center
              "
            >

              {/* IMAGE */}
              <motion.div
                whileHover={{ y: -6 }}
                className={`
                  group
                  relative
                  overflow-hidden

                  rounded-[10px]

                  border
                  border-white/10

                  bg-white/[0.03]

                  shadow-[0_20px_80px_rgba(0,0,0,0.45)]

                  ${index % 2 === 1 ? "lg:order-2" : ""}
                `}
              >

                {/* LIGHT */}
                <div
                  className="
                    absolute
                    inset-0
                    z-10

                    opacity-0
                    group-hover:opacity-100

                    transition-opacity
                    duration-700

                    bg-gradient-to-br
                    from-cyan-500/10
                    via-transparent
                    to-purple-500/10
                  "
                />

                <img
                  src={project.image}
                  alt={project.title}
                  className="
                    w-full
                    aspect-video
                    object-center
                    transition-transform
                    duration-700

                    group-hover:scale-[1.03]
                  "
                />

              </motion.div>

              {/* CONTENT */}
              <div
                className={`
                  flex
                  flex-col
                  justify-center

                  ${index % 2 === 1 ? "lg:order-1" : ""}
                `}
              >

                <div
                  className="
                    inline-flex
                    w-fit

                    px-4
                    py-2

                    rounded-full

                    border
                    border-cyan-400/20

                    bg-cyan-500/5

                    text-cyan-300
                    text-xs

                    uppercase
                    tracking-[0.22em]
                  "
                >
                  Production Project
                </div>

                <h3
                  className="
                    mt-4

                    text-4xl
                    md:text-5xl

                    font-bold
                    text-white
                  "
                >
                  {project.title}
                </h3>

                <p
                  className="
                    mt-4

                    text-lg
                    leading-[1.8]

                    text-zinc-500

                    max-w-xl
                  "
                >
                  {project.shortDesc}
                </p>

                {/* TECH */}
                <div className="flex flex-wrap gap-3 mt-6">

                  {project.tech.map((tech) => (
                    <div
                      key={tech}
                      className="
                        group
                        relative
                        overflow-hidden

                        px-4
                        py-2.5

                        rounded-full

                        border
                        border-white/10

                        bg-black/40

                        text-sm
                        text-zinc-300

                        transition-all
                        duration-300

                        hover:border-cyan-400/20
                      "
                    >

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

                    </div>
                  ))}

                </div>

                {/* LINKS */}
                <div className="flex items-center gap-7 mt-7">

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="
                      flex
                      items-center
                      gap-2

                      text-zinc-300
                      hover:text-cyan-400

                      transition-all
                      duration-300
                    "
                  >
                    <FaGithub />
                    GitHub
                  </a>

                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="
                      flex
                      items-center
                      gap-2

                      text-zinc-300
                      hover:text-cyan-400

                      transition-all
                      duration-300
                    "
                  >
                    <FaExternalLinkAlt />
                    Live
                  </a>

                  <button
                    onClick={() => setSelectedProject(project)}
                    className="
                      text-sm
                      text-cyan-400

                      hover:text-white

                      transition-all
                      duration-300
                    "
                  >
                    Learn More →
                  </button>

                </div>

              </div>

            </motion.div>
          ))}

        </div>

      </div>

      {/* MODAL */}
      <AnimatePresence>

        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: DURATION, ease: EASE }}
            className="
              fixed
              inset-0
              z-[100]

              bg-black/80
              backdrop-blur-md

              flex
              items-center
              justify-center

              p-6
            "
          >

            <motion.div
              initial={{ y: 20, opacity: 0, scale: 0.99 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 20, opacity: 0, scale: 0.995 }}
              transition={{ duration: DURATION, ease: EASE }}
              className="
                relative
                mt-28

                w-full
                max-w-4xl
                max-h-[90vh]

                overflow-y-auto

                rounded-[10px]

                border
                border-white/10

                bg-[#070707]

                shadow-[0_30px_120px_rgba(0,0,0,0.8)]
              "
            >

              {/* MODAL LIGHT */}
              <div
                className="
                  absolute
                  inset-0

                  bg-gradient-to-br
                  from-cyan-500/10
                  via-transparent
                  to-purple-500/10

                  blur-3xl
                "
              />

              {/* CLOSE */}
              <button
                onClick={() => setSelectedProject(null)}
                className="
                  absolute
                  top-6
                  right-6
                  z-50

                  w-12
                  h-12

                  rounded-full

                  border
                  border-white/10

                  bg-black/40

                  flex
                  items-center
                  justify-center

                  text-zinc-400
                  hover:text-white
                "
              >
                <FaTimes />
              </button>

              <div className="relative z-10">

                {/* IMAGE */}
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="
                    w-full
                    h-[220px]
                    sm:h-[280px]
                    md:h-[350px]
                    object-cover
                  "
                />

                {/* CONTENT */}
                <div className="p-6 sm:p-8 lg:p-14">

                  <h2
                    className="
                      text-5xl
                      md:text-6xl
                      font-bold
                      text-white
                    "
                  >
                    {selectedProject.title}
                  </h2>

                  <p
                    className="
                      mt-6

                      text-xl
                      leading-relaxed

                      text-zinc-500

                      max-w-4xl
                    "
                  >
                    {selectedProject.fullDesc}
                  </p>

                  {/* GRID */}
                  <div
                    className="
                      mt-16

                      grid
                      grid-cols-1
                      lg:grid-cols-2
                      gap-10
                    "
                  >

                    {/* LEFT */}
                    <div className="space-y-10">

                      {/* ARCHITECTURE */}
                      <div className="flex gap-5">

                        <div
                          className="
                            w-16
                            h-16

                            rounded-2xl

                            border
                            border-cyan-400/20

                            bg-cyan-500/5

                            flex
                            items-center
                            justify-center

                            text-cyan-400
                            text-3xl
                          "
                        >
                          <FiLayers />
                        </div>

                        <div>

                          <h3
                            className="
                              text-2xl
                              font-semibold
                              text-white
                            "
                          >
                            Architecture
                          </h3>

                          <p
                            className="
                              mt-3

                              text-lg
                              leading-relaxed

                              text-zinc-500
                            "
                          >
                            {selectedProject.architecture}
                          </p>

                        </div>

                      </div>

                      {/* FEATURES */}
                      <div className="flex gap-5">

                        <div
                          className="
                            w-16
                            h-16

                            rounded-2xl

                            border
                            border-cyan-400/20

                            bg-cyan-500/5

                            flex
                            items-center
                            justify-center

                            text-cyan-400
                            text-3xl
                          "
                        >
                          <FiCpu />
                        </div>

                        <div>

                          <h3
                            className="
                              text-2xl
                              font-semibold
                              text-white
                            "
                          >
                            Key Features
                          </h3>

                          <p
                            className="
                              mt-3

                              text-lg
                              leading-relaxed

                              text-zinc-500
                            "
                          >
                            {selectedProject.features}
                          </p>

                        </div>

                      </div>

                    </div>

                    {/* RIGHT */}
                    <div
                      className="
                        group
                        relative
                        overflow-hidden

                        rounded-[32px]

                        border
                        border-white/10

                        bg-white/[0.03]

                        p-10
                      "
                    >

                      {/* LIGHT */}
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

                      <div className="relative z-10">

                        <div className="flex items-center gap-4">

                          <div className="text-cyan-400 text-2xl">
                            <FiZap />
                          </div>

                          <h3
                            className="
                              text-3xl
                              font-semibold
                              text-white
                            "
                          >
                            Tech Stack
                          </h3>

                        </div>

                        {/* TECH */}
                        <div className="flex flex-wrap gap-4 mt-8">

                          {selectedProject.tech.map((tech) => (
                            <div
                              key={tech}
                              className="
                                px-5
                                py-3

                                rounded-full

                                border
                                border-white/10

                                bg-black/40

                                text-sm
                                text-zinc-300
                              "
                            >
                              {tech}
                            </div>
                          ))}

                        </div>

                        {/* EXTRA */}
                        <div
                          className="
                            mt-10
                            pt-10

                            border-t
                            border-white/10
                          "
                        >

                          <p
                            className="
                              text-lg
                              leading-relaxed

                              text-zinc-500
                              italic
                            "
                          >
                            {selectedProject.extra}
                          </p>

                        </div>

                      </div>

                    </div>

                  </div>

                  {/* BUTTONS */}
                  <div className="flex flex-col sm:flex-row gap-3 mt-14 items-stretch">

                    <a
                      href={selectedProject.live}
                      target="_blank"
                      rel="noreferrer"
                      className="
                        w-full
                        sm:flex-1

                        flex
                        items-center
                        justify-center
                        gap-3

                        py-4

                        rounded-2xl

                        bg-white
                        text-black

                        text-lg
                        font-medium
                      "
                    >
                      Visit Deployed Link
                      <FaExternalLinkAlt />
                    </a>

                    <button
                      onClick={() => setSelectedProject(null)}
                      className="
                        w-full
                        sm:w-auto

                        px-8

                        rounded-2xl

                        border
                        border-white/10

                        text-white
                      "
                    >
                      Close
                    </button>

                  </div>

                </div>

              </div>

            </motion.div>

          </motion.div>
        )}

      </AnimatePresence>
      <div className="mt-16 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
    </section>
  );
};

export default ProjectsSection;