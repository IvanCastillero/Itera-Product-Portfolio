"use client";

import React from "react";
import { LanguageProvider } from "@/context/LanguageContext";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { EnterpriseSection } from "@/components/EnterpriseSection";
import { PersonalProjectsSection } from "@/components/PersonalProjectsSection";
import { AboutSection } from "@/components/AboutSection";
import { Footer } from "@/components/Footer";

function PortfolioContent() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F4] text-[#1B1C19] selection:bg-[#DFE4DC] selection:text-[#1B1C19]">
      {/* Minimal Horizontal Editorial Navigation */}
      <Navbar />

      {/* Main Content Flow — Ma & Kanso Editorial Portfolio */}
      <main id="top" className="flex-1">
        <Hero />
        <EnterpriseSection />
        <PersonalProjectsSection />
        <AboutSection />
      </main>

      {/* Understated Editorial Colophon Footer */}
      <Footer />
    </div>
  );
}

export default function Home() {
  return (
    <LanguageProvider>
      <PortfolioContent />
    </LanguageProvider>
  );
}
