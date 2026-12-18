"use client";

import React from "react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { heroContent, portfolioImpact2026, siteMetadata } from "@/data/content";
import { RichText } from "@/components/RichText";

export function Hero() {
  const { language } = useLanguage();

  return (
    <>
      {/* Split Editorial Hero */}
      <section className="w-full border-b border-[#C3C8C1] bg-[#FBF9F4]">
        <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 min-h-[580px]">
          {/* Left Paper Column (7 cols) */}
          <div className="lg:col-span-7 px-6 md:px-12 py-12 md:py-16 flex flex-col justify-between gap-12">
            <div className="flex flex-col gap-6 max-w-2xl pt-2 md:pt-4">
              <div className="flex items-center gap-3">
                <span className="h-px w-6 bg-[#95492C]" aria-hidden="true" />
                <p className="font-mono text-[12px] leading-[16px] uppercase tracking-[1.2px] text-[#95492C]">
                  {heroContent.badge[language]}
                </p>
              </div>

              <h1 className="font-display text-[38px] leading-[44px] sm:text-[52px] sm:leading-[58px] lg:text-[66px] lg:leading-[72px] tracking-[-1.2px] font-normal text-[#1B1C19]">
                {heroContent.headlinePre[language]}{" "}
                <span className="italic text-[#273B2C]">
                  {heroContent.headlineSerif[language]}
                </span>
              </h1>

              <p className="font-body text-[17px] md:text-[18px] leading-[29px] md:leading-[30px] text-[#434843] max-w-[58ch] text-justify hyphens-auto">
                <RichText text={heroContent.subtitle[language]} />
              </p>

              {/* Quiet Editorial Actions */}
              <div className="pt-4 flex flex-wrap items-center gap-6 md:gap-8">
                <a
                  href="#enterprise"
                  className="inline-flex items-center justify-center px-6 py-3.5 bg-[#273B2C] text-white rounded-[2px] font-body text-[14px] font-medium tracking-[0.2px] hover:bg-[#3D5242] transition-colors duration-[180ms]"
                >
                  {heroContent.buttons.exploreWork[language]}
                </a>

                <a
                  href="#work"
                  className="inline-flex items-center py-1 text-[#1B1C19] font-body text-[14px] font-medium tracking-[0.2px] border-b border-[#C3C8C1] hover:border-[#95492C] hover:text-[#95492C] transition-colors duration-[240ms]"
                >
                  {language === "en" ? "Personal Projects" : "Proyectos Personales"}
                </a>

                <a
                  href="/cv.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center py-1 text-[#434843] font-body text-[14px] font-medium tracking-[0.2px] border-b border-[#C3C8C1] hover:border-[#273B2C] hover:text-[#273B2C] transition-colors duration-[240ms]"
                >
                  {heroContent.buttons.viewResume[language]}
                </a>
              </div>
            </div>

            {/* Quiet Location Hairline Footer (No availability tag) */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-[#C3C8C1] font-mono text-[12px] tracking-[0.6px] text-[#434843]">
              <span>{siteMetadata.location[language]}</span>
              <span className="text-[#737872]">
                {language === "en" ? "Product & Systems" : "Producto y Sistemas"}
              </span>
            </div>
          </div>

          {/* Right Archival Portrait Mount (5 cols) */}
          <div className="lg:col-span-5 bg-[#F5F3EE] border-t lg:border-t-0 lg:border-l border-[#C3C8C1] px-6 sm:px-10 py-10 md:py-14 flex flex-col justify-between gap-6">
            <div className="flex-1 flex items-center justify-center">
              <div className="w-full max-w-[370px] border border-[#C3C8C1] bg-[#FBF9F4] p-3">
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#EAE8E3]">
                  <Image
                    src="/images/ivan-portrait.jpg"
                    alt="Iván Castillero, Product Manager"
                    fill
                    priority
                    sizes="(max-width: 1024px) 90vw, 370px"
                    className="object-cover object-top transition-transform duration-[320ms] ease-out hover:scale-[1.015]"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 pt-3 border-t border-[#C3C8C1]/70 font-mono text-[12px] tracking-[0.6px] text-[#434843]">
              <span>
                {language === "en"
                  ? "Iván Castillero · Product & Systems"
                  : "Iván Castillero · Producto y Sistemas"}
              </span>
              <span className="text-[#95492C]">00</span>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          01 / MEASURABLE PORTFOLIO IMPACT
          ===================================================================== */}
      <section
        id="impact"
        className="scroll-mt-20 max-w-[1320px] mx-auto px-6 md:px-12 py-20 md:py-28"
      >
        {/* Harmonious Centered Editorial Section Header */}
        <div className="max-w-3xl mx-auto flex flex-col items-center gap-4 mb-14 md:mb-16">
          <div className="flex items-center justify-center gap-3.5">
            <span className="h-px w-8 bg-[#C3C8C1]" aria-hidden="true" />
            <h2 className="font-mono text-[12px] leading-[16px] uppercase tracking-[1.4px] text-[#273B2C]">
              {language === "en"
                ? "01 / Measurable Portfolio Impact"
                : "01 / Resumen de Impacto Medible"}
            </h2>
            <span className="h-px w-8 bg-[#C3C8C1]" aria-hidden="true" />
          </div>

          <p className="font-headline text-[30px] leading-[37px] md:text-[42px] md:leading-[50px] tracking-[-0.5px] font-normal text-[#1B1C19] text-center">
            {language === "en"
              ? "Verified operational outcomes, clearly separated from projected scale."
              : "Resultados operativos y financieros logrados, separados del potencial a escala."}
          </p>

          <p className="font-body text-[16px] leading-[26px] text-[#434843] max-w-[58ch] text-justify hyphens-auto">
            <RichText text={portfolioImpact2026.subtitle[language]} />
          </p>
        </div>

        {/* Perfectly Aligned 2×2 Architectural Ledger Grid */}
        <div className="border border-[#C3C8C1] bg-[#FBF9F4] grid grid-cols-1 md:grid-cols-2 mb-14">
          {/* Cell 1: Achieved Consolidated Savings */}
          <div className="p-8 md:p-10 border-b border-[#C3C8C1] md:border-r flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] uppercase tracking-[1.1px] text-[#273B2C]">
                {language === "en"
                  ? "Achieved · Consolidated Savings"
                  : "Logrado · Ahorro Operativo Consolidado"}
              </span>
              <span className="font-mono text-[11px] text-[#737872]">01</span>
            </div>

            <span className="font-display text-[38px] leading-[44px] md:text-[50px] md:leading-[56px] tracking-[-1px] text-[#1B1C19] tabular-nums">
              {language === "en" ? "~US$75K–$80K/yr" : "~US$75K–$80K/año"}
            </span>

            <p className="font-body text-[15px] leading-[24px] text-[#434843] text-justify hyphens-auto">
              <RichText
                text={
                  language === "en"
                    ? "**~US$6K–$7K/month** combined across __directly led initiatives__ (~US$4K–$5K/mo) and **co-led observability operations** (~US$2K–$2.5K/mo)."
                    : "**~US$6K–$7K/mes** combinados entre __iniciativas lideradas de principio a fin__ (~US$4K–$5K/mes) y **operaciones co-lideradas** (~US$2K–$2.5K/mes)."
                }
              />
            </p>
          </div>

          {/* Cell 2: Achieved Operational Capacity */}
          <div className="p-8 md:p-10 border-b border-[#C3C8C1] flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] uppercase tracking-[1.1px] text-[#273B2C]">
                {language === "en"
                  ? "Achieved · Operational Capacity"
                  : "Logrado · Capacidad Operativa"}
              </span>
              <span className="font-mono text-[11px] text-[#737872]">02</span>
            </div>

            <span className="font-display text-[38px] leading-[44px] md:text-[50px] md:leading-[56px] tracking-[-1px] text-[#273B2C] tabular-nums">
              {language === "en" ? "1,200+ hrs/mo" : "1.200+ hrs/mes"}
            </span>

            <p className="font-body text-[15px] leading-[24px] text-[#434843] text-justify hyphens-auto">
              <RichText
                text={
                  language === "en"
                    ? "Technical and support capacity freed for __higher-value work__: **~80% fewer manual reporting hours**, **~80 hrs/mo** in back office, and **~30% fewer** observability hours."
                    : "Capacidad técnica y de soporte liberada para __tareas de mayor valor__: **~80% menos horas manuales**, **~80 hrs/mes** en back-office y **~30% menos** horas en observabilidad."
                }
              />
            </p>
          </div>

          {/* Cell 3: Strategic Discovery & Alignment (Honest framing) */}
          <div className="p-8 md:p-10 border-b md:border-b-0 md:border-r border-[#C3C8C1] flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] uppercase tracking-[1.1px] text-[#273B2C]">
                {language === "en"
                  ? "Achieved · Strategic Discovery"
                  : "Logrado · Descubrimiento Estratégico"}
              </span>
              <span className="font-mono text-[11px] text-[#737872]">03</span>
            </div>

            <span className="font-display text-[38px] leading-[44px] md:text-[50px] md:leading-[56px] tracking-[-1px] text-[#1B1C19] tabular-nums">
              {language === "en" ? "~10 Workshops" : "~10 Talleres"}
            </span>

            <p className="font-body text-[15px] leading-[24px] text-[#434843] text-justify hyphens-auto">
              <RichText
                text={
                  language === "en"
                    ? "Supported **initiative discovery and roadmap prioritization** with leadership teams across strategic regional accounts (including public-sector accounts valued around __US$9M__)."
                    : "Apoyé la **priorización y el descubrimiento de iniciativas** con comités directivos en cuentas clave de la región (incluyendo cuentas del sector público de alrededor de __US$9M__)."
                }
              />
            </p>
          </div>

          {/* Cell 4: Combined Portfolio Projected Potential (Open, multi-initiative) */}
          <div className="p-8 md:p-10 bg-[#F5F3EE]/70 flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] uppercase tracking-[1.1px] text-[#95492C]">
                {language === "en"
                  ? "Projected Potential · Portfolio Scale"
                  : "Potencial Proyectado · A Escala"}
              </span>
              <span className="font-mono text-[11px] text-[#95492C]">04</span>
            </div>

            <span className="font-display text-[38px] leading-[44px] md:text-[50px] md:leading-[56px] tracking-[-1px] text-[#95492C] tabular-nums">
              {language === "en" ? "Up to ~US$200K+/yr" : "Hasta ~US$200K+/año"}
            </span>

            <p className="font-body text-[15px] leading-[24px] text-[#434843] text-justify hyphens-auto">
              <RichText
                text={
                  language === "en"
                    ? "Combined annualized savings potential (**up to ~US$18K/month**) across the __full portfolio of automation initiatives__ as active solutions expand to more enterprise contracts."
                    : "Potencial combinado de ahorro anualizado (**hasta ~US$18K/mes**) sumando el __conjunto de iniciativas de automatización__ conforme escalan a más contratos empresariales."
                }
              />
            </p>
          </div>
        </div>

        {/* Balanced 3-Column Regional & Commercial Footprint Row */}
        <div className="border-t border-[#C3C8C1] pt-10">
          <div className="flex items-center justify-center gap-3 mb-8">
            <span className="h-px w-6 bg-[#C3C8C1]" aria-hidden="true" />
            <p className="font-mono text-[11px] uppercase tracking-[1.2px] text-[#434843]">
              {portfolioImpact2026.keyAccountsSummary.title[language]}
            </p>
            <span className="h-px w-6 bg-[#C3C8C1]" aria-hidden="true" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#C3C8C1]">
            {portfolioImpact2026.keyAccountsSummary.items.map((account, idx) => (
              <div
                key={idx}
                className="py-6 md:py-0 md:px-7 first:pt-0 md:first:pl-0 last:pb-0 md:last:pr-0 flex flex-col gap-2"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-headline text-[19px] leading-[26px] font-medium text-[#1B1C19]">
                    {account.client[language]}
                  </span>
                  <span className="font-mono text-[11px] text-[#273B2C] shrink-0">
                    {account.metric[language]}
                  </span>
                </div>
                <p className="font-body text-[14px] leading-[22px] text-[#434843] text-justify hyphens-auto">
                  <RichText text={account.description[language]} />
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
