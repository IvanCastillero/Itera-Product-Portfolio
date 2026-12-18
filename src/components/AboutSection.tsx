"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import {
  aboutContent,
  credentialsContent,
  productPillars,
} from "@/data/content";

export function AboutSection() {
  const { language } = useLanguage();

  return (
    <section
      id="about"
      className="border-t border-[#C3C8C1] bg-[#F5F3EE] scroll-mt-20"
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-12 py-20 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column (4 cols): Background & Credentials Archival Folio */}
          <div className="lg:col-span-4 bg-[#FBF9F4] border border-[#C3C8C1] p-7 sm:p-8 flex flex-col gap-8">
            {/* Education */}
            <div className="flex flex-col gap-4">
              <p className="font-mono text-[11px] uppercase tracking-[1px] text-[#95492C]">
                {credentialsContent.educationLabel[language]}
              </p>

              <div className="flex flex-col divide-y divide-[#C3C8C1]/70">
                {credentialsContent.education.map((edu, idx) => (
                  <div key={idx} className="py-3.5 first:pt-0 last:pb-0 flex flex-col gap-1">
                    <span className="font-headline text-[18px] leading-[24px] font-medium text-[#1B1C19]">
                      {edu.degree[language]}
                    </span>
                    <span className="font-body text-[13px] text-[#434843]">
                      {edu.institution}
                    </span>
                    <span className="font-mono text-[11px] text-[#737872]">
                      {edu.period}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div className="pt-6 border-t border-[#C3C8C1] flex flex-col gap-3">
              <p className="font-mono text-[11px] uppercase tracking-[1px] text-[#273B2C]">
                {credentialsContent.certificationsLabel[language]}
              </p>

              <ul className="flex flex-col gap-2.5">
                {credentialsContent.certifications.map((cert, idx) => (
                  <li
                    key={idx}
                    className="font-body text-[13px] leading-[20px] text-[#434843] pl-3 border-l border-[#C3C8C1]"
                  >
                    {cert[language]}
                  </li>
                ))}
              </ul>
            </div>

            {/* Quiet CV Link */}
            <div className="pt-4 border-t border-[#C3C8C1]">
              <a
                href="/cv.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center pb-0.5 font-body text-[14px] font-medium text-[#273B2C] border-b border-[#273B2C] hover:text-[#95492C] hover:border-[#95492C] transition-colors duration-[240ms]"
              >
                {language === "en"
                  ? "View full resume (PDF)"
                  : "Ver currículum completo (PDF)"}
              </a>
            </div>
          </div>

          {/* Right Column (7 cols, col-start-6): Editorial Quote, Prose & 3 Principles */}
          <div className="lg:col-span-7 lg:col-start-6 flex flex-col gap-6 max-w-[65ch]">
            <p className="font-mono text-[12px] uppercase tracking-[1.2px] text-[#273B2C]">
              {language === "en"
                ? "04 / About & Product Perspective"
                : "04 / Sobre mí y Perspectiva de Producto"}
            </p>

            <blockquote className="font-display text-[28px] leading-[36px] md:text-[38px] md:leading-[46px] tracking-[-0.5px] font-normal text-[#1B1C19]">
              “{aboutContent.leadQuote[language]}”
            </blockquote>

            <div className="flex flex-col gap-4 pt-2">
              {aboutContent.paragraphs[language].map((paragraph, idx) => (
                <p
                  key={idx}
                  className="font-body text-[16px] leading-[27px] text-[#434843]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* 3 Numbered Product Principles */}
            <div
              id="philosophy"
              className="scroll-mt-24 pt-8 mt-4 grid grid-cols-1 sm:grid-cols-3 gap-8 border-t border-[#C3C8C1]"
            >
              {productPillars.map((pillar, idx) => (
                <div key={idx} className="flex flex-col gap-2">
                  <span className="font-mono text-[12px] text-[#95492C]">
                    {pillar.number}
                  </span>
                  <h3 className="font-headline text-[20px] leading-[28px] font-medium text-[#1B1C19]">
                    {pillar.title[language]}
                  </h3>
                  <p className="font-body text-[14px] leading-[22px] text-[#434843]">
                    {pillar.description[language]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
