interface SectionHeadingProps {
  index: string;
  title: string;
  subtitle?: string;
  headingId: string;
}

export function SectionHeading({ index, title, subtitle, headingId }: SectionHeadingProps) {
  return (
    <div className="mb-12 max-w-2xl">
      <p className="font-mono text-xs font-medium tracking-wide text-[#FF8DC7] tabular-nums">
        {index}
      </p>
      <h2
        id={headingId}
        className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F5F5F7] sm:text-4xl"
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base leading-relaxed text-[#A1A1B5]">
          {subtitle}
        </p>
      )}
    </div>
  );
}
