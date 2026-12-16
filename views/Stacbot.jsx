import Breadcrumbs from "@/components/common/Breadcrumbs";
import StacbotDifference from "../components/stacbot/StacbotDifference";
import StacbotHero from "../components/stacbot/StacbotHero";
import StacbotInAction from "../components/stacbot/StacbotInAction";
import StacbotUses from "../components/stacbot/StacbotUses";
import StacbotWorkingProcess from "../components/stacbot/StacbotWorkingProcess";
const Stacbot = () => {
  return (
    <div className="w-full bg-[#f9f7ef] min-h-screen">
      <div className="container mx-auto px-4 pt-28"><Breadcrumbs className="" items={[["StacBot", "/stacbot"]]} /></div>
      <StacbotHero />
      <StacbotDifference />
      <StacbotInAction />
      <StacbotWorkingProcess />
      <StacbotUses />
    </div>
  );
};

export default Stacbot;
