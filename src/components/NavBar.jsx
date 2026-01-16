import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const NavBar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = ["About", "Skills", "Projects", "Contact"];

  const scrollToSection = (e, id) => {
    e.preventDefault();
    const section = document.querySelector(id);
    section?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 px-6 lg:px-12 py-4
        ${scrolled ? "bg-[#08050f]/95 backdrop-blur border-b border-white/10" : "bg-transparent"}
      `}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="text-xl font-bold text-purple-400">
          Manshi Kumari
        </a>

        {/* Links */}
        <div className="hidden md:flex gap-8">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={(e) => scrollToSection(e, `#${item.toLowerCase()}`)}
              className="relative text-sm text-gray-300 hover:text-white transition"
            >
              {item}
              <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-purple-400 transition-all group-hover:w-full" />
            </a>
          ))}
        </div>

        {/* CTA */}
        <a
          href="#contact"
          onClick={(e) => scrollToSection(e, "#contact")}
          className="hidden md:inline-flex px-5 py-2 text-sm rounded-lg border border-purple-400/40
          text-purple-400 hover:bg-purple-400/10 transition"
        >
          Let’s Talk
        </a>
      </div>
    </motion.nav>
  );
};

export default NavBar;
