import type { Metadata } from "next";
import { Hero }             from "@/components/sections/Hero";
import { TrustBar }         from "@/components/sections/TrustBar";
import { ServicesOverview } from "@/components/sections/ServicesOverview";
import { BeforeAfterSlider }from "@/components/sections/BeforeAfterSlider";
import { WhyChooseUs }      from "@/components/sections/WhyChooseUs";
import { Testimonials }     from "@/components/sections/Testimonials";
import { ServiceArea }      from "@/components/sections/ServiceArea";
import { FAQ }              from "@/components/sections/FAQ";
import { FinalCTA }         from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "Bathtub Refinishing & Reglazing — Livingston, NJ | Line-A-Tub",
  description:
    "Professional bathtub refinishing, reglazing, tile restoration, and handyman services in Livingston, NJ. 15+ years experience. Free quotes. Serving all of Essex County.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <ServicesOverview />
      <BeforeAfterSlider />
      <WhyChooseUs />
      <Testimonials />
      <ServiceArea />
      <FAQ />
      <FinalCTA />
    </>
  );
}
