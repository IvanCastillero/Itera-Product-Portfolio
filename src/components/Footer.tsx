"use client";

import React, { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { siteMetadata } from "@/data/content";

export function Footer() {
  const { language } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteMetadata.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${siteMetadata.email}`;
    }
  };

  return (
    <footer
      id="contact"
      className="border-t border-[#C3C8C1] bg-[#F0EEE9] scroll-mt-20"
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-12 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
          {/* Left Column: Contact Heading & Email */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            <p className="font-mono text-[12px] uppercase tracking-[1.2px] text-[#273B2C]">
              {language === "en" ? "Contact" : "Contacto"}
            </p>

            <h2 className="font-display text-[32px] leading-[38px] md:text-[52px] md:leading-[58px] tracking-[-1px] font-normal text-[#1B1C19]">
              {language === "en"
                ? "Ready to turn complex problems into measurable impact?"
                : "¿Listo para convertir problemas complejos en impacto medible?"}
            </h2>

            <div className="flex flex-wrap items-baseline gap-6 pt-2">
              <a
                href={`mailto:${siteMetadata.email}`}
                className="font-headline text-[22px] md:text-[28px] leading-[34px] text-[#273B2C] border-b border-[#273B2C] pb-1 hover:text-[#95492C] hover:border-[#95492C] transition-colors duration-[240ms] break-all sm:break-normal"
              >
                {siteMetadata.email}
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="font-mono text-[12px] tracking-[0.8px] uppercase text-[#434843] border-b border-[#C3C8C1] pb-0.5 hover:text-[#273B2C] hover:border-[#273B2C] transition-colors duration-[180ms] cursor-pointer"
              >
                {copied
                  ? language === "en"
                    ? "Copied"
                    : "Copiado"
                  : language === "en"
                  ? "Copy email"
                  : "Copiar correo"}
              </button>
            </div>
          </div>

          {/* Right Column: Quiet Link List & Colophon */}
          <div className="lg:col-span-4 lg:col-start-9 flex flex-col gap-6">
            <ul className="flex flex-col gap-2.5 font-body text-[14px] font-medium tracking-[0.2px] text-[#434843]">
              <li>
                <a
                  href={siteMetadata.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#273B2C] transition-colors duration-[180ms]"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={siteMetadata.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#273B2C] transition-colors duration-[180ms]"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href="/cv.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#273B2C] transition-colors duration-[180ms]"
                >
                  {language === "en" ? "Resume / CV (PDF)" : "Ver CV (PDF)"}
                </a>
              </li>
              <li>
                <a
                  href="#top"
                  className="hover:text-[#273B2C] transition-colors duration-[180ms]"
                >
                  {language === "en" ? "Back to top" : "Volver arriba"}
                </a>
              </li>
            </ul>

            <p className="font-mono text-[12px] leading-[18px] text-[#434843] pt-5 border-t border-[#C3C8C1]">
              {siteMetadata.location[language]} · © {new Date().getFullYear()}{" "}
              {siteMetadata.name}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
