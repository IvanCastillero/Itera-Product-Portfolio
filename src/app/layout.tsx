import type { Metadata } from "next";
import { Crimson_Pro, Commissioner, Source_Code_Pro } from "next/font/google";
import "./globals.css";

const crimsonPro = Crimson_Pro({
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const commissioner = Commissioner({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const sourceCodePro = Source_Code_Pro({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Iván Castillero — Product Manager | Data, Tech & Systems",
  description:
    "Product Manager building digital products where data, technology, and people meet. Enterprise solutions, AI workflows, and Spec-Driven personal projects.",
  keywords: [
    "Iván Castillero",
    "Product Manager",
    "Digital Transformation",
    "Enterprise Solutions",
    "Conversational AI",
    "Systems Thinking",
    "Data Science",
  ],
  authors: [{ name: "Iván Castillero" }],
  openGraph: {
    title: "Iván Castillero — Product Manager",
    description: "Building products where data, technology, and people meet.",
    type: "website",
    locale: "es_PA",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es"
      className={`scroll-smooth ${crimsonPro.variable} ${commissioner.variable} ${sourceCodePro.variable}`}
    >
      <body className="min-h-screen bg-[#FBF9F4] text-[#1B1C19] font-body antialiased selection:bg-[#DFE4DC] selection:text-[#1B1C19]">
        {children}
      </body>
    </html>
  );
}
