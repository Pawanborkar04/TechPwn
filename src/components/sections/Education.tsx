"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Education() {
  return (
    <section
      id="education"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <SectionHeading
        eyebrow="05 / Education"
        title="Academic Foundation"
        description="Formal computer science education and academic performance."
      />

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {PORTFOLIO_DATA.education.map((item, index) => (
          <motion.div
            key={item.degree}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.32, delay: index * 0.08 }}
            className="surface-card surface-card-hover flex flex-col justify-between rounded-2xl p-6"
          >
            <div>
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-400/20 bg-sky-500/10 text-sky-300">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </div>
                <span className="rounded-full border border-white/10 bg-zinc-900/80 px-3 py-1 font-mono text-xs text-zinc-300">
                  {item.period}
                </span>
              </div>

              <h3 className="mt-5 text-lg font-semibold text-zinc-100">
                {item.degree}
              </h3>
              <p className="mt-1 text-sm text-zinc-400">
                {item.institution}
                {item.location ? `, ${item.location}` : ""}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
              <span className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                {item.scoreLabel}
              </span>
              <span className="font-mono text-base font-semibold text-sky-300">
                {item.scoreValue}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
