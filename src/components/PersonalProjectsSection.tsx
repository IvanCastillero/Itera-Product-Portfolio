"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { personalProjects, personalProjectsHeader } from "@/data/content";

export function PersonalProjectsSection() {
  const { language } = useLanguage();
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const toggleNote = (id: string) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const featuredProject = personalProjects[0];
  const otherProjects = personalProjects.slice(1);

  return (
    <section
      id="work"
      className="border-t border-[#C3C8C1] bg-[#FBF9F4] scroll-mt-20"
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-12 py-20 md:py-32">
        {/* Asymmetric Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 mb-16 md:mb-24">
          <div className="lg:col-span-4">
            <p className="font-mono text-[12px] uppercase tracking-[1.2px] text-[#273B2C]">
              {language === "en"
                ? "03 / Personal Projects"
                : "03 / Proyectos Personales"}
            </p>
          </div>
          <div className="lg:col-span-8 flex flex-col gap-4">
            <h2 className="font-headline text-[30px] leading-[36px] md:text-[42px] md:leading-[50px] tracking-[-0.5px] font-normal text-[#1B1C19]">
              {language === "en"
                ? "Personal software built through Spec-Driven Development."
                : "Software propio desarrollado mediante Spec-Driven Development."}
            </h2>
            <p className="font-body text-[16px] leading-[26px] text-[#434843] max-w-[65ch]">
              {personalProjectsHeader.description[language]}
            </p>
          </div>
        </div>

        {/* Lead Featured Editorial Spread — Pocket Football (Real Screenshot) */}
        {featuredProject ? (
          <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-20 border-b border-[#C3C8C1]">
            {/* Left Real Gameplay Screenshot (7 cols) */}
            <div className="lg:col-span-7 border border-[#C3C8C1] bg-[#F5F3EE] p-3">
              {featuredProject.images && featuredProject.images.length > 0 ? (
                <div className="overflow-hidden bg-[#1B1C19]">
                  <Image
                    src={featuredProject.images[0]}
                    alt={`${featuredProject.title} gameplay prototype`}
                    width={1200}
                    height={750}
                    className="w-full h-auto object-cover transition-transform duration-[320ms] ease-out hover:scale-[1.015]"
                  />
                </div>
              ) : null}
            </div>

            {/* Right Editorial Narrative (5 cols) */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              <span className="font-mono text-[12px] uppercase tracking-[0.8px] text-[#95492C]">
                {featuredProject.code[language]}
              </span>

              <h3 className="font-headline text-[32px] leading-[38px] font-medium text-[#1B1C19] tracking-[-0.25px]">
                {featuredProject.title}
              </h3>

              <p className="font-body text-[16px] leading-[26px] text-[#1B1C19]">
                {featuredProject.tagline[language]}
              </p>

              <p className="font-body text-[15px] leading-[24px] text-[#434843]">
                {featuredProject.problemHypothesis[language]}
              </p>

              <p className="font-body text-[15px] leading-[24px] text-[#434843]">
                {featuredProject.actionAndArchitecture[language]}
              </p>

              <div className="pt-3 border-t border-[#C3C8C1] flex flex-col gap-2">
                <p className="font-body text-[14px] leading-[22px] text-[#1B1C19]">
                  {featuredProject.resultAndValidation[language]}
                </p>
                {featuredProject.statusNote ? (
                  <p className="font-mono text-[12px] text-[#273B2C]">
                    {featuredProject.statusNote[language]}
                  </p>
                ) : null}
              </div>

              {/* Expandable SDD Decision & Learning */}
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => toggleNote(featuredProject.id)}
                  aria-expanded={Boolean(expandedIds[featuredProject.id])}
                  className="inline-flex items-center gap-2 pb-1 font-body text-[14px] font-medium text-[#273B2C] border-b border-[#273B2C] hover:text-[#95492C] hover:border-[#95492C] transition-colors duration-[240ms] cursor-pointer"
                >
                  <span>
                    {expandedIds[featuredProject.id]
                      ? language === "en"
                        ? "Hide design decision & learning"
                        : "Ocultar decisión de diseño y aprendizaje"
                      : language === "en"
                      ? "Design decision & key learning"
                      : "Decisión de diseño y aprendizaje"}
                  </span>
                  <span className="font-mono text-[11px]">
                    {expandedIds[featuredProject.id] ? "−" : "+"}
                  </span>
                </button>
              </div>

              {expandedIds[featuredProject.id] ? (
                <div className="pt-4 border-t border-[#C3C8C1] flex flex-col gap-3">
                  <p className="font-body text-[14px] leading-[22px] text-[#434843]">
                    {featuredProject.tradeoffNote[language]}
                  </p>
                  <blockquote className="pl-4 border-l-2 border-[#95492C] font-display italic text-[18px] leading-[26px] text-[#1B1C19]">
                    “{featuredProject.keyLearning[language]}”
                  </blockquote>
                </div>
              ) : null}

              <p className="pt-4 border-t border-[#C3C8C1] font-mono text-[12px] leading-[18px] text-[#434843]">
                {featuredProject.stack.join(" · ")}
              </p>
            </div>
          </article>
        ) : null}

        {/* Remaining Personal Projects — Clean 2-Column Editorial Hairline Grid */}
        <div className="pt-16 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
          {otherProjects.map((project) => {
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
                className="border-t border-[#C3C8C1] pt-7 flex flex-col justify-between gap-6"
              >
                <div className="flex flex-col gap-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-mono text-[12px] uppercase tracking-[0.8px] text-[#95492C]">
                      {project.code[language]}
                    </span>
                    {project.featuredMetric ? (
                      <span className="font-mono text-[11px] text-[#273B2C]">
                        {project.featuredMetric[language]}
                      </span>
                    ) : null}
                  </div>

                  <h3 className="font-headline text-[26px] leading-[34px] font-medium text-[#1B1C19]">
                    {project.title}
                  </h3>

                  <p className="font-body text-[15px] leading-[24px] text-[#1B1C19]">
                    {project.tagline[language]}
                  </p>

                  <p className="font-body text-[14px] leading-[23px] text-[#434843]">
                    {project.problemHypothesis[language]}
                  </p>

                  <p className="font-body text-[14px] leading-[23px] text-[#434843]">
                    {project.actionAndArchitecture[language]}
                  </p>

                  <div>
                    <button
                      type="button"
                      onClick={() => toggleNote(project.id)}
                      aria-expanded={isExpanded}
                      className="inline-flex items-center gap-2 pb-0.5 font-body text-[13px] font-medium text-[#273B2C] border-b border-[#C3C8C1] hover:border-[#95492C] hover:text-[#95492C] transition-colors duration-[240ms] cursor-pointer"
                    >
                      <span>
                        {isExpanded
                          ? language === "en"
                            ? "Hide decision & outcome"
                            : "Ocultar decisión y resultado"
                          : language === "en"
                          ? "Design decision & outcome"
                          : "Decisión de diseño y resultado"}
                      </span>
                      <span className="font-mono text-[11px]">
                        {isExpanded ? "−" : "+"}
                      </span>
                    </button>
                  </div>

                  {isExpanded ? (
                    <div className="pt-3 border-t border-[#C3C8C1]/70 flex flex-col gap-2.5">
                      <p className="font-body text-[14px] leading-[22px] text-[#1B1C19]">
                        {project.resultAndValidation[language]}
                      </p>
                      <p className="font-body text-[13px] leading-[21px] text-[#434843]">
                        {project.tradeoffNote[language]}
                      </p>
                      <blockquote className="pl-3.5 border-l-2 border-[#95492C] font-display italic text-[17px] leading-[24px] text-[#1B1C19]">
                        “{project.keyLearning[language]}”
                      </blockquote>
                    </div>
                  ) : null}
                </div>

                <div className="flex flex-col gap-4 pt-4 border-t border-[#C3C8C1]/70">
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
