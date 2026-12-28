import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  FileText,
  Github,
  Linkedin,
  Mail,
  Phone,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="bg-transparent">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-26">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Headline & CTA */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="font-[family-name:var(--font-mono)] text-xs font-medium tracking-wide text-[#4584B6] dark:text-[#6BA5D4]">
              Contact
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-[clamp(2rem,3.6vw,3rem)] font-bold leading-[1.1] tracking-[-0.025em] text-[#14171A] dark:text-[#F0F3F7]">
              Let&apos;s Build Something{' '}
              <span className="relative inline-block">
                <span className="relative z-10 dark:text-[#14171A] dark:px-1.5 dark:py-0.5">
                  Intelligent.
                </span>
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-1 -z-0 h-2.5 bg-[#FFDE57]/80 dark:inset-0 dark:bottom-0 dark:h-auto dark:rounded-[4px] dark:bg-[#FFDE57]"
                />
              </span>
            </h2>
            <p className="mt-5 max-w-md text-[15px] leading-[1.7] text-[#646464] dark:text-[#A0AAB6] sm:text-base">
              I&apos;m interested in opportunities, collaborations and engineering challenges where AI can create meaningful value.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-[#4584B6] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#386E9A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4584B6] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0B0F14] whitespace-nowrap shrink-0"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Start a Conversation
              </a>
              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFileName}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-[#E4E6EA] bg-[#F7F8FA] px-5 py-2.5 text-sm font-medium text-[#14171A] transition-colors hover:border-[#14171A] hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4584B6] dark:border-[#252D38] dark:bg-[#11161D] dark:text-[#F0F3F7] dark:hover:border-[#6BA5D4] dark:hover:bg-[#18202A] whitespace-nowrap shrink-0"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Resume
              </a>
            </div>
          </motion.div>

          {/* Right Direct Details Panel */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-xl border border-[#E4E6EA] bg-white p-6 shadow-[0_10px_28px_-20px_rgba(20,23,26,0.16)] sm:p-7 lg:col-span-6 dark:border-[#252D38] dark:bg-[#11161D] dark:shadow-none"
          >
            <dl className="divide-y divide-[#E4E6EA] dark:divide-[#252D38]">
              {/* Email */}
              <div className="flex items-center justify-between gap-4 pb-4">
                <div className="min-w-0">
                  <dt className="font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-wide text-[#646464] dark:text-[#A0AAB6]">
                    Email
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="break-all text-sm font-semibold text-[#14171A] transition-colors hover:text-[#4584B6] dark:text-[#F0F3F7] dark:hover:text-[#6BA5D4]"
                    >
                      {PROFILE.email}
                    </a>
                  </dd>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-md border border-[#E4E6EA] bg-white px-3 text-xs font-medium text-[#14171A] transition-colors hover:border-[#4584B6] hover:text-[#4584B6] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4584B6] dark:border-[#252D38] dark:bg-[#161D27] dark:text-[#F0F3F7] dark:hover:border-[#6BA5D4] dark:hover:text-[#6BA5D4]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#4584B6] dark:text-[#FFDE57]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              {/* Phone */}
              <div className="flex items-center justify-between gap-4 py-4">
                <div>
                  <dt className="font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-wide text-[#646464] dark:text-[#A0AAB6]">
                    Phone
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={PROFILE.phoneHref}
                      className="font-[family-name:var(--font-mono)] text-sm font-medium tabular-nums text-[#14171A] transition-colors hover:text-[#4584B6] dark:text-[#F0F3F7] dark:hover:text-[#6BA5D4]"
                    >
                      {PROFILE.phone}
                    </a>
                  </dd>
                </div>
                <Phone className="h-4 w-4 shrink-0 text-[#646464] dark:text-[#A0AAB6]" aria-hidden="true" />
              </div>

              {/* LinkedIn */}
              <div className="flex items-center justify-between gap-4 py-4">
                <div className="min-w-0">
                  <dt className="font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-wide text-[#646464] dark:text-[#A0AAB6]">
                    LinkedIn
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={PROFILE.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 break-all text-sm font-medium text-[#4584B6] transition-colors hover:text-[#14171A] dark:text-[#6BA5D4] dark:hover:text-[#FFDE57]"
                    >
                      {PROFILE.linkedinDisplay}
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  </dd>
                </div>
                <Linkedin className="h-4 w-4 shrink-0 text-[#646464] dark:text-[#A0AAB6]" aria-hidden="true" />
              </div>

              {/* GitHub */}
              <div className="flex items-center justify-between gap-4 py-4">
                <div className="min-w-0">
                  <dt className="font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-wide text-[#646464] dark:text-[#A0AAB6]">
                    GitHub
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={PROFILE.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 break-all text-sm font-medium text-[#4584B6] transition-colors hover:text-[#14171A] dark:text-[#6BA5D4] dark:hover:text-[#FFDE57]"
                    >
                      {PROFILE.githubDisplay}
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  </dd>
                </div>
                <Github className="h-4 w-4 shrink-0 text-[#646464] dark:text-[#A0AAB6]" aria-hidden="true" />
              </div>

              {/* Resume */}
              <div className="flex items-center justify-between gap-4 pt-4">
                <div className="min-w-0">
                  <dt className="font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-wide text-[#646464] dark:text-[#A0AAB6]">
                    Resume
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={PROFILE.resumeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-medium text-[#4584B6] transition-colors hover:text-[#14171A] dark:text-[#6BA5D4] dark:hover:text-[#FFDE57]"
                    >
                      View PDF Resume
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  </dd>
                </div>
                <FileText className="h-4 w-4 shrink-0 text-[#646464] dark:text-[#A0AAB6]" aria-hidden="true" />
              </div>
            </dl>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
