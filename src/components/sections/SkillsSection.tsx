import { useState } from 'react';
import type { SkillDomain, SkillDomainId } from '../../types/portfolio';
import { SectionHeading } from '../ui/SectionHeading';

interface SkillsSectionProps {
  domains: SkillDomain[];
}

export function SkillsSection({ domains }: SkillsSectionProps) {
  const [activeId, setActiveId] = useState<SkillDomainId>(domains[0]?.id ?? 'languages');
  const activeDomain = domains.find((d) => d.id === activeId) ?? domains[0];

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-white/[0.07] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="04."
          headingId="skills-heading"
          title="Technical Skills"
          subtitle="Filter by engineering domain and customize each stack slot with your verified tools."
        />

        {domains.length === 0 ? (
          <div className="rounded-xl border border-white/[0.08] bg-[#0D0E18] p-8 text-sm text-[#A1A1B5]">
            Add skill categories and capabilities in the portfolio data template.
          </div>
        ) : (
          <div>
            {/* Interactive segmented filter tabs */}
            <div
              role="tablist"
              aria-label="Technical skill domains"
              className="inline-flex flex-wrap items-center gap-1.5 rounded-xl border border-white/[0.08] bg-[#0D0E18] p-1.5"
            >
              {domains.map((domain) => {
                const isActive = domain.id === activeDomain?.id;
                return (
                  <button
                    key={domain.id}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setActiveId(domain.id)}
                    className={`rounded-lg px-4 py-2 text-xs font-medium transition-colors duration-200 whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-[#FF69B4] text-[#06060C] font-semibold'
                        : 'text-[#A1A1B5] hover:text-[#F5F5F7]'
                    }`}
                  >
                    {domain.label}
                  </button>
                );
              })}
            </div>

            {activeDomain && (
              <div role="tabpanel" className="mt-8">
                <p className="mb-6 max-w-2xl text-sm text-[#A1A1B5]">
                  {activeDomain.description}
                </p>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {activeDomain.items.map((skill, idx) => (
                    <div
                      key={`${activeDomain.id}-${idx}`}
                      className="rounded-xl border border-white/[0.08] bg-[#0D0E18] p-5 transition-colors duration-200 hover:border-white/[0.16]"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs text-[#6E7089]">
                        <span className="font-mono text-[#FF8DC7] tabular-nums">
                          0{idx + 1}
                        </span>
                        {skill.isTemplate && <span>Template</span>}
                      </div>
                      <h3 className="mt-3 font-display text-base font-semibold text-[#F5F5F7]">
                        {skill.name}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#A1A1B5]">
                        {skill.context}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
