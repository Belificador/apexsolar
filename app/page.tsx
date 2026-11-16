import { UrgencyBanner, Navbar, Footer } from "@/components/landing/Chrome";
import Hero from "@/components/landing/Hero";
import QuoteForm from "@/components/landing/QuoteForm";
import StickyShowcase, { EduCards } from "@/components/landing/StickyShowcase";
import { ProcessSection } from "@/components/landing/Sections";
import TrustMarquee from "@/components/landing/TrustMarquee";
import Faq from "@/components/landing/Faq";
import ScrollProgress from "@/components/motion/ScrollProgress";
import SmoothScroll from "@/components/motion/SmoothScroll";
import CustomCursor from "@/components/motion/CustomCursor";

export default function LandingPage() {
  return (
    <SmoothScroll>
      <CustomCursor />
      <ScrollProgress />
      <UrgencyBanner />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <TrustMarquee />
        <QuoteForm />
        <StickyShowcase />
        <EduCards />
        <ProcessSection />
        <Faq />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
