import { motion } from 'framer-motion';
import { ArrowDownRight, Github, Linkedin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { AgentFlowVisual } from './AgentFlowVisual';

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[#E4E6EA] bg-transparent"
    >
      {/* Subtle drifting technical grid layer */}
      <div
        className="pointer-events-none absolute -inset-10 tech-grid-bg animate-grid-drift opacity-55"
        aria-hidden="true"
      />
      {/* Gentle edge fade so grid stays understated */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#FAFBFD]/45 dark:to-[#0B0F14]/50"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-22 lg:py-26">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Identity & Headline Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-6"
          >
            <div>
              {/* Identity Header */}
              <div className="mb-6 flex flex-col gap-1.5">
                <p className="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight text-[#14171A] dark:text-[#F0F3F7]">
                  {PROFILE.name}
                </p>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-[#646464] dark:text-[#A0AAB6]">
                  <span className="font-medium text-[#4584B6] dark:text-[#6BA5D4]">
                    {PROFILE.roles[0]}
                  </span>
                  <span aria-hidden="true" className="text-[#CBD1D9] dark:text-[#3A4554]">
                    ·
                  </span>
                  <span>{PROFILE.roles[1]}</span>
                </div>
              </div>

              {/* Main Headline */}
              <h1 className="font-[family-name:var(--font-display)] text-[clamp(2.25rem,4.2vw,3.45rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[#14171A] dark:text-[#F0F3F7]">
                Engineering Intelligent Systems.
                <span className="block mt-1">
                  Solving Problems{' '}
                  <span className="relative inline-block">
                    <span className="relative z-10 dark:text-[#14171A] dark:px-1.5 dark:py-0.5">
                      That Matter.
                    </span>
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-1.5 -z-0 h-3 bg-[#FFDE57]/75 dark:inset-0 dark:bottom-0 dark:h-auto dark:rounded-[4px] dark:bg-[#FFDE57]"
                    />
                  </span>
                </span>
              </h1>

              {/* Supporting Description */}
              <p className="mt-6 max-w-xl text-[15px] leading-[1.7] text-[#646464] dark:text-[#A0AAB6] sm:text-base">
                {PROFILE.heroDescription}
              </p>

              {/* CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#projects"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#4584B6] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#386E9A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4584B6] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0B0F14] whitespace-nowrap shrink-0"
                >
                  Explore My Work
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex min-h-[44px] items-center rounded-md border border-[#E4E6EA] bg-white px-5 py-2.5 text-sm font-medium text-[#14171A] transition-colors hover:border-[#14171A] hover:bg-[#F7F8FA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4584B6] focus-visible:ring-offset-2 dark:border-[#252D38] dark:bg-[#11161D] dark:text-[#F0F3F7] dark:hover:border-[#6BA5D4] dark:hover:bg-[#18202A] dark:focus-visible:ring-offset-[#0B0F14] whitespace-nowrap shrink-0"
                >
                  Connect With Me
                </a>

                <div className="flex items-center gap-2 pl-1">
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Ali Shaikh on GitHub"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#E4E6EA] bg-white text-[#14171A] transition-colors hover:border-[#4584B6] hover:text-[#4584B6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4584B6] dark:border-[#252D38] dark:bg-[#11161D] dark:text-[#F0F3F7] dark:hover:border-[#6BA5D4] dark:hover:text-[#6BA5D4]"
                  >
                    <Github className="h-4 w-4" />
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Ali Shaikh on LinkedIn"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#E4E6EA] bg-white text-[#14171A] transition-colors hover:border-[#4584B6] hover:text-[#4584B6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4584B6] dark:border-[#252D38] dark:bg-[#11161D] dark:text-[#F0F3F7] dark:hover:border-[#6BA5D4] dark:hover:text-[#6BA5D4]"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Subtle expertise indicators strip */}
            <div className="mt-10 border-t border-[#E4E6EA] pt-5 dark:border-[#252D38]">
              <ul
                aria-label="Core areas of focus"
                className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] font-medium text-[#14171A] dark:text-[#E5E9F0]"
              >
                {PROFILE.expertiseIndicators.map((indicator, index) => (
                  <li key={indicator} className="inline-flex items-center gap-2.5">
                    <span
                      className={`h-1.5 w-1.5 rounded-[1px] ${
                        index === 1 ? 'bg-[#FFDE57]' : 'bg-[#4584B6]'
                      }`}
                      aria-hidden="true"
                    />
                    <span>{indicator}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Right Animated Technical Visualization */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <AgentFlowVisual />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
