import React from "react";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { FamiliarSection } from "./components/FamiliarSection";
import { ProgramSection } from "./components/ProgramSection";
import { HowItWorksSection } from "./components/HowItWorksSection";
import { GuideSection } from "./components/GuideSection";
import { FaqSection } from "./components/FaqSection";
import { FinalCtaSection } from "./components/FinalCtaSection";
import { RegistrationSection } from "./components/RegistrationSection";
import { QuickPaymentSection } from "./components/QuickPaymentSection";
import { Footer } from "./components/Footer";
import { FloatingWhatsApp } from "./components/FloatingWhatsApp";
import { ScrollProgressBar } from "./components/Motifs";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FFF8F3] text-[#5B0D22]">
      <ScrollProgressBar />
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <FamiliarSection />
        <ProgramSection />
        <HowItWorksSection />
        <GuideSection />
        <FaqSection />
        <FinalCtaSection />
        <RegistrationSection />
        <QuickPaymentSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
