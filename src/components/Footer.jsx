import {
  FaGithub,
  FaLinkedin,
  FaTwitter,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer
      className="
        relative
        py-14
        px-4
        sm:px-6
        lg:px-12
      "
    >

      <div className="max-w-7xl mx-auto">

        {/* TOP LINE */}
        <div
          className="
            h-px
            w-full

            bg-gradient-to-r
            from-transparent
            via-white/10
            to-transparent

            mb-12
          "
        />

        {/* CONTENT */}
        <div className="text-center">

          {/* COPYRIGHT */}
          <p
            className="
              text-zinc-400
              text-lg
            "
          >
            © 2025{" "}

            <span className="text-white font-medium">
              Manshi Kumari
            </span>

            {" "}| Full Stack Developer & Java Developer
          </p>

          {/* LOCATION */}
          <p
            className="
              mt-5

              text-zinc-500
              text-base

              leading-relaxed
            "
          >
            Final Year B.Tech IT Student <br />
            Bengal College of Engineering And Technology<br />
            Durgapur, India
          </p>

          {/* SOCIAL LINKS */}
          <div
            className="
              flex
              flex-col
              sm:flex-row
              items-center
              justify-center

              gap-6

              mt-8
            "
          >

            <a
              href="https://www.linkedin.com/in/manshi-kumari-15742b283/"
              target="_blank"
              rel="noreferrer"
              className="
                group

                flex
                items-center
                gap-2

                text-zinc-500

                hover:text-purple-400

                transition-all
                duration-300
              "
            >
              <FaLinkedin className="text-lg" />

              <span>LinkedIn</span>
            </a>

            <a
              href="https://github.com/manshikumari67"
              target="_blank"
              rel="noreferrer"
              className="
                group

                flex
                items-center
                gap-2

                text-zinc-500

                hover:text-purple-400

                transition-all
                duration-300
              "
            >
              <FaGithub className="text-lg" />

              <span>GitHub</span>
            </a>

            <a
              href="#"
              className="
                group

                flex
                items-center
                gap-2

                text-zinc-500

                hover:text-purple-400

                transition-all
                duration-300
              "
            >
              <FaTwitter className="text-lg" />

              <span>Twitter (X)</span>
            </a>

          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;