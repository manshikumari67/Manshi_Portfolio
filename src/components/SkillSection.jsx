import { motion } from "framer-motion";
import { DURATION, EASE } from "../utils/animations";

import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaJava,
  FaGitAlt,
  FaGithub,
  FaFigma,
} from "react-icons/fa";

import {
  SiExpress,
  SiMongodb,
  SiTailwindcss,
  SiPostman,
  SiVercel,
  SiNetlify,
  SiRender,
  SiJest,
  SiMysql,
} from "react-icons/si";

import { VscVscode } from "react-icons/vsc";

const skills = [
  {
    title: "Languages",
    items: [
      {
        icon: <FaJs />,
        name: "JavaScript",
        color: "text-yellow-400",
      },
      {
        icon: <FaJava />,
        name: "Java",
        color: "text-orange-400",
      },
      {
        icon: <SiMysql />,
        name: "SQL",
        color: "text-blue-400",
      },
    ],
  },

  {
    title: "Frontend",
    items: [
      {
        icon: <FaReact />,
        name: "React.js",
        color: "text-cyan-400",
      },
      {
        icon: <SiTailwindcss />,
        name: "Tailwind CSS",
        color: "text-sky-400",
      },
      {
        icon: <FaHtml5 />,
        name: "HTML5",
        color: "text-orange-500",
      },
      {
        icon: <FaCss3Alt />,
        name: "CSS3",
        color: "text-blue-500",
      },
      {
        icon: <FaFigma />,
        name: "Figma",
        color: "text-pink-400",
      },
    ],
  },

  {
    title: "Backend",
    items: [
      {
        icon: <FaNodeJs />,
        name: "Node.js",
        color: "text-green-400",
      },
      {
        icon: <SiExpress />,
        name: "Express.js",
        color: "text-zinc-300",
      },
    ],
  },

  {
    title: "Database",
    items: [
      {
        icon: <SiMongodb />,
        name: "MongoDB",
        color: "text-green-500",
      },
    ],
  },

  {
    title: "Tools & Platforms",
    items: [
      {
        icon: <FaGitAlt />,
        name: "Git",
        color: "text-orange-400",
      },
      {
        icon: <FaGithub />,
        name: "GitHub",
        color: "text-white",
      },
      {
        icon: <VscVscode />,
        name: "VS Code",
        color: "text-blue-400",
      },
      {
        icon: <SiPostman />,
        name: "Postman",
        color: "text-orange-500",
      },
      {
        icon: <SiVercel />,
        name: "Vercel",
        color: "text-white",
      },
      {
        icon: <SiNetlify />,
        name: "Netlify",
        color: "text-cyan-400",
      },
      {
        icon: <SiRender />,
        name: "Render",
        color: "text-purple-400",
      },
    ],
  },

  {
    title: "Testing & QA",
    items: [
      {
        icon: <SiJest />,
        name: "Jest",
        color: "text-red-400",
      },
      {
        icon: <SiPostman />,
        name: "API Testing",
        color: "text-orange-500",
      },
    ],
  },
];

const coreConcepts = [
  "Data Structures & Algorithms",
  "OOP",
  "DBMS",
  "REST APIs",
  "SDLC",
  "Agile Methodology",
];

const SkillCard = ({ icon, name, color, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{
      duration: DURATION,
      delay: index * 0.05,
      ease: EASE,
    }}
    viewport={{ once: false }}
    whileHover={{
      y: -6,
      scale: 1.02,
    }}
    className="
      group
      relative
      overflow-hidden
      rounded-[28px]
      border
      border-white/10
      bg-white/[0.03]
      backdrop-blur-2xl
      min-h-[170px]
      flex
      flex-col
      items-center
      justify-center
      transition-all
      duration-500
      shadow-[0_10px_40px_rgba(0,0,0,0.5)]
      hover:border-white/20
    "
  >
    {/* HOVER LIGHT */}
    <div
      className={`
        absolute
        inset-0
        opacity-0
        group-hover:opacity-100
        transition-opacity
        duration-500
        blur-3xl

        ${
          color.includes("yellow")
            ? "bg-yellow-500/15"
            : color.includes("orange")
            ? "bg-orange-500/15"
            : color.includes("blue")
            ? "bg-blue-500/15"
            : color.includes("cyan")
            ? "bg-cyan-500/15"
            : color.includes("green")
            ? "bg-green-500/15"
            : color.includes("pink")
            ? "bg-pink-500/15"
            : color.includes("purple")
            ? "bg-purple-500/15"
            : "bg-white/10"
        }
      `}
    />

    {/* TOP BORDER */}
    <div
      className="
        absolute
        top-0
        left-0
        w-full
        h-[1px]
        bg-gradient-to-r
        from-transparent
        via-white/30
        to-transparent
      "
    />

    {/* ICON */}
    <div
      className={`
        relative
        z-10
        text-6xl
        mb-6
        transition-all
        duration-500
        group-hover:scale-110
        ${color}
      `}
    >
      {icon}
    </div>

    {/* TEXT */}
    <p
      className="
        relative
        z-10
        text-sm
        uppercase
        tracking-[0.25em]
        text-zinc-400
        transition-all
        duration-500
        group-hover:text-white
      "
    >
      {name}
    </p>
  </motion.div>
);

const SkillSection = () => {
  return (
    <section
      id="skills"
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
          transition={{ duration: DURATION, ease: EASE }}
          viewport={{ once: false }}
        >
          <span
            className="
              text-white/70
              text-sm
              uppercase
              tracking-[0.35em]
            "
          >
            Specializations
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
            Technical{" "}
            <span className="text-zinc-700">
              Arsenal
            </span>
          </h2>
        </motion.div>

        {/* CORE CONCEPTS */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.2,
            duration: DURATION,
            ease: EASE,
          }}
          viewport={{ once: false }}
          className="
            mt-16
            mb-20
            rounded-[30px]
            border
            border-white/10
            bg-white/[0.03]
            backdrop-blur-2xl
            p-8
            shadow-[0_20px_80px_rgba(0,0,0,0.45)]
          "
        >
          <h3
            className="
              text-xl
              font-semibold
              text-white
              mb-8
            "
          >
            Core Concepts
          </h3>

          <div className="flex flex-wrap gap-4">
            {coreConcepts.map((item, index) => (
              <motion.div
                key={index}
                whileHover={{
                  scale: 1.05,
                  y: -4,
                }}
                className="
                  px-5
                  py-3
                  rounded-full
                  border
                  border-white/10
                  bg-black/40
                  text-zinc-300
                  text-sm
                  transition-transform
                  duration-300
                  hover:border-white/20
                  hover:text-white
                "
              >
                {item}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* SKILL SECTIONS */}
        <div className="space-y-24">
          {skills.map((section, sectionIndex) => (
            <motion.div
              key={sectionIndex}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: DURATION,
                ease: EASE,
              }}
              viewport={{ once: false }}
            >
              {/* TITLE */}
              <div className="mb-10">
                <h3
                  className="
                    text-3xl
                    font-bold
                    text-white
                  "
                >
                  {section.title}
                </h3>

                <div
                  className="
                    mt-3
                    w-24
                    h-[2px]
                    bg-gradient-to-r
                    from-white
                    to-transparent
                  "
                />
              </div>

              {/* GRID */}
              <div
                className="
                  grid
                  grid-cols-2
                  sm:grid-cols-3
                  md:grid-cols-4
                  lg:grid-cols-5
                  gap-6
                "
              >
                {section.items.map((skill, index) => (
                  <SkillCard
                    key={index}
                    icon={skill.icon}
                    name={skill.name}
                    color={skill.color}
                    index={index}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* BOTTOM LINE */}
      <div className="mt-16 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
    </section>
  );
};

export default SkillSection;