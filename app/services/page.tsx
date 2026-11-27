'use client';

import React from 'react';
import Link from 'next/link';
import { MapPin, ExternalLink, Clock } from 'lucide-react';
import { BUILDINGS, SERVICES } from '@/lib/data';
import { useCampus } from '@/lib/i18n';
import { useCampusData } from '@/lib/useCampusData';
import { PageShell } from '@/components/layout/PageShell';
import { GlassCard } from '@/components/ui/GlassCard';
import type { CampusService } from '@/lib/types';

export default function ServicesPage() {
  const { isAr, t, navigateToBuilding } = useCampus();
  const { data: services } = useCampusData<CampusService[]>('/api/services', SERVICES);

  return (
    <PageShell>
      <div className="space-y-6">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-500">
            {isAr ? 'دليل الخدمات والمرافق' : 'STUDENT & ACADEMIC SERVICES'}
          </span>
          <h1 className="mt-1 text-3xl font-extrabold">
            {isAr ? 'خدمات جامعة اليرموك الذكية' : 'Smart Campus Services Directory'}
          </h1>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {services.map((srv) => {
            const building = BUILDINGS.find((b) => b.id === srv.buildingId);
            return (
              <GlassCard key={srv.id} hoverEffect className="flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-emerald-500">
                      {building ? t(building.name) : ''}
                    </span>
                    <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[11px] font-bold text-emerald-500">
                      {isAr ? 'مفتوح' : 'OPEN'}
                    </span>
                  </div>

                  <h2 className="mt-2 text-lg font-bold">{t(srv.title)}</h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {t(srv.description)}
                  </p>

                  <p className="mt-3 inline-flex items-center gap-1.5 font-mono text-xs text-slate-500">
                    <Clock className="h-3.5 w-3.5" />
                    <span>{t(srv.hours)}</span>
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 border-t border-slate-900/10 pt-3 dark:border-white/10">
                  <Link
                    href="/map"
                    onClick={() => navigateToBuilding(srv.buildingId)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-500 py-2.5 text-xs font-bold text-slate-950 transition hover:bg-emerald-400"
                  >
                    <MapPin className="h-3.5 w-3.5" />
                    <span>{isAr ? 'التوجيه للمبنى 3D' : 'Route in 3D Map'}</span>
                  </Link>

                  <a
                    href={srv.portalUrl}
                    target={srv.portalUrl.startsWith('http') ? '_blank' : undefined}
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-900/15 px-4 py-2.5 text-xs font-semibold hover:border-emerald-500 dark:border-white/15"
                  >
                    <span>{isAr ? 'البوابة الإلكترونية' : 'Portal'}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </PageShell>
  );
}
