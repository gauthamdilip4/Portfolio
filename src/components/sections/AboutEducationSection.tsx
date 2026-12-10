import { GraduationCap } from 'lucide-react';
import { motion } from 'motion/react';
import type { EducationEntry, ProfileTemplate } from '../../types/portfolio';
import { SectionHeading } from '../ui/SectionHeading';

interface AboutEducationSectionProps {
  profile: ProfileTemplate;
  education: EducationEntry[];
}

export function AboutEducationSection({ profile, education }: AboutEducationSectionProps) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-white/[0.07] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="01."
          headingId="about-heading"
          title={profile.aboutHeadline}
          subtitle="Structured personal background and academic foundation ready for your verified details."
        />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left column: Narrative & engineering focus */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6 lg:col-span-6"
          >
            <div className="space-y-4 text-base leading-relaxed text-[#A1A1B5]">
              {profile.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="border-t border-white/[0.08] pt-6">
              <h3 className="text-sm font-semibold text-[#F5F5F7]">Core Areas of Interest</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#A1A1B5]">
                {profile.focusAreas.map((area, idx) => (
                  <li key={idx} className="flex items-baseline gap-3">
                    <span className="font-mono text-xs text-[#FF8DC7] tabular-nums">
                      0{idx + 1}
                    </span>
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Right column: Education */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-5 lg:col-span-6"
          >
            <div className="flex items-center gap-2.5 text-sm font-semibold text-[#F5F5F7]">
              <GraduationCap className="h-4 w-4 text-[#FF69B4]" aria-hidden="true" />
              <h3>Education</h3>
            </div>

            {education.length === 0 ? (
              <div className="rounded-xl border border-white/[0.08] bg-[#0D0E18] p-6 text-sm text-[#A1A1B5]">
                Add your academic degree, university, and coursework entries in the portfolio data template.
              </div>
            ) : (
              <div className="space-y-5">
                {education.map((edu) => (
                  <article
                    key={edu.id}
                    className="rounded-xl border border-white/[0.08] bg-[#0D0E18] p-6 transition-colors duration-200 hover:border-white/[0.16]"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs text-[#6E7089]">
                      <span className="font-mono text-[#FF8DC7] tabular-nums">{edu.period}</span>
                      <span>
                        {edu.location}
                        {edu.isTemplate ? ' · Template Slot' : ''}
                      </span>
                    </div>

                    <h4 className="mt-2.5 font-display text-lg font-semibold text-[#F5F5F7]">
                      {edu.degree}
                    </h4>
                    <p className="mt-1 text-sm font-medium text-[#A1A1B5]">{edu.institution}</p>

                    {edu.highlights.length > 0 && (
                      <ul className="mt-4 space-y-2 border-t border-white/[0.06] pt-4 text-sm leading-relaxed text-[#A1A1B5]">
                        {edu.highlights.map((item, idx) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                    )}
                  </article>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
