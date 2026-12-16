import {
  AboutHero,
  TeamBehindPlatform,
  AboutMission,
  AboutExperience,
  AboutImpact,
  AboutExplore,
} from "@/components/about";
import JsonLd, { webPageLd } from "@/components/common/JsonLd";
import Breadcrumbs from "@/components/common/Breadcrumbs";
import Teams from "@/data/teams.json";
import { SITE_URL } from "@/lib/site";

const ceo = Teams.founders[0];

const About = () => {
  return (
    <>
      <JsonLd data={webPageLd("AboutPage", "/about-us", "About EnterpriseSI")} />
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
      <div className="py-20 md:py-28 bg-[#f9f7ef]">
        <div className="container mx-auto mb-6 max-w-6xl px-4">
          <Breadcrumbs className="" items={[["About Us", "/about-us"]]} />
        </div>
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
