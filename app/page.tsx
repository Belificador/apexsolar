import { UrgencyBanner, Navbar, Footer } from "@/components/landing/Chrome";
import Hero from "@/components/landing/Hero";
import QuoteForm from "@/components/landing/QuoteForm";
import { EduCards, ProcessSection } from "@/components/landing/Sections";
import TrustMarquee from "@/components/landing/TrustMarquee";
import Faq from "@/components/landing/Faq";
import ScrollProgress from "@/components/motion/ScrollProgress";

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollProgress />
      <UrgencyBanner />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <TrustMarquee />
        <QuoteForm />
        <EduCards />
        <ProcessSection />
        <Faq />
      </main>
      <Footer />
    </div>
  );
}
