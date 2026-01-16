import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaFileAlt,
  FaExternalLinkAlt,
} from "react-icons/fa";

const ContactSection = () => {
  const links = [
    {
      name: "Email",
      href: "mailto:manshikumari345@gmail.com",
      icon: FaEnvelope,
      label: "manshikumari345@gmail.com",
    },
    {
      name: "GitHub",
      href: "https://github.com/manshikumari67",
      icon: FaGithub,
      label: "@manshikumari67",
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/manshi-kumari-15742b283/",
      icon: FaLinkedin,
      label: "Connect with me",
    },
    {
      name: "Resume",
      href: "/resume.pdf",
      icon: FaFileAlt,
      label: "Download CV",
    },
  ];

  return (
    <section id="contact" className="py-32 px-6 lg:px-12">
      <div className="max-w-4xl mx-auto text-center">

        {/* Heading */}
        <span className="text-purple-400 text-sm uppercase tracking-widest">
          Contact
        </span>

        <h2 className="mt-6 text-4xl md:text-5xl font-bold leading-tight">
          Let’s build something{" "}
          <span className="text-purple-400">together</span>
        </h2>

        <p className="mt-6 text-lg text-gray-400 max-w-xl mx-auto">
          I’m open to frontend roles, internships, and project collaborations.
          Feel free to reach out.
        </p>

        {/* Contact cards */}
        <div className="mt-14 flex flex-wrap justify-center gap-6">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-4 px-6 py-4
                         rounded-xl bg-white/5 border border-white/10
                         hover:border-purple-400/40 hover:bg-white/10
                         transition-all duration-300"
            >
              <link.icon className="text-purple-400 text-lg" />

              <div className="text-left">
                <div className="text-sm font-medium text-white">
                  {link.name}
                </div>
                <div className="text-xs text-gray-400">
                  {link.label}
                </div>
              </div>

              <FaExternalLinkAlt
                className="text-gray-400 text-sm opacity-0 
                           group-hover:opacity-100 transition-opacity"
              />
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16">
          <a
            href="mailto:hello@example.com"
            className="inline-flex items-center gap-3
                       px-10 py-4 rounded-xl
                       bg-purple-400 text-black font-medium
                       hover:bg-purple-300 transition"
          >
            Start a conversation
            <FaExternalLinkAlt />
          </a>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
