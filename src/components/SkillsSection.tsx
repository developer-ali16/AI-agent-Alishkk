import { motion } from 'framer-motion';
import { SKILL_CATEGORIES } from '../data/portfolioData';

export function SkillsSection() {
  return (
    <section id="skills" className="border-b border-[#E4E6EA] bg-transparent dark:border-[#252D38]">
      <div className="mx-auto max-w-6xl px-5 py-18 sm:px-8 sm:py-24">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <p className="font-[family-name:var(--font-mono)] text-xs font-medium tracking-wide text-[#4584B6] dark:text-[#6BA5D4]">
              Capabilities
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#14171A] dark:text-[#F0F3F7] sm:text-4xl">
              Technical Arsenal
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#646464] dark:text-[#A0AAB6]">
            Structured across Python backend infrastructure, agentic workflows, retrieval systems, and LLM evaluation.
          </p>
        </motion.div>

        {/* Balanced 3-column bento layout (row 1: 2+1, row 2: 1+1+1) */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, index) => {
            const isWide = index === 0;
            const accentColor =
              category.accent === 'yellow'
                ? 'bg-[#FFDE57]'
                : category.accent === 'blue'
                ? 'bg-[#4584B6]'
                : 'bg-[#646464]/50 dark:bg-[#A0AAB6]/55';

            return (
              <motion.article
                key={category.number}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.38, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className={`group flex flex-col justify-between rounded-xl border border-[#E4E6EA] bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#4584B6]/60 hover:shadow-[0_10px_24px_-16px_rgba(20,23,26,0.14)] dark:border-[#252D38] dark:bg-[#11161D] dark:hover:border-[#6BA5D4]/70 ${
                  isWide ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between border-b border-[#E4E6EA] pb-4 dark:border-[#252D38]">
                    <div className="flex items-baseline gap-3">
                      <span className="font-[family-name:var(--font-mono)] text-xs font-semibold tabular-nums text-[#646464] dark:text-[#A0AAB6]">
                        {category.number}
                      </span>
                      <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#14171A] dark:text-[#F0F3F7]">
                        {category.title}
                      </h3>
                    </div>
                    <span className={`h-1.5 w-6 rounded-[2px] ${accentColor}`} aria-hidden="true" />
                  </div>

                  <ul
                    className={`mt-5 grid gap-x-4 gap-y-2.5 ${
                      isWide ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4' : 'grid-cols-1'
                    }`}
                  >
                    {category.skills.map((skill) => (
                      <li
                        key={skill}
                        className="flex items-center gap-2.5 text-sm font-medium text-[#14171A] dark:text-[#E5E9F0]"
                      >
                        <span
                          className="h-1 w-1 shrink-0 rounded-full bg-[#4584B6] dark:bg-[#6BA5D4]"
                          aria-hidden="true"
                        />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="mt-6 font-[family-name:var(--font-mono)] text-[11px] tabular-nums text-[#646464] dark:text-[#A0AAB6]">
                  {category.skills.length} tools &amp; concepts
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
