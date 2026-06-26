import { SiteHeader } from "@/components/SiteHeader";
import { HeroSection } from "@/components/HeroSection";
import { CredBar } from "@/components/CredBar";
import { ModulesSection } from "@/components/ModulesSection";
import StudentResults from "@/components/StudentResults";
import MidCTA from "@/components/MidCTA";
import FailSection from "@/components/FailSection";
import FAQSection from "@/components/FAQSection";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#060606] text-white">
      <SiteHeader />
      <HeroSection />
      <CredBar />
      <ModulesSection />
      <StudentResults />
      <MidCTA />
      <FailSection />
      <FAQSection />
      <FinalCTA />
      <Footer />
    </main>
  );
}
