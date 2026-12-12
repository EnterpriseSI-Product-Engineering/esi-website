import HeroSlider from "@/components/home/HeroSlider";
import { About3DSection } from "@/components/about";
import OurVision from "@/components/home/OurVision";
import AudiencePaths from "@/components/home/AudiencePaths";
import LatestBlogs from "@/components/home/LatestBlogs";
import CoursesOverview from "@/components/home/CoursesOverview";
import PricingSection from "@/components/pricing/PricingSection";
import TestimonialsSlider from "@/components/home/TestimonialsSlider";
import BookACall from "@/components/home/BookACall";

export default function Home() {
  return (
    <div className="flex flex-col w-full bg-[#f9f7ef] overflow-x-hidden">
      {/* 1. Hero Image Slider */}
      <HeroSlider />

      {/* 2. About Us — AI, EdTech & AI FDE 3D Progression Section */}
      <About3DSection />

      {/* 3. Our Vision */}
      <OurVision />

      {/* 3b. Who we help: enterprise teams vs individual professionals */}
      <AudiencePaths />

      {/* 4. Courses Overview */}
      <CoursesOverview />

      {/* 5. Pricing Plans */}
      <PricingSection isHomePage />

      {/* 6. Testimonials Auto Slider */}
      <TestimonialsSlider />

      {/* 6b. Latest blog posts */}
      <LatestBlogs />

      {/* 7. Book a Call Section */}
      <BookACall />
    </div>
  );
}
