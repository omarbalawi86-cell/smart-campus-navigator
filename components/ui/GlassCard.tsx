import React from 'react';
import { cn } from '@/lib/cn';

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverEffect?: boolean;
}

export function GlassCard({
  children,
  className,
  hoverEffect = false,
  ...props
}: GlassCardProps) {
  return (
    <div
      className={cn(
        'glass-panel rounded-2xl p-6 shadow-glass transition-all duration-300',
        hoverEffect &&
          'hover:-translate-y-1 hover:border-emerald-500/40 hover:shadow-emerald-500/10',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
