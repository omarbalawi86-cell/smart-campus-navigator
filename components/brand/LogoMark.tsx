'use client';

import React from 'react';
import { BRAND } from '@/lib/brand';
import { useCampus } from '@/lib/i18n';

export function LogoMark({ compact = false }: { compact?: boolean }) {
  const { t } = useCampus();

  return (
    <div className="flex items-center gap-3">
      <div className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-1.5 shadow-inner">
        <img
          src={BRAND.logos.primary}
          alt={t(BRAND.university)}
          className="h-full w-full object-contain"
        />
        <span className="absolute -bottom-0.5 -end-0.5 h-2.5 w-2.5 rounded-full border-2 border-slate-950 bg-emerald-400" />
      </div>

      {!compact && (
        <div className="flex flex-col">
          <span className="text-sm font-bold tracking-tight text-slate-900 dark:text-white">
            {t(BRAND.name)}
          </span>
          <span className="text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
            {t(BRAND.university)}
          </span>
        </div>
      )}
    </div>
  );
}
