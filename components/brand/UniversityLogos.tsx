'use client';

import React from 'react';
import { BRAND } from '@/lib/brand';
import { useCampus } from '@/lib/i18n';

export function UniversityLogos() {
  const { isAr, t } = useCampus();

  return (
    <div className="inline-flex items-center gap-3 rounded-full border border-slate-900/10 bg-white/75 px-3.5 py-1.5 backdrop-blur-md dark:border-white/10 dark:bg-white/[0.04]">
      <img
        src={BRAND.logos.primary}
        alt={t(BRAND.university)}
        className="h-5 w-5 object-contain"
      />
      <span className="h-3.5 w-px bg-slate-300 dark:bg-white/15" />
      <img
        src={BRAND.logos.jubilee}
        alt={isAr ? 'اليوبيل الذهبي لجامعة اليرموك' : 'Yarmouk Golden Jubilee'}
        className="h-5 w-auto object-contain"
      />
      <span className="text-[11px] font-semibold tracking-wide text-amber-600 dark:text-amber-400">
        {isAr ? 'اليوبيل الذهبي • 1976–2026' : 'Golden Jubilee • 1976–2026'}
      </span>
    </div>
  );
}
