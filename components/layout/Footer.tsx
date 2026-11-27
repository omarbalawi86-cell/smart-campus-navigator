'use client';

import React from 'react';
import Link from 'next/link';
import { BRAND } from '@/lib/brand';
import { useCampus } from '@/lib/i18n';
import { LogoMark } from '@/components/brand/LogoMark';

export function Footer() {
  const { isAr, t } = useCampus();

  return (
    <footer className="border-t border-slate-900/10 bg-white/60 py-10 backdrop-blur-md dark:border-white/10 dark:bg-[#05070B]/90">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-4 sm:px-6 md:flex-row md:items-center">
        <div className="space-y-2">
          <LogoMark />
          <p className="max-w-md text-xs text-slate-500 dark:text-slate-400">
            {t(BRAND.tagline)} • {BRAND.coordinates.label}
          </p>
        </div>

        <div className="flex flex-wrap gap-5 text-xs font-semibold text-slate-600 dark:text-slate-300">
          <Link href="/map" className="hover:text-emerald-500">
            {isAr ? 'الخريطة ثلاثية الأبعاد' : '3D Campus Map'}
          </Link>
          <Link href="/classrooms" className="hover:text-emerald-500">
            {isAr ? 'دليل القاعات' : 'Classrooms'}
          </Link>
          <Link href="/faq" className="hover:text-emerald-500">
            {isAr ? 'الأسئلة الشائعة' : 'FAQ'}
          </Link>
          <Link href="/contact" className="hover:text-emerald-500">
            {isAr ? 'الدعم والتواصل' : 'Support & Contact'}
          </Link>
          <Link href="/login" className="hover:text-emerald-500">
            {isAr ? 'بوابة الدخول' : 'Student Login'}
          </Link>
        </div>
      </div>
    </footer>
  );
}
