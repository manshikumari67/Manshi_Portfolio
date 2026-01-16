import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    title: "HireNext",
    description:
      "A smart interview preparation platform with topic-wise Q&A, quizzes, and a user dashboard. Focused on clean UI and usability.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80",
    tech: ["React", "Tailwind CSS"],
    github: "https://github.com/yourusername/hirenext",
    live: "https://hirenext.netlify.app",
  },
  {
    title: "Task Manager",
    description:
      "A simple task management app with add, delete, and filter functionality. Built to practice state management and responsive layouts.",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80",
    tech: ["React", "CSS"],
    github: "https://github.com/yourusername/task-manager",
    live: "#",
  },
  {
    title: "Portfolio Website",
    description:
      "My personal portfolio built using React and Tailwind CSS to showcase my projects and skills in a clean and minimal way.",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80",
    tech: ["React", "Tailwind CSS"],
    github: "https://github.com/yourusername/portfolio",
    live: "#",
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-32 px-6 lg:px-12">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-20">
          <span className="text-purple-400 text-sm uppercase tracking-widest">
            Projects
          </span>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold">
            Things I’ve <span className="text-purple-400">built</span>
          </h2>
          <p className="mt-4 text-gray-400 max-w-xl mx-auto">
            A few projects that reflect my learning and frontend development skills.
          </p>
        </div>

        {/* Projects list */}
        <div className="space-y-24">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="grid md:grid-cols-2 gap-10 items-center"
            >
              {/* IMAGE */}
              <div
                className={`rounded-2xl overflow-hidden border border-white/10
                ${index % 2 === 1 ? "md:order-2" : ""}`}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full aspect-video object-cover"
                />
              </div>

              {/* CONTENT */}
              <div
                className={`space-y-5
                ${index % 2 === 1 ? "md:order-1 md:text-right" : ""}`}
              >
                <h3 className="text-2xl font-semibold">
                  {project.title}
                </h3>

                <p className="text-gray-400 leading-relaxed">
                  {project.description}
                </p>

                {/* Tech stack */}
                <div
                  className={`flex flex-wrap gap-2
                  ${index % 2 === 1 ? "md:justify-end" : ""}`}
                >
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-sm rounded-full
                                 bg-purple-400/10 text-purple-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div
                  className={`flex gap-5 pt-2
                  ${index % 2 === 1 ? "md:justify-end" : ""}`}
                >
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 text-sm text-gray-300 hover:text-purple-400 transition"
                  >
                    <FaGithub /> GitHub
                  </a>

                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 text-sm text-gray-300 hover:text-purple-400 transition"
                  >
                    <FaExternalLinkAlt /> Live
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ProjectsSection;
