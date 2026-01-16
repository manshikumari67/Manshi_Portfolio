import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";
import FloatingCard from "./FloatingCard";

const HeroSection = () => {
  const scrollToProjects = (e) => {
    e.preventDefault();
    document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="min-h-screen flex items-center px-6 lg:px-12 pt-24">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">

        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <span className="inline-block text-sm text-purple-400 mb-4">
            Open to frontend roles
          </span>

          <h1 className="text-4xl sm:text-5xl font-bold mb-5 leading-tight">
            Building modern {" "}
            <span className="text-purple-400">interfaces with React</span>
          </h1>

          <p className="text-gray-400 max-w-md mb-8">
            Final year IT student focused on frontend development and clean UI.
            I enjoy building responsive and user-friendly web apps.
          </p>

          <div className="flex gap-4">
            <a
              href="#projects"
              onClick={scrollToProjects}
              className="flex items-center gap-2 px-6 py-3 bg-purple-500 text-black rounded-md hover:bg-purple-400 transition"
            >
              View Projects <FaArrowRight />
            </a>

            <a
              href="/resume.pdf"
              target="_blank"
              className="px-6 py-3 border border-purple-400 text-purple-400 rounded-md hover:bg-purple-400/10 transition"
            >
              Resume
            </a>
          </div>

        <div className="mt-10 grid grid-cols-3 gap-12 max-w-xl">
  
     <div>
        <div className="text-3xl font-semibold text-purple-400">
             200+
        </div>
        <div className="mt-1 text-sm text-gray-400">
           LeetCode Problems
        </div>
     </div>

     <div>
        <div className="text-3xl font-semibold text-purple-400">
          SIH
       </div>
       <div className="mt-1 text-sm text-gray-400">
         Grand Finalist
       </div>
     </div>

      <div>
        <div className="text-3xl font-semibold text-purple-400">
           3+
        </div>
        <div className="mt-1 text-sm text-gray-400">
            Projects Built
        </div>
       </div>

    </div>
    </motion.div>

        {/* RIGHT */}
        <div className="flex justify-center lg:justify-end">
          <FloatingCard />
        </div>

      </div>
    </section>
  );
};

export default HeroSection;
