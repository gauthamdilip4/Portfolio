import { ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';
import type { AchievementEntry } from '../../types/portfolio';
import { SectionHeading } from '../ui/SectionHeading';

interface AchievementsSectionProps {
  achievements: AchievementEntry[];
}

export function AchievementsSection({ achievements }: AchievementsSectionProps) {
  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="border-b border-white/[0.07] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="05."
          headingId="achievements-heading"
          title="Hackathons, Certificates & Achievements"
          subtitle="Verified competitions, certifications, and milestones ready to be populated with your credentials."
        />

        {achievements.length === 0 ? (
          <div className="rounded-xl border border-white/[0.08] bg-[#0D0E18] p-8 text-sm text-[#A1A1B5]">
            Add hackathons, technical certificates, or academic recognitions in the portfolio data template.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {achievements.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#0D0E18] p-6 transition-colors duration-200 hover:border-white/[0.16]"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#6E7089]">
                    <span className="text-[#FF8DC7]">{item.kind}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{item.date}</span>
                    {item.isTemplate && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>Template Slot</span>
                      </>
                    )}
                  </div>

                  <h3 className="mt-3 font-display text-lg font-semibold text-[#F5F5F7]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#A1A1B5]">{item.issuer}</p>

                  <p className="mt-3 text-sm leading-relaxed text-[#A1A1B5]">
                    {item.description}
                  </p>
                </div>

                {item.credentialUrl && (
                  <div className="mt-5 border-t border-white/[0.06] pt-4">
                    <a
                      href={item.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF8DC7] transition-colors hover:text-[#FF69B4]"
                    >
                      <span>View Credential</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
