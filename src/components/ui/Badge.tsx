import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type BadgeProps = {
  className?: string;
  children: ReactNode;
};

export function Badge({ className, children }: BadgeProps) {
  return (
    <span className={cn('inline-flex rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-muted', className ?? '')}>
      {children}
    </span>
  );
}
