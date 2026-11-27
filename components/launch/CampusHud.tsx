'use client';

import React from 'react';
import { Compass, ShieldCheck, Wifi, MapPin } from 'lucide-react';
import { BRAND } from '@/lib/brand';
import { BUILDINGS } from '@/lib/data';
import { useCampus } from '@/lib/i18n';

export function CampusHud() {
  const { isAr, selectedBuildingId } = useCampus();
  const active = BUILDINGS.find((b) => b.id === selectedBuildingId) ?? BUILDINGS[1];

  return (
    <div className="glass-panel flex flex-wrap items-center justify-between gap-3 rounded-2xl px-4 py-2.5 text-xs">
      <div className="flex items-center gap-2">
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
        </span>
        <span className="font-mono font-semibold text-emerald-600 dark:text-emerald-400">
          {isAr ? 'نظام الملاحة نشط' : 'SPATIAL ENGINE ONLINE'}
        </span>
      </div>

      <div className="flex items-center gap-4 text-slate-600 dark:text-slate-300">
        <span className="inline-flex items-center gap-1.5">
          <MapPin className="h-3.5 w-3.5 text-amber-500" />
          <span>{isAr ? active.name.ar : active.name.en}</span>
        </span>
        <span className="hidden items-center gap-1.5 font-mono sm:inline-flex">
          <Compass className="h-3.5 w-3.5 text-sky-400" />
          <span>{BRAND.coordinates.label}</span>
        </span>
        <span className="hidden items-center gap-1.5 md:inline-flex">
          <Wifi className="h-3.5 w-3.5 text-emerald-400" />
          <span>{isAr ? '8 مجمعات رئيسية' : '8 Campus Sectors'}</span>
        </span>
        <span className="hidden items-center gap-1.5 lg:inline-flex">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
          <span>WCAG 2.2 AA</span>
        </span>
      </div>
    </div>
  );
}
