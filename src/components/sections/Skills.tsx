"use client";

import { motion } from "framer-motion";
import {
  Cpu,
  Database,
  Layout,
  Server,
  TerminalSquare,
  Wrench,
} from "lucide-react";
import { SKILL_CATEGORIES } from "@/data/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SkillBadge } from "@/components/ui/SkillBadge";

const CATEGORY_ICONS: Record<string, typeof Cpu> = {
  programming: TerminalSquare,
  backend: Server,
  frontend: Layout,
  databases: Database,
  "core-cs": Cpu,
  tools: Wrench,
};

export function Skills() {
  return (
    <section
      id="skills"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <SectionHeading
        eyebrow="02 / Technical Stack"
        title="Skills & Core Foundations"
        description="Categorized capabilities across programming languages, backend frameworks, frontend interfaces, relational databases, and computer science fundamentals."
      />

      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {SKILL_CATEGORIES.map((category, index) => {
          const Icon = CATEGORY_ICONS[category.id] ?? Cpu;
          return (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.32, delay: index * 0.05 }}
              className="surface-card surface-card-hover flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-zinc-900 text-sky-400">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-semibold text-zinc-100">
                    {category.title}
                  </h3>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-zinc-400">
                  {category.subtitle}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-2 border-t border-white/8 pt-4">
                {category.skills.map((skill) => (
                  <SkillBadge key={skill} label={skill} />
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
