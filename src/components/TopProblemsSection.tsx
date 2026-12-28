import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { TOP_PROBLEMS } from '../data/portfolioData';
import { ProblemCard } from './ProblemCard';

export function TopProblemsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedProblemId, setSelectedProblemId] = useState<number | null>(1);

  const totalWeight = useMemo(
    () => TOP_PROBLEMS.reduce((sum, item) => sum + item.weight, 0),
    []
  );
  const maxWeight = useMemo(
    () => Math.max(...TOP_PROBLEMS.map((item) => item.weight)),
    []
  );

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of TOP_PROBLEMS) {
      counts.set(item.category, (counts.get(item.category) ?? 0) + 1);
    }
    return ['All', ...Array.from(counts.keys())];
  }, []);

  const filteredProblems = useMemo(() => {
    if (selectedCategory === 'All') return TOP_PROBLEMS;
    return TOP_PROBLEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const activeProblem = useMemo(
    () => TOP_PROBLEMS.find((p) => p.id === selectedProblemId) ?? null,
    [selectedProblemId]
  );

  const handleToggleSelect = (id: number) => {
    setSelectedProblemId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="problems"
      className="relative border-b border-[#E4E6EA] bg-[#F7F8FA]/58 dark:border-[#252D38] dark:bg-[#0E131A]/62"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <p className="inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.09em] text-[#4584B6] dark:text-[#6BA5D4]">
            <span className="h-2 w-2 rounded-[2px] bg-[#FFDE57]" aria-hidden="true" />
            FUTURE PROBLEM EXPLORATION
          </p>

          <h2 className="mt-3 font-[family-name:var(--font-display)] text-[clamp(2.1rem,3.8vw,3.1rem)] font-bold tracking-[-0.025em] text-[#14171A] dark:text-[#F0F3F7]">
            Top 10 Problem
          </h2>

          <p className="mt-3 font-[family-name:var(--font-display)] text-lg font-medium text-[#14171A] dark:text-[#E5E9F0] sm:text-xl">
            Real-world challenges. Intelligent systems. Meaningful impact.
          </p>

          <p className="mt-3 max-w-[65ch] text-[15px] leading-[1.7] text-[#646464] dark:text-[#A0AAB6] sm:text-base">
            Technology becomes meaningful when it solves problems that genuinely affect people&apos;s lives. These are ten problems I want to explore and work toward solving through my Agentic AI engineering skills.
          </p>
        </motion.div>

        {/* Interactive Focus-Weight Allocation Overview */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.42, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 rounded-xl border border-[#E4E6EA] bg-white p-5 sm:p-6 dark:border-[#252D38] dark:bg-[#11161D]"
        >
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold text-[#14171A] dark:text-[#F0F3F7]">
                Initial Exploration-Focus Allocation
              </p>
              <p className="mt-0.5 text-xs text-[#646464] dark:text-[#A0AAB6]">
                Select any segment or card below to inspect its relative share of attention.
              </p>
            </div>
            <div className="font-[family-name:var(--font-mono)] text-xs font-medium tabular-nums text-[#646464] dark:text-[#A0AAB6]">
              Total Allocation:{' '}
              <span className="font-semibold text-[#14171A] dark:text-[#F0F3F7]">
                {totalWeight}%
              </span>
            </div>
          </div>

          {/* Stacked proportional interactive bar */}
          <div
            className="mt-4 flex h-4 w-full overflow-hidden rounded-md bg-[#F1F3F5] gap-[2px] dark:bg-[#1B2430]"
            role="group"
            aria-label="Proportional focus weight distribution across all 10 problems"
          >
            {TOP_PROBLEMS.map((item) => {
              const isSelected = selectedProblemId === item.id;
              const isDimmed = selectedProblemId !== null && !isSelected;
              const widthPct = totalWeight > 0 ? (item.weight / totalWeight) * 100 : 10;

              let barColor = 'bg-[#FFDE57]';
              if (item.id % 3 === 2) barColor = 'bg-[#4584B6]';
              else if (item.id % 3 === 0) barColor = 'bg-[#646464]/55 dark:bg-[#94A3B8]/55';

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setSelectedCategory('All');
                    setSelectedProblemId(item.id);
                  }}
                  style={{ width: `${widthPct}%` }}
                  aria-label={`Problem ${item.number}: ${item.category}, ${item.weight}% focus weight`}
                  title={`#${item.number} ${item.category} — ${item.weight}%`}
                  className={`h-full transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#14171A] dark:focus-visible:ring-white ${
                    isSelected ? 'bg-[#14171A] dark:bg-white' : barColor
                  } ${isDimmed ? 'opacity-40 hover:opacity-80' : 'opacity-100 hover:brightness-95'}`}
                />
              );
            })}
          </div>

          {/* Selected problem compact summary strip */}
          <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#646464] dark:text-[#A0AAB6]">
            {activeProblem ? (
              <p className="min-w-0 flex-1 leading-relaxed">
                <span className="font-[family-name:var(--font-mono)] font-semibold tabular-nums text-[#14171A] dark:text-[#F0F3F7]">
                  #{activeProblem.number}
                </span>
                <span aria-hidden="true" className="mx-1.5 text-[#CBD1D9] dark:text-[#3A4554]">
                  ·
                </span>
                <span className="font-medium text-[#4584B6] dark:text-[#6BA5D4]">
                  {activeProblem.category}
                </span>
                <span aria-hidden="true" className="mx-1.5 text-[#CBD1D9] dark:text-[#3A4554]">
                  ·
                </span>
                <span className="font-[family-name:var(--font-mono)] font-semibold tabular-nums text-[#14171A] dark:text-[#F0F3F7]">
                  {activeProblem.weight}%
                </span>{' '}
                focus weight
              </p>
            ) : (
              <p>Showing proportional focus weights across all 10 exploration problems.</p>
            )}
            <div className="flex items-center gap-3 font-[family-name:var(--font-mono)] text-[11px]">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-[2px] bg-[#FFDE57]" aria-hidden="true" />
                Weight
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-[2px] bg-[#4584B6]" aria-hidden="true" />
                Selected
              </span>
            </div>
          </div>
        </motion.div>

        {/* Functional Category Filter Tabs */}
        <div
          className="mt-6 flex flex-wrap items-center gap-1.5"
          role="tablist"
          aria-label="Filter problems by industry"
        >
          {categories.map((category) => {
            const isActive = selectedCategory === category;
            const count =
              category === 'All'
                ? TOP_PROBLEMS.length
                : TOP_PROBLEMS.filter((p) => p.category === category).length;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4584B6] ${
                  isActive
                    ? 'bg-[#14171A] text-white dark:bg-[#FFDE57] dark:text-[#14171A]'
                    : 'border border-[#E4E6EA] bg-white text-[#646464] hover:border-[#4584B6] hover:text-[#14171A] dark:border-[#252D38] dark:bg-[#11161D] dark:text-[#A0AAB6] dark:hover:border-[#6BA5D4] dark:hover:text-[#F0F3F7]'
                }`}
              >
                {category}
                <span
                  className={`ml-1.5 font-[family-name:var(--font-mono)] text-[11px] tabular-nums ${
                    isActive
                      ? 'text-[#FFDE57] dark:text-[#14171A]/75'
                      : 'text-[#646464]/75 dark:text-[#A0AAB6]/75'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* 2-Column Interactive Problem Cards Grid */}
        <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2">
          {filteredProblems.map((problem, index) => (
            <ProblemCard
              key={problem.id}
              problem={problem}
              index={index}
              maxWeight={maxWeight}
              totalWeight={totalWeight}
              isSelected={selectedProblemId === problem.id}
              onSelect={handleToggleSelect}
            />
          ))}
        </div>

        {/* Required Honest Context Notes */}
        <div className="mt-10 rounded-xl border border-[#E4E6EA] bg-white px-5 py-4 sm:px-6 dark:border-[#252D38] dark:bg-[#11161D]">
          <p className="text-xs leading-relaxed text-[#646464] dark:text-[#A0AAB6]">
            <span className="font-semibold text-[#14171A] dark:text-[#F0F3F7]">Scope note:</span>{' '}
            These are not claimed solutions or completed projects. They represent problems I aim to explore and approach using Agentic AI skills. The focus weights above reflect my initial exploration-focus allocation, not scientifically measured problem severity, market size, or social impact.
          </p>
        </div>
      </div>
    </section>
  );
}
