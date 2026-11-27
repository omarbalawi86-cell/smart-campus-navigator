'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Search, Building2, DoorOpen, Calendar, MapPin } from 'lucide-react';
import { BUILDINGS, CLASSROOMS, EVENTS, SERVICES } from '@/lib/data';
import { useCampus } from '@/lib/i18n';
import { PageShell } from '@/components/layout/PageShell';
import { GlassCard } from '@/components/ui/GlassCard';

export default function SearchPage() {
  const { isAr, t, navigateToBuilding } = useCampus();
  const [query, setQuery] = useState('');

  const q = query.trim().toLowerCase();

  const matchedBuildings = BUILDINGS.filter(
    (b) =>
      !q ||
      b.name.en.toLowerCase().includes(q) ||
      b.name.ar.includes(q) ||
      b.code.toLowerCase().includes(q) ||
      b.landmarks.some((l) => l.en.toLowerCase().includes(q) || l.ar.includes(q))
  );

  const matchedRooms = CLASSROOMS.filter(
    (c) =>
      !q ||
      c.code.toLowerCase().includes(q) ||
      c.nextSession.en.toLowerCase().includes(q) ||
      c.nextSession.ar.includes(q)
  );

  const matchedEvents = EVENTS.filter(
    (e) => !q || e.title.en.toLowerCase().includes(q) || e.title.ar.includes(q)
  );

  const matchedServices = SERVICES.filter(
    (s) => !q || s.title.en.toLowerCase().includes(q) || s.title.ar.includes(q)
  );

  return (
    <PageShell>
      <div className="space-y-6">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-3xl font-extrabold">
            {isAr ? 'البحث الشامل في الحرم الجامعي' : 'Unified Campus Search'}
          </h1>
          <p className="mt-1 text-xs text-slate-500">
            {isAr
              ? 'ابحث عن الكليات، القاعات مثل R-15، المختبرات، أو الفعاليات'
              : 'Search faculties, halls like R-15, laboratories, services, and events'}
          </p>

          <div className="relative mt-5">
            <Search className="pointer-events-none absolute start-4 top-1/2 h-5 w-5 -translate-y-1/2 text-emerald-500" />
            <input
              type="search"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                isAr
                  ? 'اكتب اسم المبنى، رقم القاعة، أو الخدمة...'
                  : 'Type building name, room code (R-15), or service...'
              }
              className="w-full rounded-2xl border border-slate-900/15 bg-white/90 py-4 pe-4 ps-12 text-sm shadow-xl outline-none focus:border-emerald-500 dark:border-white/15 dark:bg-slate-900/90"
            />
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <GlassCard className="space-y-3">
            <h2 className="flex items-center gap-2 text-sm font-bold">
              <Building2 className="h-4 w-4 text-emerald-500" />
              <span>
                {isAr ? 'المباني والكليات' : 'Buildings & Faculties'} ({matchedBuildings.length})
              </span>
            </h2>
            {matchedBuildings.map((b) => (
              <div
                key={b.id}
                className="flex items-center justify-between rounded-xl bg-slate-900/5 p-3 text-xs dark:bg-white/[0.04]"
              >
                <div>
                  <p className="font-bold">{t(b.name)}</p>
                  <p className="font-mono text-[11px] text-slate-500">{b.code}</p>
                </div>
                <Link
                  href="/map"
                  onClick={() => navigateToBuilding(b.id)}
                  className="inline-flex items-center gap-1 rounded-lg bg-emerald-500 px-3 py-1.5 font-bold text-slate-950"
                >
                  <MapPin className="h-3 w-3" />
                  <span>3D</span>
                </Link>
              </div>
            ))}
          </GlassCard>

          <GlassCard className="space-y-3">
            <h2 className="flex items-center gap-2 text-sm font-bold">
              <DoorOpen className="h-4 w-4 text-sky-400" />
              <span>
                {isAr ? 'القاعات والفعاليات' : 'Classrooms & Events'} (
                {matchedRooms.length + matchedEvents.length + matchedServices.length})
              </span>
            </h2>

            {matchedRooms.map((r) => (
              <div
                key={r.id}
                className="flex items-center justify-between rounded-xl bg-slate-900/5 p-3 text-xs dark:bg-white/[0.04]"
              >
                <div>
                  <p className="font-bold">
                    {r.code} — {t(r.nextSession)}
                  </p>
                </div>
                <Link
                  href="/map"
                  onClick={() => navigateToBuilding(r.buildingId)}
                  className="font-bold text-emerald-500 hover:underline"
                >
                  {isAr ? 'توجيه' : 'Route'}
                </Link>
              </div>
            ))}

            {matchedEvents.map((ev) => (
              <div
                key={ev.id}
                className="flex items-center justify-between rounded-xl bg-slate-900/5 p-3 text-xs dark:bg-white/[0.04]"
              >
                <div className="flex items-center gap-2">
                  <Calendar className="h-3.5 w-3.5 text-amber-500" />
                  <span className="font-semibold">{t(ev.title)}</span>
                </div>
                <Link
                  href="/map"
                  onClick={() => navigateToBuilding(ev.buildingId)}
                  className="font-bold text-emerald-500 hover:underline"
                >
                  {isAr ? 'الموقع' : 'Venue'}
                </Link>
              </div>
            ))}
          </GlassCard>
        </div>
      </div>
    </PageShell>
  );
}
