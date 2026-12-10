import { useEffect, useRef } from 'react';
import { ExternalLink, Github, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { ProjectCaseStudy } from '../../types/portfolio';

interface CaseStudyDrawerProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
}

export function CaseStudyDrawer({ project, onClose }: CaseStudyDrawerProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            aria-hidden="true"
            className="fixed inset-0 bg-black/75"
          />

          {/* Slide-over drawer panel */}
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-drawer-title"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col border-l border-white/[0.1] bg-[#0B0C14] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] px-6 py-5 sm:px-8">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#6E7089]">
                  <span className="font-mono text-[#FF8DC7] tabular-nums">
                    Case Study {project.indexLabel}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{project.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{project.timeframe}</span>
                </div>
                <h2
                  id="case-study-drawer-title"
                  className="mt-2 font-display text-2xl font-semibold text-[#F5F5F7]"
                >
                  {project.title}
                </h2>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close case study drawer"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 text-[#A1A1B5] transition-colors hover:border-[#FF69B4]/60 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable body */}
            <div className="flex-1 space-y-8 overflow-y-auto px-6 py-7 sm:px-8">
              <p className="text-base font-medium leading-relaxed text-[#F5F5F7]">
                {project.tagline}
              </p>

              {/* Tech stack line */}
              <div className="border-y border-white/[0.07] py-3.5">
                <span className="mr-3 text-xs font-medium text-[#6E7089]">Stack</span>
                <span className="font-mono text-xs text-[#FF8DC7]">
                  {project.techStack.join(' · ')}
                </span>
              </div>

              <section className="space-y-2">
                <h3 className="font-display text-base font-semibold text-[#F5F5F7]">Overview</h3>
                <p className="text-sm leading-relaxed text-[#A1A1B5]">
                  {project.caseStudy.overview}
                </p>
              </section>

              <section className="space-y-2">
                <h3 className="font-display text-base font-semibold text-[#F5F5F7]">
                  Problem Statement
                </h3>
                <p className="text-sm leading-relaxed text-[#A1A1B5]">
                  {project.caseStudy.problemStatement}
                </p>
              </section>

              <section className="space-y-3">
                <h3 className="font-display text-base font-semibold text-[#F5F5F7]">
                  System Architecture
                </h3>
                <ul className="space-y-2.5 text-sm leading-relaxed text-[#A1A1B5]">
                  {project.caseStudy.architecture.map((layer, idx) => (
                    <li key={idx} className="flex items-baseline gap-3">
                      <span className="font-mono text-xs text-[#FF8DC7] tabular-nums">
                        0{idx + 1}
                      </span>
                      <span>{layer}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="space-y-3">
                <h3 className="font-display text-base font-semibold text-[#F5F5F7]">
                  Key Engineering Decisions
                </h3>
                <ul className="space-y-2.5 text-sm leading-relaxed text-[#A1A1B5]">
                  {project.caseStudy.engineeringDecisions.map((decision, idx) => (
                    <li key={idx} className="flex items-baseline gap-3">
                      <span aria-hidden="true" className="text-xs text-[#FF69B4]">
                        —
                      </span>
                      <span>{decision}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="space-y-2">
                <h3 className="font-display text-base font-semibold text-[#F5F5F7]">
                  Outcome & Learnings
                </h3>
                <p className="text-sm leading-relaxed text-[#A1A1B5]">
                  {project.caseStudy.outcomeAndLearnings}
                </p>
              </section>
            </div>

            {/* Footer actions */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] bg-[#080911] px-6 py-4 sm:px-8">
              {project.links.githubUrl || project.links.liveUrl ? (
                <div className="flex flex-wrap items-center gap-3">
                  {project.links.githubUrl && (
                    <a
                      href={project.links.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-4 py-2 text-xs font-semibold text-[#F5F5F7] transition-colors hover:border-[#FF69B4]/60"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Source Code</span>
                    </a>
                  )}
                  {project.links.liveUrl && (
                    <a
                      href={project.links.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-[#FF69B4] px-4 py-2 text-xs font-semibold text-[#06060C] transition-colors hover:bg-[#FF85C2]"
                    >
                      <span>Live Deployment</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              ) : (
                <p className="text-xs text-[#6E7089]">
                  Template links empty — add GitHub and live URLs in portfolioData.ts.
                </p>
              )}

              <button
                type="button"
                onClick={onClose}
                className="text-xs font-medium text-[#A1A1B5] transition-colors hover:text-[#F5F5F7]"
              >
                Close (ESC)
              </button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
