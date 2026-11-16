import { UrgencyBanner, Navbar, Footer } from "@/components/landing/Chrome";
import { Hero } from "@/components/landing/Hero";
import { EduCards, ProcessSection } from "@/components/landing/Sections";
import Faq from "@/components/landing/Faq";
import QuoteForm from "@/components/landing/QuoteForm";

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <UrgencyBanner />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <QuoteForm />
        <EduCards />
        <ProcessSection />
        <Faq />
      </main>
      <Footer />
    </div>
  );
}
