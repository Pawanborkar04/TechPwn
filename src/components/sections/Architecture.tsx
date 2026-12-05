"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, CheckCircle2, Info, Layers } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

export function Architecture() {
  const [selectedLayerId, setSelectedLayerId] = useState<string>(
    PORTFOLIO_DATA.referenceArchitecture[0].id
  );

  const activeLayer =
    PORTFOLIO_DATA.referenceArchitecture.find(
      (layer) => layer.id === selectedLayerId
    ) ?? PORTFOLIO_DATA.referenceArchitecture[0];

  return (
    <section
      id="architecture"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <SectionHeading
        eyebrow="04 / Engineering Approach"
        title="How I Engineer Software"
        description="Core engineering principles and a layered full-stack architecture model I use when designing maintainable applications."
      />

      {/* Principles Grid */}
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PORTFOLIO_DATA.engineeringPrinciples.map((principle, index) => (
          <motion.div
            key={principle.title}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.3, delay: index * 0.03 }}
            className="surface-card surface-card-hover rounded-xl p-5"
          >
            <div className="flex items-center gap-2.5">
              <CheckCircle2
                className="h-4 w-4 shrink-0 text-sky-400"
                aria-hidden="true"
              />
              <h3 className="text-sm font-semibold text-zinc-100">
                {principle.title}
              </h3>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-zinc-400 sm:text-sm">
              {principle.description}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Reference Architecture Diagram */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.35 }}
        className="surface-card mt-10 rounded-2xl p-6 sm:p-8"
      >
        <div className="flex flex-col gap-3 border-b border-white/10 pb-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-sky-400/25 bg-sky-500/10 text-sky-300">
              <Layers className="h-4 w-4" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-zinc-100">
                Layered Full-Stack Reference Architecture
              </h3>
              <p className="font-mono text-xs text-zinc-400">
                Select any layer to inspect its responsibilities
              </p>
            </div>
          </div>

          <div className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-zinc-900/80 px-3 py-1 font-mono text-[11px] text-zinc-300">
            <Info className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
            <span>Reference Architecture (Not a Production Deployment)</span>
          </div>
        </div>

        <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Interactive Vertical Flow Diagram */}
          <div className="flex flex-col items-center lg:col-span-7">
            {PORTFOLIO_DATA.referenceArchitecture.map((layer, index) => {
              const isSelected = layer.id === activeLayer.id;
              const isLast =
                index === PORTFOLIO_DATA.referenceArchitecture.length - 1;

              return (
                <div key={layer.id} className="flex w-full flex-col items-center">
                  <button
                    type="button"
                    onClick={() => setSelectedLayerId(layer.id)}
                    aria-pressed={isSelected}
                    className={cn(
                      "flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400",
                      isSelected
                        ? "border-sky-400/50 bg-sky-500/12 text-white shadow-sm shadow-sky-500/10"
                        : "border-white/10 bg-zinc-950/65 text-zinc-300 hover:border-white/25 hover:bg-zinc-900/80"
                    )}
                  >
                    <div>
                      <div className="font-mono text-xs font-semibold sm:text-sm">
                        {layer.name}
                      </div>
                      <div className="text-xs text-zinc-400">{layer.role}</div>
                    </div>
                    <ArrowRight
                      className={cn(
                        "h-4 w-4 shrink-0 transition-transform",
                        isSelected ? "translate-x-0.5 text-sky-300" : "text-zinc-500"
                      )}
                      aria-hidden="true"
                    />
                  </button>

                  {!isLast ? (
                    <div
                      aria-hidden="true"
                      className="flex h-6 items-center justify-center text-zinc-500"
                    >
                      <ArrowDown className="h-3.5 w-3.5" />
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>

          {/* Layer Details Inspector */}
          <div className="rounded-xl border border-white/10 bg-zinc-950/75 p-5 lg:col-span-5">
            <div className="font-mono text-[11px] uppercase tracking-wider text-sky-400">
              Selected Layer
            </div>
            <h4 className="mt-1.5 text-lg font-semibold text-zinc-100">
              {activeLayer.name}
            </h4>
            <p className="mt-1 text-sm text-zinc-400">{activeLayer.role}</p>

            <div className="mt-5 border-t border-white/10 pt-4">
              <div className="mb-2.5 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                Typical Responsibilities
              </div>
              <ul className="space-y-2">
                {activeLayer.examples.map((example) => (
                  <li
                    key={example}
                    className="flex items-center gap-2 rounded-lg border border-white/8 bg-zinc-900/60 px-3 py-2 font-mono text-xs text-zinc-200"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                    <span>{example}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-5 border-t border-white/10 pt-4 text-xs leading-relaxed text-zinc-500">
              Note: This diagram illustrates a standard Spring Boot + React
              reference architecture for clean separation of concerns, rather than
              a live production infrastructure claim.
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
