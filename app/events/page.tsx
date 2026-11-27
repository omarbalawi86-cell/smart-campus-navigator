'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Calendar, Clock, MapPin, Users, Check } from 'lucide-react';
import { BUILDINGS, EVENTS } from '@/lib/data';
import { useCampus } from '@/lib/i18n';
import { useCampusData } from '@/lib/useCampusData';
import { PageShell } from '@/components/layout/PageShell';
import { GlassCard } from '@/components/ui/GlassCard';
import type { CampusEvent } from '@/lib/types';

export default function EventsPage() {
  const { isAr, t, navigateToBuilding } = useCampus();
  const { data: events } = useCampusData<CampusEvent[]>('/api/events', EVENTS);
  const [registeredIds, setRegisteredIds] = useState<string[]>([]);

  const toggleRegister = (id: string) => {
    setRegisteredIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  return (
    <PageShell>
      <div className="space-y-6">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-500">
            {isAr ? 'تقويم الأنشطة والمؤتمرات' : 'CAMPUS EVENTS & SUMMITS'}
          </span>
          <h1 className="mt-1 text-3xl font-extrabold">
            {isAr ? 'الفعاليات الجامعية في اليرموك' : 'Yarmouk University Events'}
          </h1>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {events.map((ev) => {
            const building = BUILDINGS.find((b) => b.id === ev.buildingId);
            const isRegistered = registeredIds.includes(ev.id);

            return (
              <GlassCard key={ev.id} hoverEffect className="flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center justify-between text-xs font-semibold text-amber-500">
                    <span className="inline-flex items-center gap-1.5 font-mono">
                      <Calendar className="h-3.5 w-3.5" />
                      {ev.date}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono">
                      <Clock className="h-3.5 w-3.5" />
                      {ev.time}
                    </span>
                  </div>

                  <h2 className="mt-3 text-lg font-bold leading-snug">{t(ev.title)}</h2>
                  <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-300">
                    {building ? t(building.name) : ''} • {t(ev.hall)}
                  </p>
                  <p className="mt-1 text-[11px] text-slate-500">{t(ev.organizer)}</p>
                </div>

                <div className="space-y-3 border-t border-slate-900/10 pt-3 dark:border-white/10">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <Users className="h-3.5 w-3.5" />
                      {ev.seatsRemaining - (isRegistered ? 1 : 0)}{' '}
                      {isAr ? 'مقعد متاح' : 'seats left'}
                    </span>
                  </div>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => toggleRegister(ev.id)}
                      className={`flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-bold transition ${
                        isRegistered
                          ? 'bg-emerald-500/20 text-emerald-500'
                          : 'bg-emerald-500 text-slate-950 hover:bg-emerald-400'
                      }`}
                    >
                      {isRegistered && <Check className="h-3.5 w-3.5" />}
                      <span>
                        {isRegistered
                          ? isAr
                            ? 'تم حجز المقعد'
                            : 'Seat Reserved'
                          : isAr
                            ? 'احجز مقعدك'
                            : 'Reserve Seat'}
                      </span>
                    </button>

                    <Link
                      href="/map"
                      onClick={() => navigateToBuilding(ev.buildingId)}
                      aria-label={isAr ? 'عرض على الخريطة' : 'Locate on Map'}
                      className="flex items-center justify-center rounded-xl border border-slate-900/15 px-3 text-xs font-semibold hover:border-emerald-500 dark:border-white/15"
                    >
                      <MapPin className="h-4 w-4 text-emerald-500" />
                    </Link>
                  </div>
                </div>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </PageShell>
  );
}
