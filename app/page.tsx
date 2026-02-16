import CTASection from "./components/CTASection";
import HeroSection from "./components/HeroSection";
import HowItWorks from "./components/HowItWorks";
import LeadsSection from "./components/LeadsSection";
import StatsSection from "./components/StatsSection";
import Testimonials from "./components/Testimonials";
import WhyChooseUs from "./components/WhyChooseUs";


export default function Home() {
  return (
    <>
      <HeroSection />
   <LeadsSection/>
<WhyChooseUs/>
      <HowItWorks />
      <StatsSection/>
      <Testimonials />
      <CTASection />
    </>
  );
}
