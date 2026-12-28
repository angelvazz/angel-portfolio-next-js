import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Angel Mario Vazquez | Full Stack Engineer - C#/.NET & React",
  description:
    "Full Stack Engineer with 5+ years of experience building enterprise CRM and ERP applications using C#, ASP.NET Core, React, TypeScript, AWS, and Microsoft Azure.",
  keywords: [
    "Angel Mario Vazquez",
    "Full Stack Engineer",
    "C#",
    ".NET",
    "ASP.NET Core",
    "React",
    "TypeScript",
    "Next.js",
    "AWS",
    "Azure",
    "Docker",
    "Terraform",
  ],
  alternates: {
    canonical: "https://angelvazz.github.io/angel-portfolio-next-js/",
  },
  openGraph: {
    title: "Angel Mario Vazquez | Full Stack Engineer",
    description: "C#/.NET, React, TypeScript, AWS, and Azure. Professional experience, skills, and projects.",
    url: "https://angelvazz.github.io/angel-portfolio-next-js/",
    siteName: "Angel Mario Vazquez Portfolio",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>{children}</body>
    </html>
  );
}

