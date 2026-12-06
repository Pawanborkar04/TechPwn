"use client";

import { useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { Button } from "@/components/ui/Button";

interface NavbarProps {
  onOpenResumePreview: () => void;
}

const NAV_ITEMS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Architecture", href: "#architecture" },
  { label: "Contact", href: "#contact" },
];

export function Navbar({ onOpenResumePreview }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/8 bg-[#07080b]/80 backdrop-blur-xl">
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        {/* Brand Monogram */}
        <a
          href="#"
          className="group inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-zinc-900 font-mono text-[11px] font-semibold tracking-wider text-zinc-100 transition-colors group-hover:border-white/30">
            {PORTFOLIO_DATA.initials}
          </span>
          <span className="text-sm font-medium text-zinc-100">
            {PORTFOLIO_DATA.name}
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-2 lg:flex">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="rounded-md px-3 py-1.5 text-xs font-medium text-zinc-400 transition-colors hover:text-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop Resume CTA */}
        <div className="hidden items-center lg:flex">
          <Button
            href={PORTFOLIO_DATA.resumeDownloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="outline"
            size="sm"
            aria-label="Download Resume"
            className="rounded-full px-4"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Download Resume</span>
          </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-zinc-900/70 text-zinc-200 hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 lg:hidden"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          {mobileOpen ? (
            <X className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Menu className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen ? (
        <div className="border-t border-white/8 bg-[#090b10]/95 px-4 py-4 backdrop-blur-xl lg:hidden">
          <ul className="space-y-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-lg px-3 py-2 text-sm font-medium text-zinc-300 transition-colors hover:bg-white/5 hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-wrap gap-2 border-t border-white/10 pt-4">
            <Button
              variant="outline"
              size="sm"
              className="flex-1 rounded-full"
              onClick={() => {
                setMobileOpen(false);
                onOpenResumePreview();
              }}
            >
              <span>Preview Resume</span>
            </Button>
            <Button
              href={PORTFOLIO_DATA.resumeDownloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              size="sm"
              className="flex-1 rounded-full"
              onClick={() => setMobileOpen(false)}
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download Resume</span>
            </Button>
          </div>
        </div>
      ) : null}
    </header>
  );
}
