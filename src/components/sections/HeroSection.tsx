import { ArrowDown, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import type { ProfileTemplate } from '../../types/portfolio';
import { UniverseScene } from '../three/UniverseScene';

interface HeroSectionProps {
  profile: ProfileTemplate;
}

export function HeroSection({ profile }: HeroSectionProps) {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[calc(100vh-4.25rem)] items-center overflow-hidden border-b border-white/[0.07]"
    >
      {/* Atmospheric cosmic depth radial wash + 3D orbital starfield */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 universe-radial-wash" />
      <UniverseScene />

      {/* Subtle readability gradient on the left text column */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#06060C]/92 via-[#06060C]/65 to-transparent lg:via-[#06060C]/45"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 py-20 lg:py-28">
        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="text-sm font-medium tracking-wide text-[#FF8DC7]"
          >
            {profile.roleTitle}
          </motion.p>

          <motion.h1
            id="hero-heading"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 font-display text-5xl font-semibold tracking-tight text-[#F5F5F7] sm:text-6xl lg:text-[4.5rem] lg:leading-[1.05]"
          >
            {profile.fullName}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#A1A1B5] sm:text-lg"
          >
            {profile.heroSummary}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-[#FF69B4] px-5 py-3 text-sm font-semibold text-[#06060C] transition-colors duration-200 hover:bg-[#FF85C2] whitespace-nowrap shrink-0"
            >
              <span>Explore Projects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#about"
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#0D0E18]/80 px-5 py-3 text-sm font-medium text-[#F5F5F7] transition-colors duration-200 hover:border-[#FF69B4]/60 hover:text-white whitespace-nowrap shrink-0"
            >
              <span>About & Education</span>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.26 }}
            className="mt-12 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#6E7089]"
          >
            <span>{profile.locationTemplate}</span>
            <span aria-hidden="true">·</span>
            <span>{profile.availabilityTemplate}</span>
          </motion.div>
        </div>
      </div>

      {/* Quiet bottom scroll cue */}
      <a
        href="#about"
        aria-label="Scroll to About and Education section"
        className="absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 items-center gap-2 text-xs text-[#6E7089] transition-colors hover:text-[#FF8DC7] sm:inline-flex"
      >
        <span>Scroll to explore</span>
        <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
      </a>
    </section>
  );
}
