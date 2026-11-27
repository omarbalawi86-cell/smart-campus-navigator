'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { DoorOpen, Users, Layers, MapPin, Search } from 'lucide-react';
import { BUILDINGS, CLASSROOMS } from '@/lib/data';
import { useCampus } from '@/lib/i18n';
import { useCampusData } from '@/lib/useCampusData';
import { PageShell } from '@/components/layout/PageShell';
import { GlassCard } from '@/components/ui/GlassCard';
import type { Classroom } from '@/lib/types';

export default function ClassroomsPage() {
  const { isAr, t, navigateToBuilding, bookings } = useCampus();
  const { data: classrooms } = useCampusData<Classroom[]>('/api/classrooms', CLASSROOMS);
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'available' | 'occupied'>('all');

  const mergedClassrooms = classrooms.map((room) => {
    const booked = bookings.find(
      (b) => b.buildingId === room.buildingId && b.facilityCode === room.code
    );
    return booked ? { ...room, status: 'reserved' as const } : room;
  });

  const filtered = mergedClassrooms.filter((room) => {
    if (statusFilter !== 'all' && room.status !== statusFilter) return false;
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      room.code.toLowerCase().includes(q) ||
      room.nextSession.en.toLowerCase().includes(q) ||
      room.nextSession.ar.includes(q)
    );
  });

  return (
    <PageShell>
      <div className="space-y-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-500">
              {isAr ? 'دليل القاعات والمختبرات' : 'INDOOR HALL DIRECTORY'}
            </span>
            <h1 className="mt-1 text-3xl font-extrabold">
              {isAr ? 'القاعات الدراسية والمختبرات الذكية' : 'Classrooms & Specialized Labs'}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={isAr ? 'ابحث برقم القاعة (مثل R-15)...' : 'Search room code (e.g. R-15)...'}
                className="rounded-full border border-slate-900/15 bg-white/80 py-2 pe-4 ps-9 text-xs outline-none focus:border-emerald-500 dark:border-white/10 dark:bg-slate-900/80"
              />
            </div>

            {(['all', 'available', 'occupied'] as const).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`rounded-full px-3.5 py-2 text-xs font-semibold transition ${
                  statusFilter === st
                    ? 'bg-emerald-500 text-slate-950'
                    : 'glass-panel text-slate-600 dark:text-slate-300'
                }`}
              >
                {st === 'all'
                  ? isAr
                    ? 'الكل'
                    : 'All'
                  : st === 'available'
                    ? isAr
                      ? 'متاح'
                      : 'Available'
                    : isAr
                      ? 'مشغول'
                      : 'Occupied'}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((room) => {
            const building = BUILDINGS.find((b) => b.id === room.buildingId);
            return (
              <GlassCard key={room.id} hoverEffect className="flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 font-mono text-sm font-extrabold text-emerald-500">
                      <DoorOpen className="h-4 w-4" />
                      {room.code}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-bold ${
                        room.status === 'available'
                          ? 'bg-emerald-500/15 text-emerald-500'
                          : room.status === 'occupied'
                            ? 'bg-rose-500/15 text-rose-400'
                            : 'bg-amber-500/15 text-amber-400'
                      }`}
                    >
                      {room.status === 'available'
                        ? isAr
                          ? 'متاح'
                          : 'AVAILABLE'
                        : room.status === 'occupied'
                          ? isAr
                            ? 'مشغول'
                            : 'OCCUPIED'
                          : isAr
                            ? 'محجوز'
                            : 'RESERVED'}
                    </span>
                  </div>

                  <h2 className="mt-2 text-base font-bold">
                    {building ? t(building.name) : room.buildingId}
                  </h2>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                    {t(room.nextSession)}
                  </p>

                  <div className="mt-3 flex items-center gap-4 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <Layers className="h-3.5 w-3.5" />
                      {isAr ? `الطابق ${room.floor}` : `Floor ${room.floor}`}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Users className="h-3.5 w-3.5" />
                      {room.capacity} {isAr ? 'مقعد' : 'Seats'}
                    </span>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {room.equipment.map((eq, i) => (
                      <span
                        key={i}
                        className="rounded-md bg-slate-900/5 px-2 py-0.5 text-[11px] dark:bg-white/5"
                      >
                        {t(eq)}
                      </span>
                    ))}
                  </div>
                </div>

                <Link
                  href={`/map?building=${room.buildingId}&floor=${room.floor}&room=${room.id}`}
                  onClick={() => navigateToBuilding(room.buildingId)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-500/15 py-2.5 text-xs font-bold text-emerald-600 transition hover:bg-emerald-500 hover:text-slate-950 dark:text-emerald-300"
                >
                  <MapPin className="h-3.5 w-3.5" />
                  <span>{isAr ? 'التوجيه وكشف الطابق 3D' : 'Navigate & 3D Cutaway'}</span>
                </Link>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </PageShell>
  );
}
