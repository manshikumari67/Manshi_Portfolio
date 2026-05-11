import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";
import FloatingCard from "./FloatingCard";
import { TypeAnimation } from "react-type-animation";
import { DURATION, DURATION_LONG, EASE } from "../utils/animations";

const HeroSection = () => {

  const scrollToProjects = (e) => {
    e.preventDefault();

    document
      .querySelector("#projects")
      ?.scrollIntoView({
        behavior: "smooth",
      });
  };

  return (
    <section
      className="
        relative
        min-h-screen
        flex
        items-center
        px-4
        sm:px-6
        lg:px-12
        pt-28
        overflow-hidden
      "
    >

      {/* CINEMATIC LIGHT */}
      <div
        className="
          absolute
          top-[-200px]
          left-1/2
          -translate-x-1/2
          w-[420px]
          h-[420px]
          sm:w-[600px]
          sm:h-[600px]
          md:w-[700px]
          md:h-[700px]
          bg-white/5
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
          gap-16
          items-center
          relative
          z-10
        "
      >

        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: DURATION, ease: EASE }}
        >

          {/* SMALL TAG */}
          <div
            className="
              inline-flex
              items-center
              gap-3
              px-5
              py-2.5
              rounded-full
              border
              border-white/10
              bg-white/[0.03]
              backdrop-blur-xl
              text-sm
              text-zinc-300
              mb-6
              shadow-[0_0_30px_rgba(255,255,255,0.03)]
            "
          >
            <span className="relative flex h-2 w-2">
              <span
                className="
                  animate-ping
                  absolute
                  inline-flex
                  h-full
                  w-full
                  rounded-full
                  bg-white
                  opacity-75
                "
              />

              <span
                className="
                  relative
                  inline-flex
                  rounded-full
                  h-2
                  w-2
                  bg-white
                "
              />
            </span>

            <TypeAnimation
              sequence={[
                "Full Stack Developer",
                3000,
                "Java Developer",
                3000,
                "Crafting Modern Digital Experiences",
                3000,
                "MERN Stack Enthusiast",
                3000,
                "SIH Finalist 2024",
                3000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
              className="text-green-400"
            />
          </div>

          {/* HEADING */}
          <h1
            className="
              text-5xl
              md:text-6xl
              lg:text-7xl
              font-black
              leading-[1.05]
              tracking-tight
              mb-6  mt-10
            "
          >
            Manshi
            <span
              className="
                text-transparent ml-2
                bg-clip-text
                bg-gradient-to-b
                from-white
                to-zinc-500
              "
            >
              Kumari
            </span>
          </h1>

          {/* DESCRIPTION */}
          <p
            className="
              text-zinc-400
              text-lg
              leading-relaxed
              max-w-xl
              mb-10
            "
          >
            Final Year B.Tech IT student specializing in MERN, scalable systems, and modern high-performance web experiences.
          </p>

          {/* BUTTONS */}
          <div className="flex flex-wrap gap-4 sm:gap-5">

            <a
              href="#projects"
              onClick={scrollToProjects}
              className="
                group
                flex
                items-center
                gap-3
                px-5
                md:px-7
                py-3.5
                rounded-full
                bg-white
                text-black
                font-semibold
                hover:scale-105
                transition-all
                duration-300
                shadow-[0_10px_40px_rgba(255,255,255,0.12)]
              "
            >
              View Projects

              <FaArrowRight
                className="
                  transition-transform
                  duration-300
                  group-hover:translate-x-1
                "
              />
            </a>

            <a
              href="/Manshi_Kumari_Resume.pdf"
              target="_blank"
              className="
                px-5
                md:px-7
                py-3.5
                rounded-full
                border
                border-white/10
                bg-white/[0.03]
                backdrop-blur-xl
                text-white
                font-medium
                hover:bg-white/10
                hover:border-white/20
                transition-all
                duration-300
              "
            >
              Resume
            </a>

          </div>

          {/* STATS */}
          <div
            className="
              mt-14
              grid
              grid-cols-1
              sm:grid-cols-3
              gap-5
              max-w-2xl
            "
          >

            {[
              {
                value: "300+",
                label: "LeetCode Problems",
              },
              {
                value: "SIH",
                label: "Grand Finalist",
              },
              {
                value: "10+",
                label: "Projects Built",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="
                  p-5
                  rounded-2xl
                  border
                  border-white/10
                  bg-white/[0.03]
                  backdrop-blur-xl
                  hover:-translate-y-2
                  hover:border-white/20
                  transition-all
                  duration-500
                "
              >
                <div
                  className="
                    text-3xl
                    font-bold
                    text-white
                  "
                >
                  {item.value}
                </div>

                <div
                  className="
                    mt-2
                    text-sm
                    text-zinc-400
                  "
                >
                  {item.label}
                </div>
              </div>
            ))}

          </div>

        </motion.div>

        {/* RIGHT */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: DURATION_LONG, ease: EASE }}
          className="
            flex
            justify-center
            lg:justify-end
          "
        >
          <FloatingCard />
        </motion.div>

      </div>
      <div className="mt-16 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
    </section>
  );
};

export default HeroSection;