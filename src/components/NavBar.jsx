import { motion } from "framer-motion";
import { useEffect, useState } from "react";

import ScrollProgress from "./ScrollProgress";

const NavBar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] =
    useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    "about",
    "experience",
    "skills",
    "projects",
    "achievements",
    "contact",
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      let currentSection = "";

      navItems.forEach((id) => {
        const section =
          document.getElementById(id);

        if (!section) return;

        const offsetTop = section.offsetTop;
        const offsetHeight =
          section.offsetHeight;

        if (
          window.scrollY >=
          offsetTop - 220 &&
          window.scrollY <
          offsetTop +
          offsetHeight -
          220
        ) {
          currentSection = id;
        }
      });

      setActiveSection(currentSection);
    };

    handleScroll();

    window.addEventListener(
      "scroll",
      handleScroll
    );

    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll
      );
  }, []);

  const scrollToSection = (e, id) => {
    e.preventDefault();

    const section =
      document.querySelector(id);

    section?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <>
      {/* SCROLL PROGRESS */}
      <ScrollProgress />

      <motion.nav
        initial={{
          y: -80,
          opacity: 0,
        }}
        animate={{
          y: 0,
          opacity: 1,
        }}
        transition={{
          duration: 0.6,
        }}
        className="
          fixed
          top-5
          left-1/2
          -translate-x-1/2

          z-50

          w-[95%]
          max-w-7xl
        "
      >
        <div
          className={`
            flex
            items-center
            justify-between

            px-4
            sm:px-6
            md:px-8

            py-4

            rounded-full

            border
            border-white/10

            transition-all
            duration-500

            ${scrolled
              ? `
                  bg-black/75
                  backdrop-blur-2xl
                  shadow-[0_10px_40px_rgba(0,0,0,0.7)]
                `
              : `
                  bg-black/40
                  backdrop-blur-xl
                `
            }
          `}
        >

          {/* LOGO */}
          <a
            href="#"
            className="
              text-2xl
              font-black
              tracking-tight
              text-white
              shrink-0
            "
          >
            Manshi

            <span className="text-purple-400">
              .
            </span>
          </a>

          {/* NAV LINKS - Desktop */}
          <div
            className="
              hidden
              md:flex

              items-center

              gap-6
              lg:gap-10
            "
          >
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item}`}
                onClick={(e) =>
                  scrollToSection(
                    e,
                    `#${item}`
                  )
                }
                className="
                  relative

                  uppercase

                  tracking-[0.22em]

                  text-[11px]
                  lg:text-[12px]

                  transition-all
                  duration-300
                "
              >

                {/* TEXT */}
                <span
                  className={`
                    transition-all
                    duration-300

                    ${activeSection === item
                      ? "text-white"
                      : "text-zinc-500 hover:text-white"
                    }
                  `}
                >
                  {item}
                </span>

                {/* ACTIVE UNDERLINE */}
                {activeSection ===
                  item && (
                    <motion.span
                      layoutId="navbar-indicator"
                      className="
                      absolute
                      left-0
                      -bottom-2

                      h-[2px]
                      w-full

                      rounded-full

                      bg-purple-400

                      shadow-[0_0_15px_rgba(168,85,247,0.6)]
                    "
                      transition={{
                        type: "spring",
                        stiffness: 350,
                        damping: 30,
                      }}
                    />
                  )}
              </a>
            ))}
          </div>

          {/* MOBILE: HAMBURGER */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileOpen((s) => !s)}
              aria-label="Toggle menu"
              className="
                w-10
                h-10
                flex
                items-center
                justify-center
                rounded-lg
                border
                border-white/10
                bg-black/30
                text-white
                hover:bg-black/50
                transition
                duration-200
              "
            >
              <svg
                width="20"
                height="14"
                viewBox="0 0 20 14"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className={`${mobileOpen ? "rotate-90" : ""} transition-transform`}
              >
                <path d="M0 1H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <path d="M0 7H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <path d="M0 13H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>
      </motion.nav>

      {/* MOBILE MENU PANEL */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.18 }}
          className="
            fixed
            top-20
            left-1/2
            -translate-x-1/2
            w-[95%]
            max-w-3xl
            z-40
          "
        >
          <div className="
            rounded-xl
            border border-white/10
            bg-black/60 backdrop-blur-xl
            p-4
          ">
            <div className="flex flex-col gap-3">
              {navItems.map((item) => (
                <a
                  key={item}
                  href={`#${item}`}
                  onClick={(e) => {
                    setMobileOpen(false);
                    scrollToSection(e, `#${item}`);
                  }}
                  className={`
                    block
                    w-full
                    text-left
                    uppercase
                    tracking-[0.22em]
                    text-sm
                    px-3
                    py-3
                    rounded-md
                    transition-all
                    duration-200
                    ${activeSection === item
                      ? "text-white"
                      : "text-zinc-400 hover:text-white"
                    }
                  `}
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </>
  );
};

export default NavBar;