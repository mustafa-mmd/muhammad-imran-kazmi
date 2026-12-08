"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  Linkedin,
  Loader2,
  Mail,
  Phone,
  Send,
} from "lucide-react";
import { portfolioData } from "../data/portfolio";
import { MagneticButton } from "./MagneticButton";
import { SectionHeading } from "./SectionHeading";

type SubmitStatus =
  | { state: "idle" }
  | { state: "submitting" }
  | { state: "success"; message: string }
  | { state: "error"; message: string };

export function ContactSection() {
  const { identity } = portfolioData;
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [status, setStatus] = useState<SubmitStatus>({ state: "idle" });

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [botcheck, setBotcheck] = useState("");

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Clipboard API unavailable; user can still click the link directly
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (name.trim().length < 2) {
      setStatus({
        state: "error",
        message: "Please enter your name (at least 2 characters).",
      });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus({
        state: "error",
        message: "Please provide a valid email address.",
      });
      return;
    }
    if (subject.trim().length < 3) {
      setStatus({
        state: "error",
        message: "Please add a subject (at least 3 characters).",
      });
      return;
    }
    if (message.trim().length < 15) {
      setStatus({
        state: "error",
        message: "Please write a message of at least 15 characters.",
      });
      return;
    }

    setStatus({ state: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
          botcheck,
        }),
      });

      const data = (await response.json()) as { ok?: boolean; error?: string };

      if (!response.ok || !data.ok) {
        setStatus({
          state: "error",
          message:
            data.error ||
            "Could not send message right now. Please reach out directly via email.",
        });
        return;
      }

      setStatus({
        state: "success",
        message:
          "Thank you! Your message has been sent to Muhammad Imran Kazmi.",
      });
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setStatus({
        state: "error",
        message:
          "Network error while sending your message. Please reach out directly via email.",
      });
    }
  };

  return (
    <section
      id="contact"
      className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32"
    >
      <SectionHeading
        index="08"
        label="Contact"
        title="Let’s build intelligent"
        accent="systems together."
        subtitle="Available for agentic AI consulting, research collaborations, invited talks, and workshops."
      />

      <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
        {/* Direct Contact Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="space-y-4"
        >
          {/* Email Card */}
          <div className="glass-card glass-border-gradient flex items-center justify-between gap-4 rounded-2xl p-5">
            <div className="flex min-w-0 items-center gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#7C5CFF]/35 bg-[#7C5CFF]/15 text-[#7C5CFF]">
                <Mail className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="font-[family-name:var(--font-mono)] text-[11px] tracking-wider text-[#8B95B5] uppercase">
                  Email
                </p>
                <a
                  href={`mailto:${identity.email}`}
                  className="block truncate text-sm font-semibold text-[#E8ECF8] transition-colors hover:text-[#22D3EE] sm:text-base"
                >
                  {identity.email}
                </a>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => handleCopy("email", identity.email)}
                aria-label="Copy email address"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#141B33] text-[#8B95B5] transition-colors hover:border-[#22D3EE]/50 hover:text-[#22D3EE]"
              >
                {copiedKey === "email" ? (
                  <Check className="h-4 w-4 text-emerald-400" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
              <a
                href={`mailto:${identity.email}`}
                aria-label="Open email client"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#141B33] text-[#8B95B5] transition-colors hover:border-[#22D3EE]/50 hover:text-[#22D3EE]"
              >
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Phone Cards (Contact section only) */}
          {identity.phones.map((phone) => (
            <div
              key={phone.display}
              className="glass-card flex items-center justify-between gap-4 rounded-2xl p-5"
            >
              <div className="flex min-w-0 items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#22D3EE]/35 bg-[#22D3EE]/12 text-[#22D3EE]">
                  <Phone className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="font-[family-name:var(--font-mono)] text-[11px] tracking-wider text-[#8B95B5] uppercase">
                    Phone
                  </p>
                  <a
                    href={phone.href}
                    className="block truncate text-sm font-semibold text-[#E8ECF8] transition-colors hover:text-[#22D3EE] sm:text-base"
                  >
                    {phone.display}
                  </a>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCopy(phone.display, phone.display)}
                  aria-label={`Copy phone number ${phone.display}`}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#141B33] text-[#8B95B5] transition-colors hover:border-[#22D3EE]/50 hover:text-[#22D3EE]"
                >
                  {copiedKey === phone.display ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
                <a
                  href={phone.href}
                  aria-label={`Call ${phone.display}`}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#141B33] text-[#8B95B5] transition-colors hover:border-[#22D3EE]/50 hover:text-[#22D3EE]"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          ))}

          {/* LinkedIn Card */}
          <div className="glass-card flex items-center justify-between gap-4 rounded-2xl p-5">
            <div className="flex min-w-0 items-center gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#7C5CFF]/35 bg-[#7C5CFF]/15 text-[#7C5CFF]">
                <Linkedin className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="font-[family-name:var(--font-mono)] text-[11px] tracking-wider text-[#8B95B5] uppercase">
                  LinkedIn
                </p>
                <a
                  href={identity.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block truncate text-sm font-semibold text-[#E8ECF8] transition-colors hover:text-[#22D3EE] sm:text-base"
                >
                  m-imran-kazmi-07a285343
                </a>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => handleCopy("linkedin", identity.linkedin)}
                aria-label="Copy LinkedIn profile URL"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#141B33] text-[#8B95B5] transition-colors hover:border-[#22D3EE]/50 hover:text-[#22D3EE]"
              >
                {copiedKey === "linkedin" ? (
                  <Check className="h-4 w-4 text-emerald-400" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
              <a
                href={identity.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open LinkedIn profile in new tab"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#141B33] text-[#8B95B5] transition-colors hover:border-[#22D3EE]/50 hover:text-[#22D3EE]"
              >
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.form
          onSubmit={handleSubmit}
          noValidate
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="glass-card glass-border-gradient relative rounded-3xl p-6 sm:p-8"
        >
          {/* Honeypot field */}
          <div className="sr-only" aria-hidden="true">
            <label htmlFor="contact-botcheck">Leave this field empty</label>
            <input
              id="contact-botcheck"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={botcheck}
              onChange={(e) => setBotcheck(e.target.value)}
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-name"
                className="mb-2 block font-[family-name:var(--font-mono)] text-xs tracking-wider text-[#8B95B5] uppercase"
              >
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                minLength={2}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className="w-full rounded-xl border border-white/10 bg-[#060913]/80 px-4 py-3 text-sm text-[#E8ECF8] placeholder-[#8B95B5]/50 transition-colors focus:border-[#22D3EE] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="mb-2 block font-[family-name:var(--font-mono)] text-xs tracking-wider text-[#8B95B5] uppercase"
              >
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@organization.com"
                className="w-full rounded-xl border border-white/10 bg-[#060913]/80 px-4 py-3 text-sm text-[#E8ECF8] placeholder-[#8B95B5]/50 transition-colors focus:border-[#22D3EE] focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-5">
            <label
              htmlFor="contact-subject"
              className="mb-2 block font-[family-name:var(--font-mono)] text-xs tracking-wider text-[#8B95B5] uppercase"
            >
              Subject
            </label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              required
              minLength={3}
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Agentic AI project, workshop, or research inquiry"
              className="w-full rounded-xl border border-white/10 bg-[#060913]/80 px-4 py-3 text-sm text-[#E8ECF8] placeholder-[#8B95B5]/50 transition-colors focus:border-[#22D3EE] focus:outline-none"
            />
          </div>

          <div className="mt-5">
            <label
              htmlFor="contact-message"
              className="mb-2 block font-[family-name:var(--font-mono)] text-xs tracking-wider text-[#8B95B5] uppercase"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              required
              minLength={15}
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share details about your project, workshop, or collaboration..."
              className="w-full resize-y rounded-xl border border-white/10 bg-[#060913]/80 px-4 py-3 text-sm text-[#E8ECF8] placeholder-[#8B95B5]/50 transition-colors focus:border-[#22D3EE] focus:outline-none"
            />
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <MagneticButton
              type="submit"
              disabled={status.state === "submitting"}
              className="inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-[#7C5CFF] to-[#22D3EE] px-6 py-3.5 text-sm font-semibold text-[#060913] shadow-[0_12px_36px_rgba(124,92,255,0.28)] transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {status.state === "submitting" ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Sending...</span>
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  <span>Send Message</span>
                </>
              )}
            </MagneticButton>

            <span className="font-[family-name:var(--font-mono)] text-[11px] text-[#8B95B5]">
              {identity.location}
            </span>
          </div>

          {status.state === "success" && (
            <p
              role="status"
              className="mt-4 rounded-xl border border-emerald-400/35 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-300"
            >
              {status.message}
            </p>
          )}

          {status.state === "error" && (
            <p
              role="alert"
              className="mt-4 rounded-xl border border-rose-400/35 bg-rose-400/10 px-4 py-3 text-sm text-rose-300"
            >
              {status.message}
            </p>
          )}
        </motion.form>
      </div>
    </section>
  );
}
