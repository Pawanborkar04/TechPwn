"use client";

import { motion } from "framer-motion";
import { Code2, Database, Server } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

const FOCUS_PILLARS = [
  {
    icon: Server,
    title: "Backend Services & APIs",
    description:
      "Building structured server-side applications and RESTful endpoints with Core Java, Spring Framework, Spring Boot, and Flask.",
  },
  {
    icon: Database,
    title: "Relational Data Modeling",
    description:
      "Working with MySQL, PostgreSQL, Oracle SQL, and PL/SQL for normalized schemas, query design, and reliable persistence.",
  },
  {
    icon: Code2,
    title: "Full-Stack Integration",
    description:
      "Connecting backend services to clean, responsive React, HTML5, CSS3, and JavaScript user interfaces.",
  },
];

export function About() {
  return (
    <section
      id="about"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <SectionHeading
        eyebrow="01 / About"
        title="Engineering Background"
        description="Grounded in Computer Science fundamentals, backend engineering, and practical full-stack application development."
      />

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35 }}
          className="surface-card rounded-2xl p-6 sm:p-8 lg:col-span-7"
        >
          <div className="space-y-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
            {PORTFOLIO_DATA.aboutParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <dl className="mt-8 grid gap-4 border-t border-white/10 pt-6 sm:grid-cols-3">
            {PORTFOLIO_DATA.aboutHighlights.map((item) => (
              <div key={item.label} className="space-y-1">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  {item.label}
                </dt>
                <dd className="text-sm font-medium text-zinc-100">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </motion.div>

        <div className="grid gap-4 lg:col-span-5">
          {FOCUS_PILLARS.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: index * 0.06 }}
                className="surface-card surface-card-hover rounded-2xl p-5"
              >
                <div className="flex items-start gap-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-sky-400/20 bg-sky-500/10 text-sky-300">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-zinc-100">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
