"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { formatTelHref, isValidEmail } from "@/lib/utils";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function Contact() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "error" | "prepared">("idle");
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.name.trim().length < 2) {
      next.name = "Please enter your name (at least 2 characters).";
    }
    if (!isValidEmail(form.email)) {
      next.email = "Please enter a valid email address.";
    }
    if (form.subject.trim().length < 3) {
      next.subject = "Please enter a brief subject.";
    }
    if (form.message.trim().length < 10) {
      next.message = "Please enter a message of at least 10 characters.";
    }
    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setStatus("error");
      return;
    }

    const body = [
      `From: ${form.name.trim()} (${form.email.trim()})`,
      "",
      form.message.trim(),
    ].join("\n");

    const mailtoUrl = `mailto:${PORTFOLIO_DATA.email}?subject=${encodeURIComponent(
      form.subject.trim()
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoUrl;
    setStatus("prepared");
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_DATA.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl px-4 pb-24 pt-16 sm:px-6 sm:pt-20 lg:px-8"
    >
      <SectionHeading
        eyebrow="07 / Contact"
        title="Get in Touch"
        description="Reach out directly via email, phone, or social profiles."
      />

      <div className="mt-10 grid gap-6 lg:grid-cols-12">
        {/* Direct Channels */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.32 }}
          className="surface-card flex flex-col justify-between rounded-2xl p-6 sm:p-8 lg:col-span-5"
        >
          <div className="space-y-5">
            <div>
              <h3 className="text-base font-semibold text-zinc-100">
                Direct Contact Information
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                Open to software engineering opportunities, backend/full-stack
                discussions, and project collaboration.
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-zinc-950/60 p-3.5">
                <a
                  href={`mailto:${PORTFOLIO_DATA.email}`}
                  className="flex min-w-0 items-center gap-3 text-sm text-zinc-200 hover:text-white"
                >
                  <Mail
                    className="h-4 w-4 shrink-0 text-sky-400"
                    aria-hidden="true"
                  />
                  <span className="truncate font-mono text-xs sm:text-sm">
                    {PORTFOLIO_DATA.email}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex h-8 shrink-0 items-center gap-1 rounded-md border border-white/10 bg-zinc-900 px-2.5 font-mono text-[11px] text-zinc-300 transition-colors hover:border-white/25 hover:text-white cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={formatTelHref(PORTFOLIO_DATA.phone)}
                className="flex items-center gap-3 rounded-xl border border-white/10 bg-zinc-950/60 p-3.5 text-sm text-zinc-200 transition-colors hover:border-white/20 hover:text-white"
              >
                <Phone
                  className="h-4 w-4 shrink-0 text-sky-400"
                  aria-hidden="true"
                />
                <span className="font-mono text-xs sm:text-sm">
                  {PORTFOLIO_DATA.phone}
                </span>
              </a>

              <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-zinc-950/60 p-3.5 text-sm text-zinc-300">
                <MapPin
                  className="h-4 w-4 shrink-0 text-zinc-400"
                  aria-hidden="true"
                />
                <span className="text-xs sm:text-sm">
                  {PORTFOLIO_DATA.location}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-6 border-t border-white/10 pt-5">
            <div className="mb-3 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
              Developer Profiles
            </div>
            <div className="grid grid-cols-2 gap-3">
              <a
                href={PORTFOLIO_DATA.socials.github.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-xl border border-white/10 bg-zinc-900/70 px-3.5 py-2.5 text-xs font-medium text-zinc-200 transition-colors hover:border-white/25 hover:text-white"
              >
                <Github className="h-4 w-4 text-zinc-400" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={PORTFOLIO_DATA.socials.linkedin.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-xl border border-white/10 bg-zinc-900/70 px-3.5 py-2.5 text-xs font-medium text-zinc-200 transition-colors hover:border-white/25 hover:text-white"
              >
                <Linkedin className="h-4 w-4 text-sky-400" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </motion.div>

        {/* Validated Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.32, delay: 0.06 }}
          className="surface-card rounded-2xl p-6 sm:p-8 lg:col-span-7"
        >
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block font-mono text-xs text-zinc-300"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, name: e.target.value }));
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  placeholder="Your name"
                  aria-invalid={Boolean(errors.name)}
                  className="w-full rounded-lg border border-white/10 bg-zinc-950/80 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-sky-400/60 focus:outline-none focus:ring-2 focus:ring-sky-400/20"
                />
                {errors.name ? (
                  <p className="mt-1 text-xs text-rose-400">{errors.name}</p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block font-mono text-xs text-zinc-300"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, email: e.target.value }));
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  className="w-full rounded-lg border border-white/10 bg-zinc-950/80 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-sky-400/60 focus:outline-none focus:ring-2 focus:ring-sky-400/20"
                />
                {errors.email ? (
                  <p className="mt-1 text-xs text-rose-400">{errors.email}</p>
                ) : null}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block font-mono text-xs text-zinc-300"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                value={form.subject}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, subject: e.target.value }));
                  if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
                }}
                placeholder="Software Engineering Inquiry"
                aria-invalid={Boolean(errors.subject)}
                className="w-full rounded-lg border border-white/10 bg-zinc-950/80 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-sky-400/60 focus:outline-none focus:ring-2 focus:ring-sky-400/20"
              />
              {errors.subject ? (
                <p className="mt-1 text-xs text-rose-400">{errors.subject}</p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block font-mono text-xs text-zinc-300"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                value={form.message}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, message: e.target.value }));
                  if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                }}
                placeholder="Share details about your role, team, or project..."
                aria-invalid={Boolean(errors.message)}
                className="w-full resize-y rounded-lg border border-white/10 bg-zinc-950/80 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-sky-400/60 focus:outline-none focus:ring-2 focus:ring-sky-400/20"
              />
              {errors.message ? (
                <p className="mt-1 text-xs text-rose-400">{errors.message}</p>
              ) : null}
            </div>

            {status === "error" ? (
              <div
                role="alert"
                className="flex items-center gap-2 rounded-lg border border-rose-500/25 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-200"
              >
                <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Please correct the highlighted fields above.</span>
              </div>
            ) : null}

            {status === "prepared" ? (
              <div
                role="status"
                className="flex items-start gap-2 rounded-lg border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-2.5 text-xs text-emerald-200"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  Draft opened in your default email client addressed to{" "}
                  <strong className="font-mono">{PORTFOLIO_DATA.email}</strong>.
                  (No backend mail server is configured on this static site.)
                </span>
              </div>
            ) : null}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <p className="text-[11px] text-zinc-500">
                Submits via your local email client (<code className="font-mono">mailto:</code>).
              </p>
              <Button type="submit" variant="primary" size="md">
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Compose Email</span>
              </Button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
