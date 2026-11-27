'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { HelpCircle, ChevronDown, MapPin } from 'lucide-react';
import { FAQS } from '@/lib/data';
import { useCampus } from '@/lib/i18n';
import { useCampusData } from '@/lib/useCampusData';
import { PageShell } from '@/components/layout/PageShell';
import { GlassCard } from '@/components/ui/GlassCard';
import type { FaqItem } from '@/lib/types';

export default function FaqPage() {
  const { isAr, t, navigateToBuilding } = useCampus();
  const { data: faqs } = useCampusData<FaqItem[]>('/api/faqs', FAQS);
  const [openId, setOpenId] = useState<string>(FAQS[0].id);

  return (
    <PageShell>
      <div className="mx-auto max-w-3xl space-y-6">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-emerald-500">
            <HelpCircle className="h-4 w-4" />
            {isAr ? 'الأسئلة الشائعة' : 'KNOWLEDGE BASE'}
          </span>
          <h1 className="mt-1 text-3xl font-extrabold">
            {isAr ? 'الأسئلة المتكررة حول الملاحة والخدمات' : 'Frequently Asked Questions'}
          </h1>
        </div>

        <div className="space-y-3">
          {faqs.map((item) => {
            const expanded = openId === item.id;
            return (
              <GlassCard key={item.id} className="overflow-hidden p-0">
                <button
                  type="button"
                  onClick={() => setOpenId(expanded ? '' : item.id)}
                  aria-expanded={expanded}
                  className="flex w-full items-center justify-between gap-4 p-5 text-start text-sm font-bold"
                >
                  <span>{t(item.question)}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-emerald-500 transition-transform ${
                      expanded ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {expanded && (
                  <div className="border-t border-slate-900/10 px-5 pb-5 pt-3 text-xs leading-relaxed text-slate-600 dark:border-white/10 dark:text-slate-300">
                    <p>{t(item.answer)}</p>
                    {item.relatedBuildingId && (
                      <Link
                        href="/map"
                        onClick={() => navigateToBuilding(item.relatedBuildingId!)}
                        className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-emerald-500/15 px-3 py-1.5 font-bold text-emerald-600 hover:bg-emerald-500 hover:text-slate-950 dark:text-emerald-300"
                      >
                        <MapPin className="h-3.5 w-3.5" />
                        <span>{isAr ? 'اعرض الموقع في الخريطة 3D' : 'View on 3D Map'}</span>
                      </Link>
                    )}
                  </div>
                )}
              </GlassCard>
            );
          })}
        </div>
      </div>
    </PageShell>
  );
}
