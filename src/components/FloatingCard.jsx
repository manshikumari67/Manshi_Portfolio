import photo from "../image/professional1.jpeg";

const FloatingCard = () => {
  return (
    <div
      className="
        relative
        w-[280px]
        h-[360px]
        sm:w-[320px]
        sm:h-[420px]
        md:w-[380px]
        md:h-[480px]
        lg:w-[440px]
        lg:h-[540px]
        flex
        items-center
        justify-center
        md:animate-float-slow
      "
    >

      {/* OUTER FRAME */}
      <div
        className="
          absolute
          inset-4
          rounded-[44px]

          bg-white/[0.03]
          backdrop-blur-2xl

          border
          border-white/10

          overflow-hidden
          tilt-card

          shadow-[0_20px_80px_rgba(0,0,0,0.75)]
        "
        style={{ willChange: "transform, opacity" }}
      >

        {/* SIDE LIGHT LINE */}
        <div
          className="
            absolute
            left-0
            top-14
            h-56
            w-[2px]

            bg-gradient-to-b
            from-transparent
            via-white/80
            to-transparent
          "
        />

        {/* BOTTOM LIGHT LINE */}
        <div
          className="
            absolute
            bottom-0
            right-14
            w-56
            h-[2px]

            bg-gradient-to-r
            from-transparent
            via-white/80
            to-transparent
          "
        />

        {/* TOP LEFT CORNER */}
        <div
          className="
            absolute
            top-6
            left-6
            w-16
            h-16

            border-t
            border-l
            border-white/40

            rounded-tl-2xl
          "
        />

        {/* BOTTOM RIGHT CORNER */}
        <div
          className="
            absolute
            bottom-6
            right-6
            w-16
            h-16

            border-b
            border-r
            border-white/40

            rounded-br-2xl
          "
        />

        {/* INNER FRAME */}
        <div
          className="
            absolute
            inset-10
            rounded-[32px]

            border
            border-dashed
            border-white/10
          "
        />

        {/* TOP LIGHT */}
        <div
          className="
            absolute
            top-0
            left-1/2
            -translate-x-1/2

            w-52
            h-32

            bg-white/10
            blur-[80px]
          "
        />
      </div>

      {/* IMAGE GLOW */}
      <div
        className="
          absolute
          bottom-12
          left-1/2
          -translate-x-1/2

          w-[220px]
          h-[220px]
          sm:w-[280px]
          sm:h-[280px]

          bg-white/10
          blur-[120px]
          rounded-full
        "
      />

      {/* IMAGE */}
      <img
        src={photo}
        alt="My photo"
        className="
          relative
          z-10

          w-[220px]
          h-[300px]
          sm:w-[260px]
          sm:h-[340px]
          md:w-[300px]
          md:h-[420px]

          object-cover
          rounded-[32px]

          border
          border-white/10

          shadow-[0_40px_120px_rgba(0,0,0,0.9)]

          tilt-card

          hover:scale-[1.01]
          transition-transform
          duration-500
        "
        style={{ willChange: "transform, opacity" }}
      />

    </div>
  );
};

export default FloatingCard;