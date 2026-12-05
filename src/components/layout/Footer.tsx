import { Github, Linkedin, Mail, Phone } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { formatTelHref } from "@/lib/utils";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/8 bg-[#07080b]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-md border border-white/15 bg-zinc-900 font-mono text-[11px] font-semibold text-zinc-100">
              {PORTFOLIO_DATA.initials}
            </span>
            <span className="text-sm font-medium text-zinc-100">
              {PORTFOLIO_DATA.name}
            </span>
            <span className="text-xs text-zinc-500">·</span>
            <span className="text-xs text-zinc-400">{PORTFOLIO_DATA.title}</span>
          </div>
          <p className="font-mono text-xs text-zinc-500">
            {PORTFOLIO_DATA.location} · Built with Next.js, TypeScript, Tailwind CSS &amp; Three.js
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-400">
          <a
            href={`mailto:${PORTFOLIO_DATA.email}`}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-100"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{PORTFOLIO_DATA.email}</span>
          </a>
          <a
            href={formatTelHref(PORTFOLIO_DATA.phone)}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-100"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{PORTFOLIO_DATA.phone}</span>
          </a>
          <a
            href={PORTFOLIO_DATA.socials.github.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-100"
          >
            <Github className="h-3.5 w-3.5" aria-hidden="true" />
            <span>GitHub</span>
          </a>
          <a
            href={PORTFOLIO_DATA.socials.linkedin.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-100"
          >
            <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
            <span>LinkedIn</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
