import { cn } from "@/lib/utils";

interface SkillBadgeProps {
  label: string;
  tone?: "default" | "accent" | "muted";
  className?: string;
}

const TONE_CLASSES = {
  default:
    "border-white/10 bg-zinc-900/75 text-zinc-200 hover:border-white/20 hover:bg-zinc-800/80",
  accent:
    "border-sky-400/25 bg-sky-500/10 text-sky-200 hover:border-sky-400/40",
  muted:
    "border-amber-400/25 bg-amber-500/10 text-amber-200",
};

export function SkillBadge({
  label,
  tone = "default",
  className,
}: SkillBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border px-2.5 py-1 font-mono text-xs transition-colors",
        TONE_CLASSES[tone],
        className
      )}
    >
      {label}
    </span>
  );
}
