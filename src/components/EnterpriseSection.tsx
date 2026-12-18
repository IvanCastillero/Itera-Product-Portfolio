"use client";

import React, { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import {
  enterpriseIntro,
  enterpriseProjects,
  otherEnterpriseWork,
  talks,
} from "@/data/content";

type FilterScope = "all" | "direct" | "co-led";

export function EnterpriseSection() {
  const { language } = useLanguage();
  const [filterScope, setFilterScope] = useState<FilterScope>("all");
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const toggleDossier = (id: string) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const filteredProjects = enterpriseProjects.filter((project) => {
    if (filterScope === "all") return true;
    return project.leadershipType === filterScope;
  });

  return (
    <section
      id="enterprise"
      className="border-t border-[#C3C8C1] bg-[#F5F3EE] scroll-mt-20"
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-12 py-20 md:py-32">
        {/* Section Header + Minimal Underline Filter */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 md:mb-24">
          <div className="lg:col-span-8 flex flex-col gap-4">
            <p className="font-mono text-[12px] uppercase tracking-[1.2px] text-[#273B2C]">
              {language === "en"
                ? "02 / Enterprise Experience"
                : "02 / Experiencia Empresarial"}
            </p>

            <h2 className="font-headline text-[30px] leading-[36px] md:text-[42px] md:leading-[50px] tracking-[-0.5px] font-normal text-[#1B1C19] max-w-3xl">
              {language === "en"
                ? "Enterprise solutions delivered across Central America, the Caribbean, South America, and Europe."
                : "Soluciones empresariales entregadas en Centroamérica, el Caribe, Sudamérica y Europa."}
            </h2>

            <p className="font-body text-[16px] leading-[26px] text-[#434843] max-w-[65ch]">
              {enterpriseIntro[language]}
            </p>
          </div>

          {/* Minimalist Hairline Scope Filter */}
          <div
            role="group"
            aria-label={
              language === "en"
                ? "Filter projects by leadership scope"
                : "Filtrar proyectos por tipo de liderazgo"
            }
            className="lg:col-span-4 flex flex-wrap lg:justify-end items-center gap-5 font-mono text-[12px] tracking-[0.6px]"
          >
            {(
              [
                {
                  key: "all",
                  en: "All (4)",
                  es: "Todos (4)",
                },
                {
                  key: "direct",
                  en: "Led End-to-End (3)",
                  es: "Liderados (3)",
                },
                {
                  key: "co-led",
                  en: "Co-Led (1)",
                  es: "Co-Liderados (1)",
                },
              ] as const
            ).map((opt) => {
              const active = filterScope === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setFilterScope(opt.key)}
                  aria-pressed={active}
                  className={`pb-1 transition-colors duration-[180ms] cursor-pointer ${
                    active
                      ? "text-[#273B2C] border-b border-[#273B2C] font-medium"
                      : "text-[#434843] hover:text-[#1B1C19]"
                  }`}
                >
                  {opt[language]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Alternating 12-Column Editorial Spreads */}
        <div className="flex flex-col gap-20 md:gap-28">
          {filteredProjects.map((project, idx) => {
            const isExpanded = Boolean(expandedIds[project.id]);
            const isFlipped = idx % 2 === 1;
            const codeLabel =
              language === "en"
                ? project.code
                : project.code.replace("PROJECT", "PROYECTO");

            return (
              <article
                key={project.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start pt-10 border-t border-[#C3C8C1] first:border-t-0 first:pt-0"
              >
                {/* Archival PAR & Impact Folio (6 cols, alternates left/right on desktop) */}
                <div
                  className={`lg:col-span-6 bg-[#FBF9F4] border border-[#C3C8C1] p-6 sm:p-8 flex flex-col gap-6 ${
                    isFlipped ? "lg:order-2 lg:col-start-7" : "lg:order-1"
                  }`}
                >
                  {/* Top Classification Hairline */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#C3C8C1] font-mono text-[11px] uppercase tracking-[0.8px] text-[#434843]">
                    <span className="text-[#273B2C]">
                      {project.leadershipBadge[language]}
                    </span>
                    <span>{project.statusBadge[language]}</span>
                  </div>

                  {/* Key Quantitative Metrics Strip (Crimson Pro tabular-nums) */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pb-6 border-b border-[#C3C8C1]">
                    {project.keyMetrics.map((km, mIdx) => (
                      <div key={mIdx} className="flex flex-col gap-1">
                        <span
                          className={`font-display text-[26px] leading-[30px] tracking-[-0.4px] tabular-nums ${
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

                  {/* Clean Hairline-Separated PAR Summary */}
                  <div className="flex flex-col divide-y divide-[#C3C8C1]/70">
                    <div className="pb-4 grid grid-cols-1 sm:grid-cols-12 gap-2">
                      <span className="sm:col-span-3 font-mono text-[11px] uppercase tracking-[0.8px] text-[#95492C]">
                        {language === "en" ? "Problem" : "Problema"}
                      </span>
                      <p className="sm:col-span-9 font-body text-[14px] leading-[22px] text-[#434843]">
                        {project.problem[language]}
                      </p>
                    </div>

                    <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2">
                      <span className="sm:col-span-3 font-mono text-[11px] uppercase tracking-[0.8px] text-[#1B1C19]">
                        {language === "en" ? "Action" : "Acción"}
                      </span>
                      <p className="sm:col-span-9 font-body text-[14px] leading-[22px] text-[#434843]">
                        {project.action[language]}
                      </p>
                    </div>

                    <div className="pt-4 grid grid-cols-1 sm:grid-cols-12 gap-2">
                      <span className="sm:col-span-3 font-mono text-[11px] uppercase tracking-[0.8px] text-[#273B2C]">
                        {language === "en" ? "Result" : "Resultado"}
                      </span>
                      <p className="sm:col-span-9 font-body text-[14px] leading-[22px] text-[#1B1C19] font-medium">
                        {project.resultSummary[language]}
                      </p>
                    </div>
                  </div>

                  {/* Quiet Frameworks Line */}
                  <p className="pt-4 border-t border-[#C3C8C1] font-mono text-[12px] leading-[18px] text-[#434843]">
                    {project.frameworks.join(" · ")}
                  </p>
                </div>

                {/* Editorial Narrative Column (5 cols) */}
                <div
                  className={`lg:col-span-5 flex flex-col gap-5 ${
                    isFlipped
                      ? "lg:order-1 lg:col-start-1"
                      : "lg:order-2 lg:col-start-8"
                  }`}
                >
                  <span className="font-mono text-[12px] uppercase tracking-[0.8px] text-[#95492C]">
                    {codeLabel} · {project.category[language]}
                  </span>

                  <h3 className="font-headline text-[28px] leading-[36px] font-medium text-[#1B1C19] tracking-[-0.25px]">
                    {project.title[language]}
                  </h3>

                  <p className="font-mono text-[12px] leading-[18px] text-[#273B2C]">
                    {project.role[language]}
                  </p>

                  {/* Key Contributions List */}
                  <ul className="flex flex-col gap-3 pt-1">
                    {project.highlights[language].map((hl, hIdx) => (
                      <li
                        key={hIdx}
                        className="font-body text-[15px] leading-[25px] text-[#434843] pl-4 border-l border-[#C3C8C1]"
                      >
                        {hl}
                      </li>
                    ))}
                  </ul>

                  {/* Quiet Underlined PM Discovery & Trade-off Toggle */}
                  <div className="pt-3">
                    <button
                      type="button"
                      onClick={() => toggleDossier(project.id)}
                      aria-expanded={isExpanded}
                      className="inline-flex items-center gap-2 pb-1 font-body text-[14px] font-medium text-[#273B2C] border-b border-[#273B2C] hover:text-[#95492C] hover:border-[#95492C] transition-colors duration-[240ms] cursor-pointer"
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

                  {/* Expanded Quiet Editorial Note */}
                  {isExpanded ? (
                    <div className="pt-5 border-t border-[#C3C8C1] flex flex-col gap-5">
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-[0.8px] text-[#273B2C] mb-1">
                          {language === "en"
                            ? "Goal & Discovery"
                            : "Objetivo y Descubrimiento"}
                        </p>
                        <p className="font-body text-[14px] leading-[22px] text-[#434843]">
                          {project.dossier.goal[language]}{" "}
                          {project.dossier.researchAndDiscovery[language]}
                        </p>
                      </div>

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
                                className="font-body text-[14px] leading-[22px] text-[#1B1C19]"
                              >
                                — {decision}
                              </li>
                            )
                          )}
                        </ul>
                      </div>

                      <blockquote className="pl-4 border-l-2 border-[#95492C] font-display italic text-[19px] leading-[28px] text-[#1B1C19]">
                        “{project.dossier.keyLearnings[language]}”
                      </blockquote>
                    </div>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>

        {/* Other Enterprise Projects (Hairline 3-Column Editorial List) */}
        <div className="mt-24 pt-12 border-t border-[#C3C8C1]">
          <p className="font-mono text-[12px] uppercase tracking-[1px] text-[#273B2C] mb-8">
            {otherEnterpriseWork.title[language]}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
            {otherEnterpriseWork.items.map((item, idx) => (
              <div key={idx} className="flex flex-col gap-2.5">
                <span className="font-mono text-[11px] uppercase tracking-[0.8px] text-[#95492C]">
                  0{idx + 1} · {item.tag[language]}
                </span>
                <h3 className="font-headline text-[20px] leading-[28px] font-medium text-[#1B1C19]">
                  {item.title[language]}
                </h3>
                <p className="font-body text-[14px] leading-[22px] text-[#434843]">
                  {item[language]}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Talks & Webinars Row */}
        <div className="mt-16 pt-10 border-t border-[#C3C8C1] grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 flex flex-col gap-2">
            <p className="font-mono text-[12px] uppercase tracking-[1px] text-[#273B2C]">
              {talks.title[language]}
            </p>
            <p className="font-body text-[15px] leading-[25px] text-[#434843] max-w-[58ch]">
              {talks.intro[language]}
            </p>
          </div>

          <div className="lg:col-span-6 flex flex-col divide-y divide-[#C3C8C1]">
            {talks.topics.map((topic, idx) => (
              <div
                key={idx}
                className="py-2.5 first:pt-0 flex items-baseline justify-between gap-4"
              >
                <span className="font-headline text-[18px] leading-[26px] text-[#1B1C19]">
                  {topic[language]}
                </span>
                <span className="font-mono text-[11px] text-[#737872]">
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
