"use client";

import { useCallback, useState } from "react";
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

  return (
    <div className="relative min-h-screen">
      <ThreeEarthBackground />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar onOpenResumePreview={handleOpenResumePreview} />

        <main id="main-content" className="flex-1">
          <Hero onOpenResumePreview={handleOpenResumePreview} />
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
