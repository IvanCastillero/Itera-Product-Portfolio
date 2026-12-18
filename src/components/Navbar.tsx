"use client";

import React, { useState, useEffect } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { siteMetadata, navigationLinks } from "@/data/content";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const { language, setLanguage } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="w-full sticky top-0 z-40 border-b border-[#C3C8C1] bg-[#FBF9F4]">
      <div className="max-w-[1320px] mx-auto px-6 md:px-12 py-4 flex items-center justify-between gap-4">
        {/* Refined Editorial Monogram Seal + Name Lockup */}
        <a
          href="#top"
          className="group flex items-center gap-3.5 text-[#1B1C19] transition-colors duration-[180ms]"
        >
          {/* Editorial Double-Hairline Seal Emblem */}
          <span
            className="relative flex items-center justify-center w-9 h-9 border border-[#273B2C] bg-[#F5F3EE] p-[2px] group-hover:border-[#95492C] transition-colors duration-[180ms]"
            aria-hidden="true"
          >
            <span className="flex items-center justify-center w-full h-full border border-[#C3C8C1] group-hover:border-[#95492C]/40 transition-colors duration-[180ms]">
              <span className="font-display italic text-[16px] leading-none text-[#273B2C] group-hover:text-[#95492C] tracking-tight transition-colors duration-[180ms]">
                IC
              </span>
            </span>
          </span>

          <div className="flex flex-col">
            <span className="font-headline text-[20px] leading-[22px] font-medium text-[#1B1C19] tracking-[-0.2px] group-hover:text-[#273B2C] transition-colors duration-[180ms]">
              {siteMetadata.name}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[1.4px] text-[#95492C] mt-0.5">
              {siteMetadata.role}
            </span>
          </div>
        </a>

        {/* Desktop Navigation + Bilingual ES/EN Toggle */}
        <div className="hidden md:flex items-center gap-8">
          <nav
            aria-label={language === "en" ? "Primary navigation" : "Navegación principal"}
            className="flex items-center gap-7"
          >
            {navigationLinks.map((item) => (
              <a
                key={item.key}
                href={item.href}
                className="font-body text-[14px] font-medium tracking-[0.2px] text-[#434843] hover:text-[#273B2C] transition-colors duration-[180ms]"
              >
                {item.label[language]}
              </a>
            ))}
            <a
              href="/cv.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-[14px] font-medium tracking-[0.2px] text-[#434843] hover:text-[#273B2C] transition-colors duration-[180ms]"
            >
              CV
            </a>
            <a
              href="#contact"
              className="font-body text-[14px] font-medium tracking-[0.2px] text-[#273B2C] border-b border-[#273B2C] pb-0.5 hover:text-[#95492C] hover:border-[#95492C] transition-colors duration-[240ms]"
            >
              {language === "en" ? "Contact" : "Contacto"}
            </a>
          </nav>

          {/* Minimal ES / EN Toggle */}
          <div
            role="group"
            aria-label={language === "en" ? "Language switcher" : "Selector de idioma"}
            className="flex items-center gap-1.5 border-l border-[#C3C8C1] pl-5 font-mono text-[12px] tracking-[0.8px]"
          >
            <button
              type="button"
              onClick={() => setLanguage("es")}
              aria-pressed={language === "es"}
              className={`pb-0.5 transition-colors duration-[180ms] cursor-pointer ${
                language === "es"
                  ? "text-[#273B2C] border-b border-[#273B2C] font-medium"
                  : "text-[#434843] hover:text-[#1B1C19]"
              }`}
            >
              ES
            </button>
            <span className="text-[#C3C8C1]" aria-hidden="true">
              /
            </span>
            <button
              type="button"
              onClick={() => setLanguage("en")}
              aria-pressed={language === "en"}
              className={`pb-0.5 transition-colors duration-[180ms] cursor-pointer ${
                language === "en"
                  ? "text-[#273B2C] border-b border-[#273B2C] font-medium"
                  : "text-[#434843] hover:text-[#1B1C19]"
              }`}
            >
              EN
            </button>
          </div>
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-4">
          <div
            role="group"
            aria-label={language === "en" ? "Language switcher" : "Selector de idioma"}
            className="flex items-center gap-1.5 font-mono text-[12px] tracking-[0.8px]"
          >
            <button
              type="button"
              onClick={() => setLanguage("es")}
              aria-pressed={language === "es"}
              className={`pb-0.5 cursor-pointer ${
                language === "es"
                  ? "text-[#273B2C] border-b border-[#273B2C] font-medium"
                  : "text-[#434843]"
              }`}
            >
              ES
            </button>
            <span className="text-[#C3C8C1]">/</span>
            <button
              type="button"
              onClick={() => setLanguage("en")}
              aria-pressed={language === "en"}
              className={`pb-0.5 cursor-pointer ${
                language === "en"
                  ? "text-[#273B2C] border-b border-[#273B2C] font-medium"
                  : "text-[#434843]"
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={language === "en" ? "Toggle navigation menu" : "Abrir menú de navegación"}
            className="p-1.5 border border-[#C3C8C1] text-[#1B1C19] bg-[#FBF9F4] rounded-[2px]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Flat Archival Menu */}
      {mobileMenuOpen ? (
        <div
          id="mobile-nav-menu"
          className="md:hidden border-t border-[#C3C8C1] bg-[#FBF9F4] px-6 py-6"
        >
          <nav
            aria-label={language === "en" ? "Mobile navigation" : "Navegación móvil"}
            className="flex flex-col divide-y divide-[#C3C8C1]"
          >
            {navigationLinks.map((item) => (
              <a
                key={item.key}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-3.5 text-[15px] font-medium text-[#1B1C19] flex items-center justify-between"
              >
                <span>{item.label[language]}</span>
                <span className="font-mono text-[12px] text-[#95492C]">
                  {item.index}
                </span>
              </a>
            ))}
            <a
              href="/cv.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="py-3.5 text-[15px] font-medium text-[#1B1C19] flex items-center justify-between"
            >
              <span>{language === "en" ? "Resume / CV (PDF)" : "Ver CV (PDF)"}</span>
              <span className="font-mono text-[12px] text-[#273B2C]">PDF</span>
            </a>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="py-3.5 text-[15px] font-medium text-[#273B2C]"
            >
              {language === "en" ? "Contact" : "Contacto"}
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
