"use client";

import { useEffect, useState } from "react";
import {
  AlertCircle,
  Download,
  ExternalLink,
  FileText,
  X,
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { SKILL_CATEGORIES } from "@/data/skills";
import { Button } from "@/components/ui/Button";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type PdfAvailability = "checking" | "available" | "missing";

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const [pdfStatus, setPdfStatus] = useState<PdfAvailability>("checking");

  useEffect(() => {
    if (!isOpen) return;

    let cancelled = false;
    setPdfStatus("checking");

    fetch(PORTFOLIO_DATA.resumeFilePath, { method: "HEAD" })
      .then((res) => {
        if (!cancelled) {
          setPdfStatus(res.ok ? "available" : "missing");
        }
      })
      .catch(() => {
        if (!cancelled) {
          setPdfStatus("missing");
        }
      });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      cancelled = true;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0c0e13] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-sky-400/25 bg-sky-500/10 text-sky-300">
              <FileText className="h-4 w-4" aria-hidden="true" />
            </div>
            <div>
              <h3
                id="resume-modal-title"
                className="text-base font-semibold text-zinc-100"
              >
                Resume Preview — {PORTFOLIO_DATA.name}
              </h3>
              <p className="font-mono text-xs text-zinc-400">
                {PORTFOLIO_DATA.title} · {PORTFOLIO_DATA.location}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {pdfStatus === "available" ? (
              <Button
                href={PORTFOLIO_DATA.resumeFilePath}
                download="Pavan_Borkar_Resume.pdf"
                variant="primary"
                size="sm"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download PDF</span>
              </Button>
            ) : null}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="rounded-lg p-2 text-zinc-400 transition-colors hover:bg-white/5 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="overflow-y-auto p-5 sm:p-6 space-y-5">
          {pdfStatus === "checking" ? (
            <div className="rounded-xl border border-white/10 bg-zinc-900/60 p-4 font-mono text-xs text-zinc-400">
              Checking for uploaded PDF at {PORTFOLIO_DATA.resumeFilePath}...
            </div>
          ) : null}

          {pdfStatus === "available" ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between rounded-xl border border-emerald-400/20 bg-emerald-500/10 px-4 py-2.5 text-xs text-emerald-200">
                <span>PDF resume is available for direct download and preview.</span>
                <a
                  href={PORTFOLIO_DATA.resumeFilePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium underline underline-offset-4 hover:text-white"
                >
                  <span>Open in New Tab</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
              <iframe
                src={PORTFOLIO_DATA.resumeFilePath}
                title="Pavan Borkar Resume PDF Preview"
                className="h-[52vh] w-full rounded-xl border border-white/10 bg-zinc-950"
              />
            </div>
          ) : null}

          {pdfStatus === "missing" ? (
            <div className="rounded-xl border border-amber-400/25 bg-amber-500/10 p-4 text-xs leading-relaxed text-amber-100">
              <div className="flex items-start gap-2.5">
                <AlertCircle
                  className="mt-0.5 h-4 w-4 shrink-0 text-amber-300"
                  aria-hidden="true"
                />
                <div className="space-y-1">
                  <p className="font-medium text-amber-200">
                    Original PDF file not yet uploaded to{" "}
                    <code className="rounded bg-black/30 px-1.5 py-0.5 font-mono">
                      public/resume/Pavan_Borkar_Resume.pdf
                    </code>
                  </p>
                  <p className="text-amber-100/80">
                    To avoid generating a placeholder or synthetic PDF download,
                    direct PDF download activates automatically once your actual
                    resume PDF is placed at that path. Below is the verified
                    summary from your portfolio profile.
                  </p>
                </div>
              </div>
            </div>
          ) : null}

          {/* Verified Profile Summary */}
          <div className="rounded-xl border border-white/10 bg-zinc-950/70 p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
              <div>
                <h4 className="text-base font-semibold text-zinc-100">
                  {PORTFOLIO_DATA.name}
                </h4>
                <p className="text-xs text-zinc-400">
                  {PORTFOLIO_DATA.title} · {PORTFOLIO_DATA.location}
                </p>
              </div>
              <div className="text-right font-mono text-xs text-zinc-400">
                <div>{PORTFOLIO_DATA.email}</div>
                <div>{PORTFOLIO_DATA.phone}</div>
              </div>
            </div>

            <div className="space-y-1.5">
              <h5 className="font-mono text-[11px] uppercase tracking-wider text-sky-400">
                Summary
              </h5>
              <p className="text-xs leading-relaxed text-zinc-300">
                {PORTFOLIO_DATA.aboutParagraphs[0]}{" "}
                {PORTFOLIO_DATA.aboutParagraphs[1]}
              </p>
            </div>

            <div className="space-y-2">
              <h5 className="font-mono text-[11px] uppercase tracking-wider text-sky-400">
                Education
              </h5>
              <div className="grid gap-2 sm:grid-cols-2">
                {PORTFOLIO_DATA.education.map((edu) => (
                  <div
                    key={edu.degree}
                    className="rounded-lg border border-white/8 bg-zinc-900/60 p-3 text-xs"
                  >
                    <div className="font-medium text-zinc-100">{edu.degree}</div>
                    <div className="text-zinc-400">
                      {edu.institution}
                      {edu.location ? `, ${edu.location}` : ""}
                    </div>
                    <div className="mt-1 font-mono text-[11px] text-zinc-400">
                      {edu.period} · {edu.scoreLabel}: {edu.scoreValue}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <h5 className="font-mono text-[11px] uppercase tracking-wider text-sky-400">
                Technical Skills
              </h5>
              <div className="grid gap-2 sm:grid-cols-2">
                {SKILL_CATEGORIES.map((cat) => (
                  <div
                    key={cat.id}
                    className="rounded-lg border border-white/8 bg-zinc-900/50 p-2.5 text-xs"
                  >
                    <span className="font-medium text-zinc-200">{cat.title}: </span>
                    <span className="text-zinc-400">
                      {cat.skills.join(", ")}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <h5 className="font-mono text-[11px] uppercase tracking-wider text-sky-400">
                Certifications & Achievements
              </h5>
              <ul className="space-y-1 text-xs text-zinc-300">
                {PORTFOLIO_DATA.certifications.map((cert) => (
                  <li key={cert.id}>
                    <span className="font-medium text-zinc-100">
                      {cert.issuer}
                    </span>{" "}
                    — {cert.title}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
