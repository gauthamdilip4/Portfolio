import { motion } from 'motion/react';
import type { TimelineEntry } from '../../types/portfolio';
import { SectionHeading } from '../ui/SectionHeading';

interface ExperienceTimelineSectionProps {
  timeline: TimelineEntry[];
}

export function ExperienceTimelineSection({ timeline }: ExperienceTimelineSectionProps) {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-white/[0.07] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="02."
          headingId="experience-heading"
          title="Journey & Experience"
          subtitle="Chronological engineering internships, research, leadership roles, and academic milestones."
        />

        {timeline.length === 0 ? (
          <div className="rounded-xl border border-white/[0.08] bg-[#0D0E18] p-8 text-sm text-[#A1A1B5]">
            Add your internships, leadership roles, and milestones in the timeline template array.
          </div>
        ) : (
          <ol className="relative space-y-8 border-l border-white/[0.1] pl-7 sm:pl-10">
            {timeline.map((entry, idx) => (
              <motion.li
                key={entry.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="relative"
              >
                {/* Static geometric timeline node aligned to vertical hairline */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[33px] top-2 h-2.5 w-2.5 rounded-full border sm:-left-[45px] ${
                    idx === 0
                      ? 'border-[#FF69B4] bg-[#FF69B4]'
                      : 'border-[#FF69B4]/60 bg-[#06060C]'
                  }`}
                />

                <article className="rounded-xl border border-white/[0.08] bg-[#0D0E18] p-6 transition-colors duration-200 hover:border-white/[0.16]">
                  <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-xs text-[#6E7089]">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[#FF8DC7]">{entry.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{entry.organization}</span>
                      {entry.isTemplate && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>Template Slot</span>
                        </>
                      )}
                    </div>
                    <time className="font-mono text-[#A1A1B5] tabular-nums">{entry.period}</time>
                  </div>

                  <h3 className="mt-2.5 font-display text-xl font-semibold text-[#F5F5F7]">
                    {entry.role}
                  </h3>

                  <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#A1A1B5]">
                    {entry.summary}
                  </p>

                  {entry.deliverables.length > 0 && (
                    <ul className="mt-4 space-y-2 border-t border-white/[0.06] pt-4 text-sm text-[#A1A1B5]">
                      {entry.deliverables.map((item, dIdx) => (
                        <li key={dIdx} className="flex items-baseline gap-3">
                          <span aria-hidden="true" className="text-xs text-[#FF69B4]">
                            —
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              </motion.li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}
