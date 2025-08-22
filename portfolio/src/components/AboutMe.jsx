import React from "react";

const AboutMe = () => {
  return (
    <div id="about-me" className="w-full px-[8vw] py-[30px] flex flex-col about-bg">
      <h2 className="text-orange text-6xl md:text-8xl font-bold py-2">About me</h2>
      <div className="w-full h-px bg-white"></div>
      <div className="self-end md:max-w-[60vw] lg:max-w-[50vw] p-6 rounded-b-3xl">
        <p className="text-black font-base">
          Hi, I am Ioana, a freelancer taking on projects for Web Design and Web
          Development. I live in Bucharest, Romania, where I also studied
          Computer Science.
        </p>
        <p className="text-black font-base">
          I have a passion for animation, mostly the old cartoons from the 90s
          and 00s. I pursue this passion through Web Design and thanks to my
          analytical, math-oriented thinking I get to develop these designs
          through my programming skills.
        </p>
        <p className="text-black font-base">
          When I am not working, I am usually cooking, watching cartoons and TV
          shows or drawing. And that’s my life.
        </p>
      </div>
    </div>
  );
};

export default AboutMe;
