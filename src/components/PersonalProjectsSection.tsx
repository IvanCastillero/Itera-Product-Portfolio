"use client";

import React, { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { personalProjects, personalProjectsHeader } from "@/data/content";
import { RichText } from "@/components/RichText";

export function PersonalProjectsSection() {
  const { language } = useLanguage();
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const toggleNote = (id: string) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section
      id="work"
      className="border-t border-[#C3C8C1] bg-[#FBF9F4] scroll-mt-20"
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-12 py-20 md:py-28">
        {/* Harmonious Centered Section Header */}
        <div className="max-w-3xl mx-auto flex flex-col items-center gap-4 mb-16 md:mb-20">
          <div className="flex items-center justify-center gap-3.5">
            <span className="h-px w-8 bg-[#C3C8C1]" aria-hidden="true" />
            <p className="font-mono text-[12px] uppercase tracking-[1.4px] text-[#273B2C]">
              {language === "en"
                ? "03 / Personal Projects"
                : "03 / Proyectos Personales"}
            </p>
            <span className="h-px w-8 bg-[#C3C8C1]" aria-hidden="true" />
          </div>

          <h2 className="font-headline text-[30px] leading-[37px] md:text-[42px] md:leading-[50px] tracking-[-0.5px] font-normal text-[#1B1C19] text-center">
            {personalProjectsHeader.title[language]}
          </h2>

          <p className="font-body text-[16px] leading-[26px] text-[#434843] max-w-[58ch] text-justify hyphens-auto">
            <RichText text={personalProjectsHeader.description[language]} />
          </p>
        </div>

        {/* Uniform Symmetrical Grid: All 5 Personal Projects Share Identical Lean Format */}
        <div className="flex flex-wrap justify-center gap-8">
          {personalProjects.map((project) => {
            const hasLiveUrl = Boolean(
              project.liveUrl && project.liveUrl.trim().length > 0
            );
            const hasGithubUrl = Boolean(
              project.githubUrl && project.githubUrl.trim().length > 0
            );
            const isExpanded = Boolean(expandedIds[project.id]);

            return (
              <article
                key={project.id}
                className="w-full md:w-[calc(50%-1rem)] border border-[#C3C8C1] bg-[#FBF9F4] flex flex-col justify-between"
              >
                <div>
                  {/* Uniform Top Classification Bar */}
                  <div className="px-6 sm:px-7 py-3.5 border-b border-[#C3C8C1] bg-[#F5F3EE]/60 flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-[0.9px] text-[#95492C] font-medium">
                      {project.code[language]}
                    </span>
                    {project.featuredMetric ? (
                      <span className="font-mono text-[11px] text-[#273B2C]">
                        {project.featuredMetric[language]}
                      </span>
                    ) : null}
                  </div>

                  {/* Lean, Scannable Editorial Body */}
                  <div className="p-6 sm:p-7 flex flex-col gap-3.5">
                    <h3 className="font-headline text-[26px] leading-[34px] font-medium text-[#1B1C19] tracking-[-0.2px]">
                      {project.title}
                    </h3>

                    <p className="font-body text-[15px] leading-[24px] text-[#434843] text-justify hyphens-auto">
                      <RichText text={project.tagline[language]} />
                    </p>

                    <p className="font-body text-[14px] leading-[23px] text-[#434843] text-justify hyphens-auto">
                      <RichText text={project.actionAndArchitecture[language]} />
                    </p>

                    <div className="pt-1.5">
                      <button
                        type="button"
                        onClick={() => toggleNote(project.id)}
                        aria-expanded={isExpanded}
                        className="inline-flex items-center gap-2 pb-0.5 font-body text-[13px] font-medium text-[#273B2C] border-b border-[#273B2C] hover:border-[#95492C] hover:text-[#95492C] transition-colors duration-[240ms] cursor-pointer"
                      >
                        <span>
                          {isExpanded
                            ? language === "en"
                              ? "Hide hypothesis & decision"
                              : "Ocultar hipótesis y decisión"
                            : language === "en"
                            ? "Hypothesis, decision & learning"
                            : "Hipótesis, decisión y aprendizaje"}
                        </span>
                        <span className="font-mono text-[11px]">
                          {isExpanded ? "−" : "+"}
                        </span>
                      </button>
                    </div>

                    {isExpanded ? (
                      <div className="pt-4 border-t border-[#C3C8C1] flex flex-col gap-3">
                        <p className="font-body text-[13.5px] leading-[22px] text-[#434843] text-justify hyphens-auto">
                          <RichText text={project.problemHypothesis[language]} />
                        </p>
                        <p className="font-body text-[13.5px] leading-[22px] text-[#1B1C19] text-justify hyphens-auto">
                          {project.resultAndValidation[language]}
                        </p>
                        <p className="font-body text-[13px] leading-[21px] text-[#434843]">
                          {project.tradeoffNote[language]}
                        </p>
                        <blockquote className="pl-3.5 border-l-2 border-[#95492C] font-display italic text-[17px] leading-[25px] text-[#1B1C19]">
                          “{project.keyLearning[language]}”
                        </blockquote>
                      </div>
                    ) : null}
                  </div>
                </div>

                {/* Uniform Bottom Stack & Link Band */}
                <div className="px-6 sm:px-7 py-5 border-t border-[#C3C8C1] bg-[#F5F3EE]/40 flex flex-col gap-3.5">
                  <p className="font-mono text-[12px] leading-[18px] text-[#434843]">
                    {project.stack.join(" · ")}
                  </p>

                  {hasLiveUrl || hasGithubUrl ? (
                    <div className="flex flex-wrap items-center gap-6">
                      {hasLiveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-body text-[14px] font-medium text-[#273B2C] border-b border-[#273B2C] pb-0.5 hover:text-[#95492C] hover:border-[#95492C] transition-colors duration-[240ms]"
                        >
                          {language === "en" ? "Live demo" : "Ver demo"}
                        </a>
                      ) : null}

                      {hasGithubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-body text-[14px] font-medium text-[#273B2C] border-b border-[#273B2C] pb-0.5 hover:text-[#95492C] hover:border-[#95492C] transition-colors duration-[240ms]"
                        >
                          {language === "en"
                            ? "Inspect repository on GitHub"
                            : "Ver repositorio en GitHub"}
                        </a>
                      ) : null}
                    </div>
                  ) : (
                    <p className="font-mono text-[12px] text-[#737872]">
                      {project.statusNote
                        ? project.statusNote[language]
                        : language === "en"
                        ? "Private specification · In active development"
                        : "Especificación privada · En desarrollo activo"}
                    </p>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
