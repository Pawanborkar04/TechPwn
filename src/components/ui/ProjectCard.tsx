"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Cpu,
  ExternalLink,
  FolderGit2,
  Layers,
  ShieldAlert,
} from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { SkillBadge } from "@/components/ui/SkillBadge";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const [isExpanded, setIsExpanded] = useState(index === 0);
  const isPlaceholder = project.status === "placeholder";

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35, delay: index * 0.08 }}
      className={cn(
        "surface-card surface-card-hover rounded-2xl p-6 sm:p-8",
        isPlaceholder && "border-dashed border-white/15"
      )}
    >
      <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px]",
                isPlaceholder
                  ? "border-amber-400/25 bg-amber-500/10 text-amber-200"
                  : "border-sky-400/25 bg-sky-500/10 text-sky-300"
              )}
            >
              {isPlaceholder ? (
                <AlertTriangle className="h-3 w-3" aria-hidden="true" />
              ) : (
                <FolderGit2 className="h-3 w-3" aria-hidden="true" />
              )}
              <span>{project.statusLabel}</span>
            </span>
          </div>

          <div>
            <h3 className="text-xl font-semibold tracking-tight text-zinc-50 sm:text-2xl">
              {project.title}
            </h3>
            <p className="mt-0.5 font-mono text-xs text-zinc-400">
              {project.subtitle}
            </p>
          </div>

          <p className="max-w-3xl text-sm leading-relaxed text-zinc-300 sm:text-base">
            {project.summary}
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2.5">
          {project.githubUrl ? (
            <Button
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="outline"
              size="sm"
            >
              <span>GitHub Repository</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Button>
          ) : (
            <span className="inline-flex h-9 items-center rounded-lg border border-dashed border-white/15 bg-zinc-900/50 px-3 font-mono text-xs text-zinc-400">
              Repository URL Pending
            </span>
          )}

          {project.liveDemoUrl ? (
            <Button
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              size="sm"
            >
              <span>Live Demo</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </Button>
          ) : null}

          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsExpanded((prev) => !prev)}
            aria-expanded={isExpanded}
            aria-controls={`project-details-${project.id}`}
          >
            <span>{isExpanded ? "Hide Architecture" : "Engineering Details"}</span>
            {isExpanded ? (
              <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </Button>
        </div>
      </div>

      {/* Tech Stack */}
      <div className="mt-5 flex flex-wrap gap-2">
        {project.techStack.map((tech) => (
          <SkillBadge
            key={tech}
            label={tech}
            tone={isPlaceholder ? "muted" : "default"}
          />
        ))}
      </div>

      {project.verificationNote ? (
        <div className="mt-5 rounded-xl border border-amber-400/20 bg-amber-500/5 px-4 py-3 text-xs leading-relaxed text-amber-200/90">
          {project.verificationNote}
        </div>
      ) : null}

      {/* Expandable Engineering Breakdown */}
      {isExpanded ? (
        <div
          id={`project-details-${project.id}`}
          className="mt-6 grid gap-5 border-t border-white/10 pt-6 md:grid-cols-2"
        >
          <div className="space-y-4">
            <div className="rounded-xl border border-white/8 bg-zinc-950/60 p-4">
              <div className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-zinc-400">
                <ShieldAlert className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                <span>Problem Statement</span>
              </div>
              <p className="text-sm leading-relaxed text-zinc-300">
                {project.problemStatement}
              </p>
            </div>

            <div className="rounded-xl border border-white/8 bg-zinc-950/60 p-4">
              <div className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-zinc-400">
                <Cpu className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                <span>Technical Approach</span>
              </div>
              <p className="text-sm leading-relaxed text-zinc-300">
                {project.technicalApproach}
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-xl border border-white/8 bg-zinc-950/60 p-4">
              <div className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-zinc-400">
                <Layers className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                <span>Architecture Overview</span>
              </div>
              <ul className="space-y-2 text-sm text-zinc-300">
                {project.architectureOverview.map((item) => (
                  <li key={item} className="flex items-start gap-2 leading-relaxed">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-sky-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-white/8 bg-zinc-950/60 p-4">
              <div className="mb-2 font-mono text-xs uppercase tracking-wider text-zinc-400">
                Engineering Challenges & Implemented Scope
              </div>
              <ul className="space-y-2 text-sm text-zinc-300">
                {project.engineeringChallenges.map((challenge) => (
                  <li
                    key={challenge}
                    className="flex items-start gap-2 leading-relaxed"
                  >
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-500" />
                    <span>{challenge}</span>
                  </li>
                ))}
              </ul>
              {!isPlaceholder ? (
                <div className="mt-3 border-t border-white/8 pt-3">
                  <div className="mb-1.5 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                    Verified Features
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {project.implementedCapabilities.map((cap) => (
                      <span
                        key={cap}
                        className="rounded border border-white/10 bg-zinc-900 px-2 py-0.5 text-xs text-zinc-300"
                      >
                        {cap}
                      </span>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </motion.article>
  );
}
