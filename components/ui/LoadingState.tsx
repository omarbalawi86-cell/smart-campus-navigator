'use client';

import React from 'react';
import { useCampus } from '@/lib/i18n';

export function LoadingState({ label }: { label?: string }) {
  const { isAr } = useCampus();

  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[240px] w-full flex-col items-center justify-center gap-3 rounded-2xl border border-slate-900/10 bg-white/50 p-8 backdrop-blur-md dark:border-white/10 dark:bg-slate-950/50"
    >
      <div className="h-9 w-9 animate-spin rounded-full border-2 border-emerald-500/20 border-t-emerald-500" />
      <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
        {label ??
          (isAr ? 'جاري مزامنة بيانات الحرم الجامعي...' : 'Syncing spatial campus telemetry...')}
      </p>
    </div>
  );
}
