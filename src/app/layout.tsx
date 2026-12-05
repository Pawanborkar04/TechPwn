import type { Metadata, Viewport } from "next";
import "./globals.css";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export const viewport: Viewport = {
  themeColor: "#07080b",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: `${PORTFOLIO_DATA.name} — ${PORTFOLIO_DATA.title}`,
    template: `%s | ${PORTFOLIO_DATA.name}`,
  },
  description:
    "Personal software engineering portfolio of Pavan Borkar, a Java Full Stack Developer specializing in Java, Spring Boot, React, REST APIs, and SQL databases.",
  keywords: [
    "Pavan Borkar",
    "Java Full Stack Developer",
    "Spring Boot",
    "React",
    "REST API",
    "MySQL",
    "PostgreSQL",
    "Software Engineer Portfolio",
    "Maharashtra India",
  ],
  authors: [{ name: PORTFOLIO_DATA.name, url: PORTFOLIO_DATA.socials.github.href }],
  creator: PORTFOLIO_DATA.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    title: `${PORTFOLIO_DATA.name} — ${PORTFOLIO_DATA.title}`,
    description:
      "Java Full Stack Developer portfolio showcasing backend systems, React interfaces, software architecture principles, and verified credentials.",
    siteName: `${PORTFOLIO_DATA.name} Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${PORTFOLIO_DATA.name} — ${PORTFOLIO_DATA.title}`,
    description:
      "Java Full Stack Developer | Java · Spring Boot · React · SQL",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#07080b] text-zinc-100 antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-zinc-900 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white focus:ring-2 focus:ring-sky-400"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
