import { motion } from 'framer-motion';
import { ABOUT_CONTENT } from '../data/portfolioData';

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-[#E4E6EA] bg-[#F7F8FA]/72 dark:border-[#252D38] dark:bg-[#0E131A]/75"
    >
      <div className="mx-auto max-w-6xl px-5 py-18 sm:px-8 sm:py-24">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12"
        >
          <div className="lg:col-span-5">
            <p className="font-[family-name:var(--font-mono)] text-xs font-medium tracking-wide text-[#4584B6] dark:text-[#6BA5D4]">
              About
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#14171A] dark:text-[#F0F3F7] sm:text-4xl">
              {ABOUT_CONTENT.heading}
            </h2>
          </div>

          <div className="space-y-4 lg:col-span-7">
            {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="max-w-[65ch] text-[15px] leading-[1.75] text-[#646464] dark:text-[#A0AAB6] sm:text-base"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </motion.div>

        {/* Three numbered information blocks */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {ABOUT_CONTENT.pillars.map((pillar, idx) => (
            <motion.div
              key={pillar.number}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between rounded-xl border border-[#E4E6EA] bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#4584B6]/50 dark:border-[#252D38] dark:bg-[#11161D] dark:hover:border-[#6BA5D4]/70"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-[family-name:var(--font-mono)] text-xs font-semibold tabular-nums text-[#4584B6] dark:text-[#6BA5D4]">
                    {pillar.number}
                  </span>
                  <span
                    className={`h-1 w-8 rounded-full ${
                      idx === 1
                        ? 'bg-[#FFDE57]'
                        : idx === 0
                        ? 'bg-[#4584B6]'
                        : 'bg-[#646464]/35 dark:bg-[#A0AAB6]/45'
                    }`}
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-5 font-[family-name:var(--font-display)] text-lg font-semibold text-[#14171A] dark:text-[#F0F3F7]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#646464] dark:text-[#A0AAB6]">
                  {pillar.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
