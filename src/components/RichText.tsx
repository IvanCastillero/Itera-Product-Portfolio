"use client";

import React from "react";

interface RichTextProps {
  text: string;
  className?: string;
}

/**
 * Lightweight editorial emphasis renderer for content strings.
 * Supports:
 *   **text** -> medium-weight dark ink emphasis
 *   __text__ -> restrained terracotta editorial underline
 */
export function RichText({ text, className }: RichTextProps) {
  const tokens = text.split(/(\*\*[^*]+\*\*|__[^_]+__)/g);

  return (
    <span className={className}>
      {tokens.map((token, idx) => {
        if (token.startsWith("**") && token.endsWith("**")) {
          return (
            <strong key={idx} className="font-medium text-[#1B1C19]">
              {token.slice(2, -2)}
            </strong>
          );
        }
        if (token.startsWith("__") && token.endsWith("__")) {
          return (
            <span
              key={idx}
              className="text-[#1B1C19] underline decoration-[#95492C]/60 decoration-[1.5px] underline-offset-[3px]"
            >
              {token.slice(2, -2)}
            </span>
          );
        }
        return <React.Fragment key={idx}>{token}</React.Fragment>;
      })}
    </span>
  );
}
