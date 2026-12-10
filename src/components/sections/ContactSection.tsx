import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import type { ContactChannel } from '../../types/portfolio';
import { SectionHeading } from '../ui/SectionHeading';

interface ContactSectionProps {
  headline: string;
  lead: string;
  channels: ContactChannel[];
  ownerName: string;
}

export function ContactSection({ headline, lead, channels, ownerName }: ContactSectionProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [templateHintId, setTemplateHintId] = useState<string | null>(null);

  const emailChannel = channels.find((c) => c.id === 'email');
  const otherChannels = channels.filter((c) => c.id !== 'email');

  const handleCopy = async (channel: ContactChannel) => {
    try {
      await navigator.clipboard.writeText(channel.value);
      setCopiedId(channel.id);
      window.setTimeout(() => setCopiedId(null), 2200);
    } catch {
      // Clipboard API may be restricted; fallback gracefully via hint
      setTemplateHintId(channel.id);
      window.setTimeout(() => setTemplateHintId(null), 2600);
    }
  };

  return (
    <>
      <section id="contact" aria-labelledby="contact-heading" className="py-24 sm:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            index="06."
            headingId="contact-heading"
            title={headline}
            subtitle={lead}
          />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Primary email card */}
            {emailChannel && (
              <div className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0D0E18] p-7 lg:col-span-6">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#6E7089]">
                    <span className="text-[#FF8DC7]">{emailChannel.label}</span>
                    {emailChannel.isTemplate && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>Template Address</span>
                      </>
                    )}
                  </div>

                  <p className="mt-4 break-all font-display text-2xl font-semibold text-[#F5F5F7] sm:text-3xl">
                    {emailChannel.value}
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleCopy(emailChannel)}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#FF69B4] px-4 py-2.5 text-xs font-semibold text-[#06060C] transition-colors duration-200 hover:bg-[#FF85C2] whitespace-nowrap shrink-0"
                  >
                    {copiedId === emailChannel.id ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copied to Clipboard</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>

                  <a
                    href={emailChannel.href}
                    className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-4 py-2.5 text-xs font-semibold text-[#F5F5F7] transition-colors hover:border-[#FF69B4]/60 whitespace-nowrap shrink-0"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Open Mail Client</span>
                  </a>
                </div>

                <div aria-live="polite" className="sr-only">
                  {copiedId === emailChannel.id ? 'Email address copied to clipboard.' : ''}
                </div>
              </div>
            )}

            {/* Static external profile links */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-6 lg:grid-cols-1">
              {otherChannels.map((channel) => {
                const hasHref = Boolean(channel.href && channel.href.trim().length > 0);
                if (hasHref) {
                  return (
                    <a
                      key={channel.id}
                      href={channel.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#0D0E18] px-6 py-5 transition-colors duration-200 hover:border-[#FF69B4]/50"
                    >
                      <div>
                        <p className="text-xs font-medium text-[#6E7089]">{channel.label}</p>
                        <p className="mt-1 font-display text-base font-semibold text-[#F5F5F7] group-hover:text-white">
                          {channel.value}
                        </p>
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 text-[#A1A1B5] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#FF69B4]"
                        aria-hidden="true"
                      />
                    </a>
                  );
                }

                return (
                  <button
                    key={channel.id}
                    type="button"
                    onClick={() => {
                      setTemplateHintId(channel.id);
                      window.setTimeout(() => setTemplateHintId(null), 2600);
                    }}
                    className="flex w-full items-center justify-between rounded-xl border border-white/[0.08] bg-[#0D0E18] px-6 py-5 text-left transition-colors duration-200 hover:border-white/[0.16]"
                  >
                    <div>
                      <p className="text-xs font-medium text-[#6E7089]">
                        {channel.label} · Template Slot
                      </p>
                      <p className="mt-1 font-display text-base font-semibold text-[#F5F5F7]">
                        {templateHintId === channel.id
                          ? 'Set href in src/data/portfolioData.ts'
                          : channel.value}
                      </p>
                    </div>
                    <span className="font-mono text-xs text-[#FF8DC7]">Configure</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/[0.08] bg-[#06060C] py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 text-xs text-[#6E7089]">
          <p>
            © {new Date().getFullYear()} {ownerName}. Built with React, TypeScript & Three.js.
          </p>
          <a
            href="#top"
            className="font-medium text-[#A1A1B5] transition-colors hover:text-[#FF8DC7]"
          >
            Back to top
          </a>
        </div>
      </footer>
    </>
  );
}
