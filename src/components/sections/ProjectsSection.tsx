import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import type { ProjectCaseStudy } from '../../types/portfolio';
import { SectionHeading } from '../ui/SectionHeading';

interface ProjectsSectionProps {
  projects: ProjectCaseStudy[];
  onSelectProject: (project: ProjectCaseStudy, triggerEl: HTMLElement | null) => void;
}

function ConstellationDiagram() {
  return (
    <svg
      viewBox="0 0 320 220"
      aria-hidden="true"
      className="h-full w-full text-white/15"
      fill="none"
    >
      <circle cx="160" cy="110" r="82" stroke="currentColor" strokeWidth="1" strokeDasharray="3 4" />
      <circle cx="160" cy="110" r="52" stroke="#FF69B4" strokeOpacity="0.35" strokeWidth="1" />
      <circle cx="160" cy="110" r="22" stroke="currentColor" strokeWidth="1" />
      <line x1="56" y1="110" x2="264" y2="110" stroke="currentColor" strokeWidth="1" />
      <line x1="160" y1="18" x2="160" y2="202" stroke="currentColor" strokeWidth="1" />
      <path
        d="M84 152 L132 94 L188 124 L238 66"
        stroke="#FF69B4"
        strokeOpacity="0.6"
        strokeWidth="1.25"
      />
      <circle cx="84" cy="152" r="3.5" fill="#0D0E18" stroke="#FF69B4" strokeWidth="1.5" />
      <circle cx="132" cy="94" r="3.5" fill="#0D0E18" stroke="#F5F5F7" strokeWidth="1.5" />
      <circle cx="188" cy="124" r="3.5" fill="#0D0E18" stroke="#FF69B4" strokeWidth="1.5" />
      <circle cx="238" cy="66" r="4" fill="#FF69B4" />
    </svg>
  );
}

export function ProjectsSection({ projects, onSelectProject }: ProjectsSectionProps) {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-white/[0.07] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="03."
          headingId="projects-heading"
          title="Featured Projects & Case Studies"
          subtitle="Select any project to open its full architectural breakdown, engineering trade-offs, and outcome notes."
        />

        {projects.length === 0 ? (
          <div className="rounded-xl border border-white/[0.08] bg-[#0D0E18] p-8 text-sm text-[#A1A1B5]">
            Add your featured software engineering projects and case studies in the portfolio data template.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {projects.map((project, idx) => {
              const isWide = project.featuredSpan === 'wide';

              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  className={`group rounded-2xl border border-white/[0.08] bg-[#0D0E18] p-7 transition-colors duration-200 hover:border-[#FF69B4]/45 ${
                    isWide ? 'lg:col-span-2' : ''
                  }`}
                >
                  <div
                    className={`flex h-full flex-col justify-between gap-8 ${
                      isWide ? 'lg:grid lg:grid-cols-12 lg:items-center' : ''
                    }`}
                  >
                    <div className={isWide ? 'lg:col-span-7' : ''}>
                      {/* Unboxed editorial metadata line */}
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#6E7089]">
                        <span className="font-mono text-[#FF8DC7] tabular-nums">
                          {project.indexLabel}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{project.timeframe}</span>
                        {project.isTemplate && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>Template Case Study</span>
                          </>
                        )}
                      </div>

                      <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-[#F5F5F7] transition-colors group-hover:text-white">
                        {project.title}
                      </h3>

                      <p className="mt-3 text-sm font-medium leading-relaxed text-[#D4D4E0]">
                        {project.tagline}
                      </p>

                      <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1B5]">
                        {project.summary}
                      </p>

                      {/* Unboxed tech stack list */}
                      <div className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-[#8E90A6]">
                        {project.techStack.map((tech, tIdx) => (
                          <span key={tech} className="inline-flex items-center gap-2.5">
                            <span>{tech}</span>
                            {tIdx < project.techStack.length - 1 && (
                              <span aria-hidden="true" className="text-white/20">
                                /
                              </span>
                            )}
                          </span>
                        ))}
                      </div>

                      <div className="mt-6">
                        <button
                          type="button"
                          onClick={(e) => onSelectProject(project, e.currentTarget)}
                          className="inline-flex items-center gap-2 rounded-lg border border-[#FF69B4]/45 bg-[#FF69B4]/10 px-4 py-2 text-xs font-semibold text-[#FF8DC7] transition-colors duration-200 hover:border-[#FF69B4] hover:bg-[#FF69B4] hover:text-[#06060C] whitespace-nowrap shrink-0"
                        >
                          <span>Inspect Case Study</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>

                    {isWide && (
                      <div className="hidden h-56 items-center justify-center rounded-xl border border-white/[0.06] bg-[#080911] p-4 lg:col-span-5 lg:flex">
                        <ConstellationDiagram />
                      </div>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
