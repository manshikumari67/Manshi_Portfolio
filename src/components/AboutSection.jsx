const AboutSection = () => {
  return (
    <section id="about" className="py-32 px-6 lg:px-12">
      <div className="max-w-4xl mx-auto animate-fade-up">
        
        <span className="text-purple-400 text-sm uppercase tracking-widest">
          About Me
        </span>

        <div className="mt-8 space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            Turning ideas into clean{" "}
            <span className="text-purple-400">frontend experiences</span>
          </h2>

          <p className="text-lg text-gray-400 leading-relaxed max-w-2xl">
            I’m a final year IT student who enjoys building modern, responsive
            web interfaces using React. I like working on real-world projects
            where design meets logic.
          </p>

          <p className="text-lg text-gray-400 leading-relaxed max-w-2xl">
            I focus on writing clean UI code, improving user experience, and
            continuously learning better ways to build scalable frontend
            applications.
          </p>
        </div>

        <div className="mt-16 h-px bg-gradient-to-r from-transparent via-purple-400/40 to-transparent" />
      </div>
    </section>
  );
};

export default AboutSection;
