import { motion } from 'framer-motion';
import type { ProblemItem } from '../data/portfolioData';

interface ProblemCardProps {
  problem: ProblemItem;
  index: number;
  maxWeight: number;
  totalWeight: number;
  isSelected: boolean;
  onSelect: (id: number) => void;
}

export function ProblemCard({
  problem,
  index,
  maxWeight,
  totalWeight,
  isSelected,
  onSelect,
}: ProblemCardProps) {
  const isTopTier = problem.id <= 3;
  const barScale = Math.min(1, problem.weight / maxWeight);
  const sharePercent = totalWeight > 0 ? Math.round((problem.weight / totalWeight) * 100) : 0;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.38, delay: Math.min(index * 0.04, 0.28), ease: [0.16, 1, 0.3, 1] }}
      onClick={() => onSelect(problem.id)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(problem.id);
        }
      }}
      role="button"
      tabIndex={0}
      aria-pressed={isSelected}
      aria-label={`Problem ${problem.number}, ${problem.category}, focus weight ${problem.weight} percent`}
      className={`group relative flex h-full flex-col justify-between rounded-xl border p-6 transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4584B6] ${
        isSelected
          ? 'border-[#4584B6] bg-white shadow-[0_8px_24px_-12px_rgba(69,132,182,0.32)] -translate-y-0.5 dark:border-[#6BA5D4] dark:bg-[#141B24]'
          : isTopTier
          ? 'border-[#D4D8DF] bg-white hover:border-[#4584B6] hover:-translate-y-0.5 hover:shadow-[0_10px_28px_-16px_rgba(20,23,26,0.18)] dark:border-[#323D4C] dark:bg-[#11161D] dark:hover:border-[#6BA5D4]'
          : 'border-[#E4E6EA] bg-white hover:border-[#4584B6]/80 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-16px_rgba(20,23,26,0.14)] dark:border-[#252D38] dark:bg-[#11161D] dark:hover:border-[#6BA5D4]/80'
      }`}
    >
      <div>
        {/* Card header metadata — clean unboxed typography */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 text-xs">
            <span
              className={`font-[family-name:var(--font-mono)] text-sm font-semibold tabular-nums ${
                isTopTier || isSelected
                  ? 'text-[#14171A] dark:text-[#FFDE57]'
                  : 'text-[#4584B6] dark:text-[#6BA5D4]'
              }`}
            >
              {problem.number}
            </span>
            <span aria-hidden="true" className="text-[#CBD1D9] dark:text-[#3A4554]">
              /
            </span>
            <span className="font-medium text-[#4584B6] dark:text-[#6BA5D4]">
              {problem.category}
            </span>
          </div>

          <span
            className={`font-[family-name:var(--font-mono)] text-[11px] font-medium tabular-nums transition-colors ${
              isSelected
                ? 'text-[#14171A] dark:text-[#F0F3F7]'
                : 'text-[#646464] dark:text-[#A0AAB6]'
            }`}
          >
            {isTopTier ? 'Primary Focus' : 'Exploration'}
          </span>
        </div>

        {/* Exact Problem Statement */}
        <h3
          className={`mt-4 font-[family-name:var(--font-display)] font-semibold leading-[1.32] tracking-[-0.015em] text-[#14171A] dark:text-[#F0F3F7] ${
            isTopTier ? 'text-[19px] sm:text-[20px]' : 'text-[17px] sm:text-[18px]'
          }`}
        >
          “{problem.statement}”
        </h3>
      </div>

      {/* Focus Weight Visualization */}
      <div className="mt-6 border-t border-[#E4E6EA]/80 pt-4 dark:border-[#252D38]">
        <div className="flex items-baseline justify-between gap-3">
          <span className="text-xs font-medium text-[#646464] dark:text-[#A0AAB6]">
            Focus Weight
          </span>
          <span className="font-[family-name:var(--font-mono)] text-sm font-semibold tabular-nums text-[#14171A] dark:text-[#F0F3F7]">
            {problem.weight}%
          </span>
        </div>

        <div
          className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#F1F3F5] dark:bg-[#1E2733]"
          role="progressbar"
          aria-valuenow={problem.weight}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`Focus weight ${problem.weight}%`}
        >
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: barScale }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: Math.min(index * 0.04, 0.25), ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: 'left center' }}
            className={`h-full w-full rounded-full transition-colors ${
              isSelected ? 'bg-[#4584B6]' : 'bg-[#FFDE57]'
            }`}
          />
        </div>

        <div className="mt-2.5 flex items-center justify-between text-[11px] text-[#646464] dark:text-[#A0AAB6]">
          <span className="font-[family-name:var(--font-mono)] tabular-nums">
            {sharePercent}% of {totalWeight}% allocation
          </span>
          <span
            className={`font-medium transition-colors ${
              isSelected
                ? 'text-[#4584B6] dark:text-[#6BA5D4]'
                : 'text-[#646464] group-hover:text-[#14171A] dark:text-[#A0AAB6] dark:group-hover:text-[#F0F3F7]'
            }`}
          >
            {isSelected ? 'Selected' : 'Inspect share'}
          </span>
        </div>
      </div>
    </motion.article>
  );
}
