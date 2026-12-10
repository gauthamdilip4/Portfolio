import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { NavItem } from '../../types/portfolio';

interface NavbarProps {
  brandName: string;
  navItems: NavItem[];
}

export function Navbar({ brandName, navItems }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#06060C]/92">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-4">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-display text-lg font-semibold tracking-tight text-[#F5F5F7] transition-colors hover:text-[#FF69B4] whitespace-nowrap shrink-0"
        >
          {brandName}
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="group relative py-1 text-sm font-medium text-[#A1A1B5] transition-colors duration-200 hover:text-[#F5F5F7] whitespace-nowrap shrink-0"
            >
              {item.label}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left scale-x-0 bg-[#FF69B4] transition-transform duration-200 group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action CTA + mobile trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center rounded-lg border border-[#FF69B4]/50 bg-[#FF69B4]/12 px-4 py-2 text-xs font-semibold text-[#FF8DC7] transition-colors duration-200 hover:border-[#FF69B4] hover:bg-[#FF69B4] hover:text-[#06060C] whitespace-nowrap shrink-0"
          >
            Contact
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-[#F5F5F7] transition-colors hover:border-[#FF69B4]/60 md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Compact mobile navigation drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-panel"
          aria-label="Mobile navigation"
          className="border-t border-white/[0.08] bg-[#06060C] px-6 py-4 md:hidden"
        >
          <div className="flex flex-col gap-3">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className="py-1.5 text-sm font-medium text-[#A1A1B5] transition-colors hover:text-[#F5F5F7]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex w-fit items-center rounded-lg bg-[#FF69B4] px-4 py-2 text-xs font-semibold text-[#06060C]"
            >
              Contact
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
