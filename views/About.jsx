import {
  AboutHero,
  TeamBehindPlatform,
  AboutMission,
  AboutExperience,
  AboutImpact,
  AboutExplore,
} from "@/components/about";
import JsonLd, { breadcrumbLd } from "@/components/common/JsonLd";
import Teams from "@/data/teams.json";
import { SITE_URL } from "@/lib/site";

const ceo = Teams.founders[0];

const About = () => {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Person",
          "@id": `${SITE_URL}/about-us#ceo`,
          name: ceo.name,
          jobTitle: ceo.title,
          url: `${SITE_URL}/about-us`,
          sameAs: [ceo.linkedinUrl],
          worksFor: { "@id": `${SITE_URL}/#organization` },
        }}
      />
      <JsonLd
        data={breadcrumbLd([
          ["Home", SITE_URL],
          ["About Us", `${SITE_URL}/about-us`],
        ])}
      />
      <div className="py-20 md:py-28 bg-[#f9f7ef]">
        <AboutHero />
        <TeamBehindPlatform />
        <AboutMission />
        <AboutExperience />
        <AboutImpact />
        <AboutExplore />
      </div>
    </>
  );
};

export default About;
