import type { ReactNode } from 'react';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description: string;
  className?: string;
}

export function SectionHeading({ eyebrow, title, description, className = '' }: SectionHeadingProps) {
  return (
    <div className={className}>
      <p className="mb-4 text-sm font-semibold uppercase tracking-[0.24em] text-accent/80">{eyebrow}</p>
      <h2 className="max-w-2xl text-3xl font-semibold text-white sm:text-4xl">{title}</h2>
      <p className="mt-4 max-w-2xl text-base leading-7 text-muted">{description}</p>
    </div>
  );
}
