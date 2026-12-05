"use client";

import { AboutHero, TeamBehindPlatform, AboutImpact } from "@/components/about";

const About = () => {
  return (
    <>
      <div className="py-20 md:py-28 bg-[#f9f7ef]">
        <AboutHero />
        <TeamBehindPlatform />
        <AboutImpact />
      </div>
    </>
  );
};

export default About;
