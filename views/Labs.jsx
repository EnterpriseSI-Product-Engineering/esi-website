import Breadcrumbs from "@/components/common/Breadcrumbs";
import LabsHero from "../components/labs/LabsHero";
import LabsList from "../components/labs/LabsList";
import WhyTrainLabs from "../components/labs/WhyTrainLabs";

const Labs = () => {
  return (
    <div className="w-full bg-[#f9f7ef] min-h-screen py-30">
      <div className="container mx-auto px-4 pt-28"><Breadcrumbs className="" items={[["AI Labs", "/labs"]]} /></div>
      <LabsHero />
      <LabsList />
      <WhyTrainLabs />
    </div>
  );
};

export default Labs;
