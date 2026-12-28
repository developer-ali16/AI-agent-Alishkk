import { motion } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { ProjectDiagram } from './ProjectDiagrams';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  isDark: boolean;
}

export function ProjectCard({ project, index, isDark }: ProjectCardProps) {
  const metaLabel = project.status ?? project.date;

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.42, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#E4E6EA] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#4584B6]/70 hover:shadow-[0_14px_30px_-20px_rgba(20,23,26,0.22)] dark:border-[#252D38] dark:bg-[#11161D] dark:hover:border-[#6BA5D4]/80"
    >
      {/* Bespoke Technical Illustration */}
      <ProjectDiagram id={project.id} isDark={isDark} />

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          {/* Clean unboxed metadata row */}
          <div className="flex items-center justify-between gap-3 text-xs">
            <span className="font-[family-name:var(--font-mono)] font-medium tabular-nums text-[#646464] dark:text-[#A0AAB6]">
              0{index + 1}
            </span>
            {metaLabel && (
              <span
                className={`font-[family-name:var(--font-mono)] text-[11px] font-medium ${
                  project.status
                    ? 'text-[#14171A] bg-[#FFDE57]/55 dark:bg-[#FFDE57] px-2 py-0.5 rounded-[4px]'
                    : 'text-[#4584B6] dark:text-[#6BA5D4]'
                }`}
              >
                {metaLabel}
              </span>
            )}
          </div>

          <h3 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-[#14171A] dark:text-[#F0F3F7]">
            {project.shortName}
          </h3>
          <p className="mt-0.5 text-sm font-medium text-[#4584B6] dark:text-[#6BA5D4]">
            {project.fullName}
          </p>

          <p className="mt-4 text-sm leading-relaxed text-[#646464] dark:text-[#A0AAB6]">
            {project.description}
          </p>

          {/* Key Implementation */}
          <div className="mt-5 border-t border-[#E4E6EA]/80 pt-4 dark:border-[#252D38]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#646464] dark:text-[#A0AAB6]">
              Key Implementation
            </p>
            <ul className="mt-2.5 space-y-2 text-[13px] leading-relaxed text-[#14171A] dark:text-[#E5E9F0]">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-[1px] bg-[#FFDE57]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer: Tech list + verified links only */}
        <div className="mt-6 border-t border-[#E4E6EA]/80 pt-4 dark:border-[#252D38]">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#646464] dark:text-[#A0AAB6]">
            {project.technologies.map((tech, idx) => (
              <span key={tech} className="inline-flex items-center gap-2">
                {idx > 0 && (
                  <span aria-hidden="true" className="text-[#CBD1D9] dark:text-[#3A4554]">
                    ·
                  </span>
                )}
                <span>{tech}</span>
              </span>
            ))}
          </div>

          {(project.liveDemoUrl || project.githubUrl) && (
            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              {project.liveDemoUrl && (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md bg-[#4584B6] px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-[#386E9A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4584B6] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#11161D] whitespace-nowrap shrink-0"
                >
                  Live Demo
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-[#E4E6EA] bg-white px-3.5 py-2 text-xs font-medium text-[#14171A] transition-colors hover:border-[#14171A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4584B6] dark:border-[#252D38] dark:bg-[#161D27] dark:text-[#F0F3F7] dark:hover:border-[#6BA5D4] whitespace-nowrap shrink-0"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  Repository
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
}
