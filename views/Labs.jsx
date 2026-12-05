import LabsHero from "../components/labs/LabsHero";
import LabsList from "../components/labs/LabsList";
import WhyTrainLabs from "../components/labs/WhyTrainLabs";

const Labs = () => {
  return (
    <div className="w-full bg-[#f9f7ef] min-h-screen py-30">
      <LabsHero />
      <LabsList />
      <WhyTrainLabs />
    </div>
  );
};

export default Labs;
