"use client";

import { useState } from "react";
import {
  AlertTriangle,
  Check,
  Copy,
  Download,
  ExternalLink,
  Mail,
  Send,
} from "lucide-react";
import { siteContent } from "@/data/content";

export function ContactSection() {
  const { owner } = siteContent;
  const [copied, setCopied] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<"ok" | "sending" | "sent" | "error">(
    "ok"
  );
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [mailtoHref, setMailtoHref] = useState<string | null>(null);

  const hasError = status === "error";

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(owner.links.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(null);
    setMailtoHref(null);

    // Honeypot check: silently accept bots without sending
    if (honeypot.trim().length > 0) {
      setStatus("sent");
      return;
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMessage = message.trim();

    if (
      !cleanName ||
      !cleanEmail ||
      !cleanEmail.includes("@") ||
      !cleanEmail.includes(".") ||
      cleanMessage.length < 10
    ) {
      setStatus("error");
      setErrorMessage(
        "Validation failed: enter a name, valid email, and message (min 10 characters)."
      );
      return;
    }

    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${cleanName}`
    );
    const body = encodeURIComponent(
      `Name: ${cleanName}\nReply Email: ${cleanEmail}\n\n${cleanMessage}`
    );
    const fallbackMailto = `mailto:${owner.links.email}?subject=${subject}&body=${body}`;

    setStatus("sending");

    const endpoint =
      owner.links.formSubmitEndpoint ||
      `https://formsubmit.co/ajax/${owner.links.email}`;

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          _replyto: cleanEmail,
          message: cleanMessage,
          _subject: `Portfolio Message from ${cleanName}`,
          _template: "table",
          _captcha: "false",
          _honey: honeypot,
        }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        success?: boolean | string;
        message?: string;
      };

      const isSent =
        res.ok && (data.success === true || data.success === "true");

      if (!isSent) {
        setStatus("error");
        setMailtoHref(fallbackMailto);
        const msg = data.message || "";
        setErrorMessage(
          msg.toLowerCase().includes("activation")
            ? `One-time FormSubmit activation pending: check ${owner.links.email} (Inbox or Spam) for the 'Activate Form' link, click it, then submit again.`
            : msg ||
                "Could not send directly right now. You can use Send via Email App below."
        );
        return;
      }

      setStatus("sent");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
      setMailtoHref(fallbackMailto);
      setErrorMessage(
        "Network error while sending email. You can use Send via Email App below."
      );
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-[1240px] px-5 pr-12 sm:px-8 sm:pr-16 lg:pr-20">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <span className="font-mono-tabular text-xs uppercase tracking-[0.2em] text-[#FF6B42]">
                05 · CONTACT
              </span>
              <h2
                id="contact-heading"
                className="mt-2 font-display text-3xl font-bold tracking-tight text-[#FAFAFA] sm:text-4xl"
              >
                Let&apos;s build next-gen mobility.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                Open to Automotive R&amp;D, Embedded Systems, and Edge AI roles
                as well as graduate research collaborations.
              </p>

              {hasError && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#FF6B42]/60 bg-[#FF6B42]/10 px-3.5 py-1.5 font-mono-tabular text-xs text-[#FF6B42]"
                >
                  <AlertTriangle
                    className="h-4 w-4 text-[#FF4D1C]"
                    aria-hidden="true"
                  />
                  <span>System Status: CHECK ENGINE</span>
                </div>
              )}
            </div>

            <div className="mt-8 space-y-3">
              <div className="studio-box-orange flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#121216] px-4 py-3 text-sm">
                <a
                  href={`mailto:${owner.links.email}`}
                  className="inline-flex items-center gap-2.5 text-[#FAFAFA] hover:text-[#FF6B42]"
                >
                  <Mail className="h-4 w-4 text-[#FF6B42]" aria-hidden="true" />
                  <span className="font-mono-tabular text-xs sm:text-sm">
                    {owner.links.email}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#2DD4BF]/35 bg-white/[0.04] px-3 py-1 font-mono-tabular text-xs text-[#2DD4BF] transition-colors hover:border-[#2DD4BF]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={owner.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="studio-box-teal flex min-h-[46px] items-center justify-between rounded-2xl bg-[#121216] px-4 py-3 text-sm text-[#FAFAFA] hover:text-[#2DD4BF]"
              >
                <span>LinkedIn · in/kishorenarayanansr</span>
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href={owner.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="studio-box-orange flex min-h-[46px] items-center justify-between rounded-2xl bg-[#121216] px-4 py-3 text-sm text-[#FAFAFA] hover:text-[#FF6B42]"
              >
                <span>GitHub · KISHORENARAYANANSR</span>
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href={owner.links.resumePdf}
                download
                className="studio-box-orange flex min-h-[46px] items-center justify-between rounded-2xl bg-[#FF6B42]/10 px-4 py-3 text-sm font-medium text-[#FF6B42] hover:bg-[#FF6B42]/20"
              >
                <span>Download Resume (PDF)</span>
                <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="studio-card-orange rounded-3xl p-7 sm:p-8"
            >
              <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-3">
                <span className="font-mono-tabular text-xs uppercase tracking-wider text-[#A1A1AA]">
                  Send a Message
                </span>
                <span className="font-mono-tabular text-[11px] text-[#2DD4BF]">
                  DIRECT CHANNEL
                </span>
              </div>

              <div className="hidden" aria-hidden="true">
                <label htmlFor="company_website">Company Website</label>
                <input
                  id="company_website"
                  name="company_website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono-tabular text-xs uppercase tracking-wider text-[#A1A1AA]"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Recruiter / Team Lead"
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-white/12 bg-[#09090B] px-3.5 py-2 text-sm text-[#FAFAFA] placeholder:text-[#A1A1AA]/60 focus:border-[#FF4D1C] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono-tabular text-xs uppercase tracking-wider text-[#A1A1AA]"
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
                      placeholder="you@company.com"
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-white/12 bg-[#09090B] px-3.5 py-2 text-sm text-[#FAFAFA] placeholder:text-[#A1A1AA]/60 focus:border-[#FF4D1C] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono-tabular text-xs uppercase tracking-wider text-[#A1A1AA]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Role, embedded/edge-AI project, or inquiry..."
                    className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#09090B] px-3.5 py-2.5 text-sm text-[#FAFAFA] placeholder:text-[#A1A1AA]/60 focus:border-[#FF4D1C] focus:outline-none"
                  />
                </div>

                {errorMessage && (
                  <div
                    role="alert"
                    className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#FF4D1C]/60 bg-[#FF4D1C]/10 px-3.5 py-2.5 text-xs text-[#FAFAFA]"
                  >
                    <div className="flex items-center gap-2">
                      <AlertTriangle
                        className="h-4 w-4 shrink-0 text-[#FF4D1C]"
                        aria-hidden="true"
                      />
                      <span>{errorMessage}</span>
                    </div>
                    {mailtoHref && (
                      <a
                        href={mailtoHref}
                        className="inline-flex items-center gap-1 rounded-full border border-[#FF6B42]/50 bg-[#FF6B42]/15 px-3 py-1 font-mono-tabular text-[11px] font-semibold text-[#FF6B42] hover:bg-[#FF6B42] hover:text-[#09090B]"
                      >
                        <span>Send via Email App</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                )}

                {status === "sent" && (
                  <div
                    role="status"
                    className="flex items-center gap-2 rounded-xl border border-[#2DD4BF]/50 bg-[#2DD4BF]/10 px-3.5 py-2.5 font-mono-tabular text-xs text-[#FAFAFA]"
                  >
                    <Check
                      className="h-4 w-4 shrink-0 text-[#2DD4BF]"
                      aria-hidden="true"
                    />
                    <span>
                      Msg sent! Your message has been sent to {owner.links.email}.
                    </span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#FF6B42] px-6 py-2.5 text-sm font-bold text-[#09090B] shadow-[0_12px_32px_rgba(255,107,66,0.28)] transition-all hover:bg-[#ff825f] disabled:opacity-60"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {status === "sending" ? "Transmitting..." : "Send Message"}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
