"use client";

import React, { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import {
  enterpriseIntro,
  enterpriseProjects,
  otherEnterpriseWork,
  talks,
} from "@/data/content";
import { RichText } from "@/components/RichText";

export function EnterpriseSection() {
  const { language } = useLanguage();
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const toggleDossier = (id: string) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section
      id="enterprise"
      className="border-t border-[#C3C8C1] bg-[#F5F3EE] scroll-mt-20"
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-12 py-20 md:py-28">
        {/* Harmonious Centered Editorial Section Header */}
        <div className="max-w-3xl mx-auto flex flex-col items-center gap-4 mb-16 md:mb-20">
          <div className="flex items-center justify-center gap-3.5">
            <span className="h-px w-8 bg-[#C3C8C1]" aria-hidden="true" />
            <p className="font-mono text-[12px] uppercase tracking-[1.4px] text-[#273B2C]">
              {language === "en"
                ? "02 / Enterprise Experience"
                : "02 / Experiencia Empresarial"}
            </p>
            <span className="h-px w-8 bg-[#C3C8C1]" aria-hidden="true" />
          </div>

          <h2 className="font-headline text-[30px] leading-[37px] md:text-[42px] md:leading-[50px] tracking-[-0.5px] font-normal text-[#1B1C19] text-center">
            {language === "en"
              ? "Enterprise solutions across Latin America, the Caribbean, and Europe."
              : "Soluciones empresariales en Latinoamérica, el Caribe y Europa."}
          </h2>

          <p className="font-body text-[16px] leading-[26px] text-[#434843] max-w-[58ch] text-justify hyphens-auto">
            <RichText text={enterpriseIntro[language]} />
          </p>
        </div>

        {/* Balanced Full-Height Architectural Folio Spreads (Leaner, Zero Repetition) */}
        <div className="flex flex-col gap-10">
          {enterpriseProjects.map((project, idx) => {
            const isExpanded = Boolean(expandedIds[project.id]);
            const isFlipped = idx % 2 === 1;
            const codeLabel =
              language === "en"
                ? project.code
                : project.code.replace("PROJECT", "PROYECTO");

            return (
              <article
                key={project.id}
                className="border border-[#C3C8C1] bg-[#FBF9F4] overflow-hidden"
              >
                {/* Top Full-Width Folio Index Bar */}
                <div className="px-6 sm:px-8 py-3.5 border-b border-[#C3C8C1] bg-[#F5F3EE]/60 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.9px]">
                  <span className="text-[#95492C] font-medium">
                    {codeLabel} · {project.category[language]}
                  </span>
                  <div className="flex flex-wrap items-center gap-3 text-[#434843]">
                    <span className="text-[#273B2C]">
                      {project.leadershipBadge[language]}
                    </span>
                    <span className="text-[#C3C8C1]" aria-hidden="true">
                      |
                    </span>
                    <span>{project.statusBadge[language]}</span>
                  </div>
                </div>

                {/* Equal-Height 2-Column Split */}
                <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#C3C8C1]">
                  {/* Narrative Column (5 cols) */}
                  <div
                    className={`lg:col-span-5 p-7 sm:p-8 flex flex-col justify-between gap-6 ${
                      isFlipped ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="flex flex-col gap-4">
                      <div>
                        <h3 className="font-headline text-[26px] sm:text-[29px] leading-[34px] font-medium text-[#1B1C19] tracking-[-0.25px] mb-1.5">
                          {project.title[language]}
                        </h3>
                        <p className="font-mono text-[12px] leading-[18px] text-[#273B2C]">
                          {project.role[language]}
                        </p>
                      </div>

                      <ul className="flex flex-col gap-3 pt-1">
                        {project.highlights[language].map((hl, hIdx) => (
                          <li
                            key={hIdx}
                            className="font-body text-[14.5px] leading-[24px] text-[#434843] pl-3.5 border-l border-[#C3C8C1] text-justify hyphens-auto"
                          >
                            <RichText text={hl} />
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4 border-t border-[#C3C8C1]/70 flex flex-col gap-3">
                      <p className="font-mono text-[11px] text-[#737872]">
                        {project.frameworks.join(" · ")}
                      </p>
                      <div>
                        <button
                          type="button"
                          onClick={() => toggleDossier(project.id)}
                          aria-expanded={isExpanded}
                          className="inline-flex items-center gap-2 pb-0.5 font-body text-[13.5px] font-medium text-[#273B2C] border-b border-[#273B2C] hover:text-[#95492C] hover:border-[#95492C] transition-colors duration-[240ms] cursor-pointer"
                        >
                          <span>
                            {isExpanded
                              ? language === "en"
                                ? "Hide PM trade-off & discovery note"
                                : "Ocultar decisión PM y descubrimiento"
                              : language === "en"
                              ? "PM trade-off & discovery note"
                              : "Decisión PM y descubrimiento"}
                          </span>
                          <span className="font-mono text-[11px]">
                            {isExpanded ? "−" : "+"}
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Metrics & Concise PAR Column (7 cols) */}
                  <div
                    className={`lg:col-span-7 p-7 sm:p-8 bg-[#FBF9F4] flex flex-col justify-between gap-6 ${
                      isFlipped ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    {/* 3 Aligned Key Metrics */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pb-5 border-b border-[#C3C8C1]">
                      {project.keyMetrics.map((km, mIdx) => (
                        <div key={mIdx} className="flex flex-col gap-1">
                          <span
                            className={`font-display text-[24px] leading-[28px] tracking-[-0.3px] tabular-nums ${
                              km.tone === "amber"
                                ? "text-[#95492C]"
                                : km.tone === "emerald"
                                ? "text-[#273B2C]"
                                : "text-[#1B1C19]"
                            }`}
                          >
                            {km.value}
                          </span>
                          <span className="font-body text-[13px] font-medium text-[#1B1C19] leading-[18px]">
                            {km.label[language]}
                          </span>
                          {km.sublabel ? (
                            <span className="font-body text-[12px] text-[#434843] leading-[17px]">
                              {km.sublabel[language]}
                            </span>
                          ) : null}
                        </div>
                      ))}
                    </div>

                    {/* Concise Hairline PAR Rows */}
                    <div className="flex flex-col divide-y divide-[#C3C8C1]/70">
                      <div className="pb-3.5 grid grid-cols-1 sm:grid-cols-12 gap-2">
                        <span className="sm:col-span-3 font-mono text-[11px] uppercase tracking-[0.8px] text-[#95492C]">
                          {language === "en" ? "Problem" : "Problema"}
                        </span>
                        <p className="sm:col-span-9 font-body text-[14px] leading-[22px] text-[#434843] text-justify hyphens-auto">
                          <RichText text={project.problem[language]} />
                        </p>
                      </div>

                      <div className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-2">
                        <span className="sm:col-span-3 font-mono text-[11px] uppercase tracking-[0.8px] text-[#1B1C19]">
                          {language === "en" ? "Action" : "Acción"}
                        </span>
                        <p className="sm:col-span-9 font-body text-[14px] leading-[22px] text-[#434843] text-justify hyphens-auto">
                          <RichText text={project.action[language]} />
                        </p>
                      </div>

                      <div className="pt-3.5 grid grid-cols-1 sm:grid-cols-12 gap-2">
                        <span className="sm:col-span-3 font-mono text-[11px] uppercase tracking-[0.8px] text-[#273B2C]">
                          {language === "en" ? "Result" : "Resultado"}
                        </span>
                        <p className="sm:col-span-9 font-body text-[14px] leading-[22px] text-[#1B1C19] text-justify hyphens-auto">
                          <RichText text={project.resultSummary[language]} />
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Full-Width Expanded PM Discovery & Trade-off Drawer */}
                {isExpanded ? (
                  <div className="border-t border-[#C3C8C1] bg-[#F5F3EE]/50 px-7 sm:px-9 py-7 grid grid-cols-1 md:grid-cols-12 gap-8">
                    <div className="md:col-span-5 flex flex-col gap-2">
                      <p className="font-mono text-[11px] uppercase tracking-[0.8px] text-[#273B2C]">
                        {language === "en"
                          ? "Goal & Discovery"
                          : "Objetivo y Descubrimiento"}
                      </p>
                      <p className="font-body text-[14px] leading-[22px] text-[#434843] text-justify hyphens-auto">
                        {project.dossier.goal[language]}{" "}
                        {project.dossier.researchAndDiscovery[language]}
                      </p>
                    </div>

                    <div className="md:col-span-7 flex flex-col gap-4">
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-[0.8px] text-[#95492C] mb-2">
                          {language === "en"
                            ? "Key Decisions & Trade-offs"
                            : "Decisiones Clave y Trade-offs"}
                        </p>
                        <ul className="flex flex-col gap-2">
                          {project.dossier.decisionsAndTradeoffs[language].map(
                            (decision, dIdx) => (
                              <li
                                key={dIdx}
                                className="font-body text-[14px] leading-[22px] text-[#434843] pl-3.5 border-l border-[#C3C8C1] text-justify hyphens-auto"
                              >
                                <RichText text={decision} />
                              </li>
                            )
                          )}
                        </ul>
                      </div>

                      <blockquote className="pl-4 border-l-2 border-[#95492C] font-display italic text-[19px] leading-[28px] text-[#1B1C19]">
                        “{project.dossier.keyLearnings[language]}”
                      </blockquote>
                    </div>
                  </div>
                ) : null}
              </article>
            );
          })}
        </div>

        {/* Other Enterprise Projects (Balanced 3-Column Editorial Band) */}
        <div className="mt-20 pt-12 border-t border-[#C3C8C1]">
          <div className="flex items-center justify-center gap-3 mb-10">
            <span className="h-px w-6 bg-[#C3C8C1]" aria-hidden="true" />
            <p className="font-mono text-[11px] uppercase tracking-[1.2px] text-[#273B2C]">
              {otherEnterpriseWork.title[language]}
            </p>
            <span className="h-px w-6 bg-[#C3C8C1]" aria-hidden="true" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#C3C8C1]">
            {otherEnterpriseWork.items.map((item, idx) => (
              <div
                key={idx}
                className="py-6 md:py-0 md:px-7 first:pt-0 md:first:pl-0 last:pb-0 md:last:pr-0 flex flex-col gap-2"
              >
                <span className="font-mono text-[11px] uppercase tracking-[0.8px] text-[#95492C]">
                  0{idx + 1} · {item.tag[language]}
                </span>
                <h3 className="font-headline text-[20px] leading-[28px] font-medium text-[#1B1C19]">
                  {item.title[language]}
                </h3>
                <p className="font-body text-[14px] leading-[22px] text-[#434843] text-justify hyphens-auto">
                  <RichText text={item[language]} />
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Talks & Webinars Framed Row */}
        <div className="mt-14 border border-[#C3C8C1] bg-[#FBF9F4] p-7 sm:p-9 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 flex flex-col gap-2">
            <p className="font-mono text-[11px] uppercase tracking-[1.1px] text-[#273B2C]">
              {talks.title[language]}
            </p>
            <p className="font-body text-[15px] leading-[25px] text-[#434843] max-w-[52ch] text-justify hyphens-auto">
              <RichText text={talks.intro[language]} />
            </p>
          </div>

          <div className="lg:col-span-6 flex flex-col divide-y divide-[#C3C8C1]">
            {talks.topics.map((topic, idx) => (
              <div
                key={idx}
                className="py-2.5 first:pt-0 last:pb-0 flex items-baseline justify-between gap-4"
              >
                <span className="font-headline text-[18px] leading-[26px] text-[#1B1C19]">
                  {topic[language]}
                </span>
                <span className="font-mono text-[11px] text-[#95492C]">
                  0{idx + 1}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
