const Hero = () => {
  return (
    <div id="home" className="px-[8vw] pt-[80px] pb-[200px]  flex flex-col gap-[100px]">
      <div>
        <h1 className="text-6xl md:text-8xl text-white font-black stroke">
          Web Designer
        </h1>
        <h1 className="text-orange text-7xl md:text-9xl font-bold leading-20">
          &Developer
        </h1>
      </div>
      <div className="self-end text-right max-w-[350px]">
        <h2 className="text-orange text-5xl md:text-6xl font-bold">
          Ioana Dumitru
        </h2>
        <p className="text-black text-base md:text-lg font-medium">
          I design interfaces & bring them to life with clean, functional code.
        </p>
      </div>
    </div>
  );
};

export default Hero;
