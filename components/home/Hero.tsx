'use client';

import React from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { Navigation, Sparkles, ArrowRight, ArrowLeft, Compass } from 'lucide-react';
import { BUILDINGS } from '@/lib/data';
import { useCampus } from '@/lib/i18n';
import { UniversityLogos } from '@/components/brand/UniversityLogos';
import { CampusHud } from '@/components/launch/CampusHud';

const CampusBackdrop = dynamic(
  () => import('@/components/visual/CampusBackdrop').then((m) => m.CampusBackdrop),
  { ssr: false }
);

export function Hero() {
  const {
    locale,
    isAr,
    selectedBuildingId,
    setSelectedBuildingId,
    navigateToBuilding,
    setIsAssistantOpen,
  } = useCampus();

  const DirectionalArrow = isAr ? ArrowLeft : ArrowRight;

  return (
    <section className="relative pt-4 pb-10">
      <div className="grid items-center gap-8 lg:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="space-y-6 lg:col-span-5"
        >
          <UniversityLogos />

          <h1 className="text-4xl font-extrabold leading-[1.12] tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-[3.4rem]">
            {isAr ? (
              <>
                استكشف <span className="text-emerald-500">جامعة اليرموك</span> في تجربة مكانية ثلاثية الأبعاد
              </>
            ) : (
              <>
                Navigate <span className="text-emerald-500">Yarmouk University</span> in Real-Time 3D.
              </>
            )}
          </h1>

          <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {isAr
              ? 'منصة ملاحة ذكية تجمع بين التوأم الرقمي ثلاثي الأبعاد، خوارزميات التوجيه الفوري للمشاة، ومساعد الذكاء الاصطناعي للوصول إلى أي كلية أو قاعة دراسية خلال ثوانٍ.'
              : 'A spatial campus platform combining an interactive 3D digital twin, A* pedestrian pathfinding, and a bilingual AI copilot to guide you to every faculty, lab, and lecture hall.'}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/map"
              className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-lg shadow-emerald-500/25 transition hover:bg-emerald-400"
            >
              <Navigation className="h-4 w-4" />
              <span>{isAr ? 'افتح الخريطة ثلاثية الأبعاد' : 'Launch 3D Navigator'}</span>
              <DirectionalArrow className="h-4 w-4" />
            </Link>

            <button
              type="button"
              onClick={() => setIsAssistantOpen(true)}
              className="glass-panel inline-flex items-center gap-2 rounded-full px-5 py-3.5 text-sm font-semibold text-slate-900 transition hover:border-emerald-500/50 dark:text-white"
            >
              <Sparkles className="h-4 w-4 text-sky-400" />
              <span>{isAr ? 'اسأل المساعد الذكي' : 'Ask AI Copilot'}</span>
            </button>
          </div>

          <div className="pt-2">
            <p className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              <Compass className="h-3.5 w-3.5 text-emerald-500" />
              <span>
                {isAr ? 'معاينة فورية للمباني في المشهد ثلاثي الأبعاد:' : 'Instant 3D Camera Focus:'}
              </span>
            </p>
            <div className="flex flex-wrap gap-2">
              {BUILDINGS.slice(0, 6).map((b) => {
                const active = selectedBuildingId === b.id;
                return (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => {
                      setSelectedBuildingId(b.id);
                      if (b.id !== 'west-gate') navigateToBuilding(b.id, 'west-gate');
                    }}
                    className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                      active
                        ? 'border-emerald-500 bg-emerald-500/15 font-bold text-emerald-600 dark:text-emerald-300'
                        : 'border-slate-900/10 bg-white/60 text-slate-700 hover:border-emerald-500/40 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300'
                    }`}
                  >
                    {b.name[locale]}
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="lg:col-span-7"
        >
          <div className="relative h-[440px] w-full overflow-hidden rounded-3xl border border-slate-900/15 shadow-2xl dark:border-white/15 sm:h-[520px]">
            <CampusBackdrop interactive />
            <div className="pointer-events-none absolute inset-x-4 bottom-4 z-10">
              <div className="pointer-events-auto">
                <CampusHud />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
