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
      href: "https://www.linkedin.com/in/manshikumari91/",
      icon: FaLinkedin,
      label: "Connect with me",
    },

    {
      name: "Resume",
      href: "/Manshi_Kumari_Resume.pdf",
      icon: FaFileAlt,
      label: "Download CV",
    },
  ];

  return (
    <section
      id="contact"
      className="
        relative
        py-32
        px-4
        sm:px-6
        lg:px-12
        overflow-hidden
      "
    >

      <div className="max-w-5xl mx-auto text-center">

        {/* TOP LABEL */}
        <span
          className="
            text-zinc-500
            text-sm
            uppercase
            tracking-[0.35em]
          "
        >
          Contact
        </span>

        {/* HEADING */}
        <h2
          className="
            mt-6

            text-5xl
            md:text-6xl
            lg:text-7xl

            font-black
            tracking-tight
            leading-none
          "
        >
          Let’s Build{" "}

          <span
            className="
              text-transparent
              bg-clip-text
              bg-gradient-to-b
              from-zinc-500
              to-zinc-700
            "
          >
            Together
          </span>
        </h2>

        {/* DESCRIPTION */}
        <p
          className="
            mt-8

            text-lg
            md:text-xl

            text-zinc-500

            max-w-2xl
            mx-auto

            leading-relaxed
          "
        >
          Open to full-stack opportunities, internships, freelance projects,
          and collaborations focused on building scalable modern web
          applications.
        </p>

        {/* CONTACT CARDS */}
        <div
          className="
            mt-16

            grid
            grid-cols-1
            md:grid-cols-2

            gap-6
          "
        >

          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="
                group
                relative

                overflow-hidden

                flex
                items-center
                justify-between

                rounded-[28px]

                border
                border-white/10

                bg-[#0a0a0a]

                px-4
                py-5

                transition-all
                duration-500

                hover:-translate-y-1
                hover:border-purple-400/30
              "
            >

              {/* PURPLE REFLECTION */}
              <div
                className="
                  absolute
                  inset-0

                  opacity-0
                  group-hover:opacity-100

                  transition-all
                  duration-700

                  bg-gradient-to-br
                  from-purple-500/10
                  via-transparent
                  to-fuchsia-500/10
                "
              />

              <div className="relative z-10 flex items-center gap-5">

                {/* ICON */}
                <div
                  className="
                    w-14
                    h-14

                    rounded-2xl

                    border
                    border-white/10

                    bg-white/[0.03]

                    flex
                    items-center
                    justify-center
                  "
                >
                  <link.icon className="text-purple-400 text-xl" />
                </div>

                {/* TEXT */}
                <div className="text-left">

                  <div
                    className="
                      text-white
                      text-lg
                      font-semibold
                    "
                  >
                    {link.name}
                  </div>

                  <div
                    className="
                      mt-1
                      text-sm
                      text-zinc-500
                    "
                  >
                    {link.label}
                  </div>

                </div>

              </div>

              {/* ARROW */}
              <FaExternalLinkAlt
                className="
                  relative
                  z-10

                  text-zinc-500

                  transition-all
                  duration-300

                  group-hover:text-purple-400
                  group-hover:translate-x-1
                "
              />

            </a>
          ))}

        </div>

        {/* CTA BUTTON */}
        <div className="mt-20">

          <a
            href="mailto:manshikumari345@gmail.com"
            className="
              inline-flex
              items-center
              gap-4

              px-10
              py-5

              rounded-2xl

              bg-white
              text-black

              font-semibold
              text-lg

              transition-all
              duration-300

              hover:scale-[1.03]
            "
          >
            Start a Conversation

            <FaExternalLinkAlt />
          </a>

        </div>

      </div>

    </section>
  );
};

export default ContactSection;