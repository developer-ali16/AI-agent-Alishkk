import { motion } from 'framer-motion';
import { CERTIFICATIONS, EDUCATION, EXPERIENCE } from '../data/portfolioData';

export function JourneySection() {
  return (
    <section
      id="journey"
      className="border-b border-[#E4E6EA] bg-[#F7F8FA]/72 dark:border-[#252D38] dark:bg-[#0E131A]/75"
    >
      <div className="mx-auto max-w-6xl px-5 py-18 sm:px-8 sm:py-24">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="font-[family-name:var(--font-mono)] text-xs font-medium tracking-wide text-[#4584B6] dark:text-[#6BA5D4]">
            Background
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#14171A] dark:text-[#F0F3F7] sm:text-4xl">
            Engineering Journey
          </h2>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Clean Vertical Timeline: Experience & Education */}
          <div className="lg:col-span-5">
            <ol className="relative space-y-8 border-l border-[#D4D8DF] pl-6 dark:border-[#2E3846]">
              {EXPERIENCE.map((item, idx) => (
                <motion.li
                  key={item.role}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  className="relative"
                >
                  <span
                    className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-[2px] border border-[#14171A]/20 bg-[#FFDE57]"
                    aria-hidden="true"
                  />
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
                    <span className="font-[family-name:var(--font-mono)] font-medium text-[#4584B6] dark:text-[#6BA5D4]">
                      Experience
                    </span>
                    <span aria-hidden="true" className="text-[#CBD1D9] dark:text-[#3A4554]">
                      ·
                    </span>
                    <span className="font-[family-name:var(--font-mono)] text-[#646464] dark:text-[#A0AAB6]">
                      Status: {item.period}
                    </span>
                  </div>
                  <h3 className="mt-2 font-[family-name:var(--font-display)] text-xl font-bold text-[#14171A] dark:text-[#F0F3F7]">
                    {item.role}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-[#646464] dark:text-[#A0AAB6]">
                    {item.organization}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#646464] dark:text-[#A0AAB6]">
                    {item.description}
                  </p>
                </motion.li>
              ))}

              {EDUCATION.map((item, idx) => (
                <motion.li
                  key={item.degree}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.4, delay: (idx + 1) * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="relative"
                >
                  <span
                    className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-[2px] bg-[#4584B6]"
                    aria-hidden="true"
                  />
                  <p className="font-[family-name:var(--font-mono)] text-xs font-medium text-[#4584B6] dark:text-[#6BA5D4]">
                    Education
                  </p>
                  <h3 className="mt-2 font-[family-name:var(--font-display)] text-xl font-bold text-[#14171A] dark:text-[#F0F3F7]">
                    {item.degree}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-[#646464] dark:text-[#A0AAB6]">
                    {item.institution}
                  </p>
                  <p className="mt-1 text-sm text-[#646464] dark:text-[#A0AAB6]">{item.location}</p>
                </motion.li>
              ))}
            </ol>
          </div>

          {/* Certifications & Technical Recognition 2x2 Grid */}
          <div className="lg:col-span-7">
            <h3 className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.08em] text-[#646464] dark:text-[#A0AAB6]">
              Certifications &amp; Technical Recognition
            </h3>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {CERTIFICATIONS.map((cert, idx) => (
                <motion.article
                  key={cert.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.38, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col justify-between rounded-xl border border-[#E4E6EA] bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#4584B6]/60 dark:border-[#252D38] dark:bg-[#11161D] dark:hover:border-[#6BA5D4]/70"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`h-1.5 w-6 rounded-[2px] ${
                          idx % 2 === 0 ? 'bg-[#4584B6]' : 'bg-[#FFDE57]'
                        }`}
                        aria-hidden="true"
                      />
                      <span className="font-[family-name:var(--font-mono)] text-[11px] tabular-nums text-[#646464] dark:text-[#A0AAB6]">
                        0{idx + 1}
                      </span>
                    </div>
                    <h4 className="mt-4 font-[family-name:var(--font-display)] text-base font-semibold leading-snug text-[#14171A] dark:text-[#F0F3F7]">
                      {cert.title}
                    </h4>
                    <p className="mt-2 font-[family-name:var(--font-mono)] text-[11px] text-[#4584B6] dark:text-[#6BA5D4]">
                      {cert.meta}
                    </p>
                  </div>
                  {cert.description && (
                    <p className="mt-3 border-t border-[#E4E6EA]/70 pt-3 text-xs leading-relaxed text-[#646464] dark:border-[#252D38] dark:text-[#A0AAB6]">
                      {cert.description}
                    </p>
                  )}
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
