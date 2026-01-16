import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";

import {
  SiExpress,
  SiMongodb,
  SiTailwindcss,
} from "react-icons/si";

const SkillCard = ({ icon, name }) => (
  <div className="
    flex flex-col items-center justify-center
    h-32 w-32 rounded-xl
    bg-purple-900
    border border-white/45
    backdrop-blur-sm
    shadow-[0_6px_20px_rgba(168,85,247,0.55)]
    hover:scale-105 transition
  ">
    <div className="text-4xl text-purple-400 mb-2">{icon}</div>
    <span className="text-sm text-gray-200">{name}</span>
  </div>
);

const SkillSection = () => {
  return (
    <section id="skills" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">

        <h2 className="text-4xl font-bold text-center mb-16">
          My <span className="text-purple-400">Skills</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-16">

          {/* Frontend */}
          <div>
            <h3 className="text-2xl font-semibold mb-8 text-center">Frontend</h3>
            <div className="flex flex-wrap justify-center gap-6">
              <SkillCard icon={<FaHtml5 />} name="HTML" />
              <SkillCard icon={<FaCss3Alt />} name="CSS" />
              <SkillCard icon={<FaJs />} name="JavaScript" />
              <SkillCard icon={<FaReact />} name="React" />
              <SkillCard icon={<SiTailwindcss />} name="Tailwind" />
            </div>
          </div>

          {/* Backend */}
          <div>
            <h3 className="text-2xl font-semibold mb-8 text-center">Backend</h3>
            <div className="flex flex-wrap justify-center gap-6">
              <SkillCard icon={<FaNodeJs />} name="Node.js" />
              <SkillCard icon={<SiExpress />} name="Express" />
              <SkillCard icon={<SiMongodb />} name="MongoDB" />
            </div>
          </div>

          {/* Tools */}
          <div>
            <h3 className="text-2xl font-semibold mb-8 text-center">Tools</h3>
            <div className="flex flex-wrap justify-center gap-6">
              <SkillCard icon={<FaGitAlt />} name="Git" />
              <SkillCard icon={<FaGithub />} name="GitHub" />
            </div>
          </div>

        </div>
          <div className="mt-16 h-px bg-gradient-to-r from-transparent via-purple-400/40 to-transparent" />
      </div>
    </section>
  );
};

export default SkillSection;
