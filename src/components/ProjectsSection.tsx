import { motion } from 'framer-motion';
import { PROJECTS } from '../data/portfolioData';
import { ProjectCard } from './ProjectCard';

interface ProjectsSectionProps {
  isDark: boolean;
}

export function ProjectsSection({ isDark }: ProjectsSectionProps) {
  return (
    <section
      id="projects"
      className="border-b border-[#E4E6EA] bg-transparent dark:border-[#252D38]"
    >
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
              Selected Work
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#14171A] dark:text-[#F0F3F7] sm:text-4xl">
              Things I&apos;ve Built
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#646464] dark:text-[#A0AAB6]">
            Practical experiments, intelligent workflows and engineering projects.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PROJECTS.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} isDark={isDark} />
          ))}
        </div>
      </div>
    </section>
  );
}
