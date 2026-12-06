"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, Github, Linkedin } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { Button } from "@/components/ui/Button";

interface HeroProps {
  onOpenResumePreview: () => void;
}

export function Hero({ onOpenResumePreview }: HeroProps) {
  return (
    <section
      id="hero"
      className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl items-center px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="max-w-2xl">
        {/* Minimal Identity Pill */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-zinc-900/75 py-1 pl-1.5 pr-3.5 text-xs text-zinc-300">
            <span
              aria-label={`${PORTFOLIO_DATA.name} initials`}
              className="flex h-6 w-6 items-center justify-center rounded-full bg-zinc-800 font-mono text-[10px] font-semibold text-zinc-100"
            >
              {PORTFOLIO_DATA.initials}
            </span>
            <span>{PORTFOLIO_DATA.title}</span>
          </div>
        </motion.div>

        {/* Clean Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.05 }}
          className="mt-6 text-4xl font-semibold tracking-tight text-zinc-50 sm:text-6xl lg:text-[4rem] lg:leading-[1.08]"
        >
          {PORTFOLIO_DATA.name}
        </motion.h1>

        {/* Concise Introduction */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.1 }}
          className="mt-4 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg"
        >
          {PORTFOLIO_DATA.heroIntro}
        </motion.p>

        {/* Two Clean Primary Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.15 }}
          className="mt-8 flex flex-wrap items-center gap-3"
        >
          <Button
            href="#projects"
            variant="primary"
            size="lg"
            className="rounded-full px-6"
          >
            <span>Explore Projects</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>

          <Button
            href={PORTFOLIO_DATA.resumeDownloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="outline"
            size="lg"
            aria-label="Download Resume"
            className="rounded-full px-6"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download Resume</span>
          </Button>
        </motion.div>

        {/* Minimal Inline Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.35, delay: 0.22 }}
          className="mt-8 flex flex-wrap items-center gap-5 text-xs text-zinc-400"
        >
          <a
            href={PORTFOLIO_DATA.socials.github.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded"
          >
            <Github className="h-3.5 w-3.5" aria-hidden="true" />
            <span>GitHub</span>
          </a>

          <a
            href={PORTFOLIO_DATA.socials.linkedin.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded"
          >
            <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
            <span>LinkedIn</span>
          </a>

          <button
            type="button"
            onClick={onOpenResumePreview}
            className="text-zinc-400 transition-colors hover:text-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded cursor-pointer"
          >
            Preview Resume
          </button>
        </motion.div>
      </div>
    </section>
  );
}
