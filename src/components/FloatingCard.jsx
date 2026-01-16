import photo from "../image/photo1.png";

const FloatingCard = () => {
  return (
    <div className="relative w-[440px] h-[540px] flex items-center justify-center animate-float-slow ">

      {/* OUTER FRAME */}
      <div className="absolute inset-4 rounded-[44px]
                      bg-gradient-to-br from-purple-500/30 via-fuchsia-500/15 to-indigo-500/30
                      backdrop-blur-2xl
                      border border-purple-400/20
                      overflow-hidden tilt-card">

        {/* BOLD SIDE LINES */}
        <div className="absolute left-0 top-14 h-52 w-[3px]
                        bg-gradient-to-b from-purple-400/0 via-purple-400/90 to-purple-400/0" />

        <div className="absolute bottom-0 right-14 w-52 h-[3px]
                        bg-gradient-to-r from-purple-400/0 via-purple-400/90 to-purple-400/0" />

        {/* LONGER CORNER STROKES */}
        <div className="absolute top-6 left-6 w-16 h-16
                        border-t-2 border-l-2 border-purple-400/60 rounded-tl-2xl" />

        <div className="absolute bottom-6 right-6 w-16 h-16
                        border-b-2 border-r-2 border-purple-400/60 rounded-br-2xl" />

        {/* INNER TECH FRAME */}
        <div className="absolute inset-10 rounded-[32px]
                        border border-dashed border-purple-300/20" />
      </div>

      {/* IMAGE GLOW */}
      <div className="absolute bottom-24 left-1/2 -translate-x-1/2
                      w-[300px] h-[380px]
                      bg-purple-500/40 blur-[90px] "/>

      {/* IMAGE */}
      <img
        src={photo}
        alt="My photo"
        className="relative z-10
                   w-[280px] h-[380px]
                   object-cover rounded-[30px]
                   shadow-[0_50px_110px_-25px_rgba(0,0,0,0.9)] tilt-card "
      />
    </div>
  );
};

export default FloatingCard;
