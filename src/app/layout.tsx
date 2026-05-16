import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "AI & Cloud Atlas",
    template: "%s | AI & Cloud Atlas",
  },
  description:
    "Plateforme éducative interactive pour maîtriser les architectures Cloud, l'infrastructure IA, les pipelines LLM, le RAG et les agents IA.",
  keywords: [
    "Cloud",
    "IA",
    "LLM",
    "RAG",
    "AI Agents",
    "Infrastructure",
    "Architecture",
  ],
  authors: [{ name: "AI & Cloud Atlas" }],
  openGraph: {
    title: "AI & Cloud Atlas",
    description:
      "Plateforme éducative interactive pour maîtriser les architectures Cloud et l'IA.",
    type: "website",
    locale: "fr_FR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={inter.variable}>
      <body className="bg-slate-950 text-slate-50 antialiased font-sans">
        {children}
      </body>
    </html>
  );
}
