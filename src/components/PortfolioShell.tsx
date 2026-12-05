"use client";

import { useCallback, useState } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { ThreeEarthBackground } from "@/components/background/ThreeEarthBackground";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Architecture } from "@/components/sections/Architecture";
import { Education } from "@/components/sections/Education";
import { Certifications } from "@/components/sections/Certifications";
import { Contact } from "@/components/sections/Contact";
import { ResumeModal } from "@/components/ui/ResumeModal";
import { BackToTop } from "@/components/ui/BackToTop";

export function PortfolioShell() {
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  const handleOpenResumePreview = useCallback(() => {
    setResumeModalOpen(true);
  }, []);

  const handleDownloadResume = useCallback(async () => {
    try {
      const response = await fetch(PORTFOLIO_DATA.resumeFilePath, {
        method: "HEAD",
      });
      if (response.ok) {
        const anchor = document.createElement("a");
        anchor.href = PORTFOLIO_DATA.resumeFilePath;
        anchor.download = "Pavan_Borkar_Resume.pdf";
        document.body.appendChild(anchor);
        anchor.click();
        document.body.removeChild(anchor);
        return;
      }
    } catch {
      // Fall back to resume preview modal with upload instructions
    }
    setResumeModalOpen(true);
  }, []);

  return (
    <div className="relative min-h-screen">
      <ThreeEarthBackground />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar
          onOpenResumePreview={handleOpenResumePreview}
          onDownloadResume={handleDownloadResume}
        />

        <main id="main-content" className="flex-1">
          <Hero
            onDownloadResume={handleDownloadResume}
            onOpenResumePreview={handleOpenResumePreview}
          />
          <About />
          <Skills />
          <Projects />
          <Architecture />
          <Education />
          <Certifications />
          <Contact />
        </main>

        <Footer />
      </div>

      <BackToTop />

      <ResumeModal
        isOpen={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
      />
    </div>
  );
}
