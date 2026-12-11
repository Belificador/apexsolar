import { Cintillo, Footer, Navbar, UrgencyBanner } from "@/components/landing/Chrome";
import Hero from "@/components/landing/Hero";
import SolarExperience from "@/components/landing/SolarExperience";
import TrackingSection from "@/components/landing/TrackingSection";
import StickyShowcase, { EduCards } from "@/components/landing/StickyShowcase";
import { ImpactStats, ProcessSection } from "@/components/landing/Sections";
import TrustMarquee from "@/components/landing/TrustMarquee";
import Faq from "@/components/landing/Faq";
import ScrollProgress from "@/components/motion/ScrollProgress";
import SmoothScroll from "@/components/motion/SmoothScroll";

export default function LandingPage() {
  return (
    <SmoothScroll>
      <ScrollProgress />
      <UrgencyBanner />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <TrustMarquee />
        <ImpactStats />
        <SolarExperience />
        <TrackingSection />
        <ProcessSection />
        <StickyShowcase />
        <EduCards />
        <Faq />
      </main>
      <Cintillo />
      <Footer />
    </SmoothScroll>
  );
}
