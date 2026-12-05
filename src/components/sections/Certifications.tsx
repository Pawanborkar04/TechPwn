"use client";

import { motion } from "framer-motion";
import { Award, ExternalLink, Star } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Certifications() {
  return (
    <section
      id="certifications"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <SectionHeading
        eyebrow="06 / Certifications & Achievements"
        title="Verified Credentials"
        description="External coding achievements and course certifications with direct verification links."
      />

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {PORTFOLIO_DATA.certifications.map((cert, index) => {
          const isAchievement = cert.category === "Achievement";
          return (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.32, delay: index * 0.07 }}
              className="surface-card surface-card-hover flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full border border-white/10 bg-zinc-900 px-2.5 py-0.5 font-mono text-[11px] text-zinc-300">
                    {cert.issuer}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-sky-400">
                    {isAchievement ? (
                      <Star className="h-3.5 w-3.5 fill-sky-400/20" aria-hidden="true" />
                    ) : (
                      <Award className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>{cert.category}</span>
                  </span>
                </div>

                <h3 className="mt-4 text-base font-semibold text-zinc-100">
                  {cert.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                  {cert.highlight}
                </p>
              </div>

              <div className="mt-6 border-t border-white/10 pt-4">
                <a
                  href={cert.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-sky-300 transition-colors hover:text-sky-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded"
                >
                  <span>{cert.verificationLabel}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
