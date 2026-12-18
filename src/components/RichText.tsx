"use client";

import React from "react";

interface RichTextProps {
  text: string;
  className?: string;
}

/**
 * Lightweight editorial emphasis renderer for content strings.
 * Supports:
 *   **text** -> charcoal semibold emphasis
 *   __text__ -> terracotta accent color + semibold emphasis
 */
export function RichText({ text, className }: RichTextProps) {
  const tokens = text.split(/(\*\*[^*]+\*\*|__[^_]+__)/g);

  return (
    <span className={className}>
      {tokens.map((token, idx) => {
        if (token.startsWith("**") && token.endsWith("**")) {
          return (
            <strong key={idx} className="font-semibold text-[#1B1C19]">
              {token.slice(2, -2)}
            </strong>
          );
        }
        if (token.startsWith("__") && token.endsWith("__")) {
          return (
            <strong key={idx} className="font-semibold text-[#95492C]">
              {token.slice(2, -2)}
            </strong>
          );
        }
        return <React.Fragment key={idx}>{token}</React.Fragment>;
      })}
    </span>
  );
}
