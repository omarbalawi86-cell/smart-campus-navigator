'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BRAND } from '@/lib/brand';
import { useCampus } from '@/lib/i18n';

export function LaunchSequence() {
  const { isAr, t } = useCampus();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const seen = sessionStorage.getItem('yu-spatial-intro');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!seen && !reduced) {
      setVisible(true);
      sessionStorage.setItem('yu-spatial-intro', '1');
      const timer = setTimeout(() => setVisible(false), 1450);
      return () => clearTimeout(timer);
    }
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: 'easeOut' } }}
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-[#05070B] px-6 text-center"
        >
          <motion.div
            initial={{ scale: 0.88, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="flex flex-col items-center gap-4"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-3 shadow-2xl shadow-emerald-500/20">
              <img
                src={BRAND.logos.primary}
                alt={t(BRAND.university)}
                className="h-full w-full object-contain"
              />
            </div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-emerald-400">
              {isAr ? 'تهيئة الخريطة ثلاثية الأبعاد...' : 'INITIALIZING 3D CAMPUS TWIN'}
            </p>
            <h2 className="text-2xl font-extrabold tracking-tight text-white">
              {t(BRAND.name)}
            </h2>
            <div className="mt-1 h-1 w-48 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 1.1, ease: 'easeInOut' }}
                className="h-full w-full bg-gradient-to-r from-emerald-500 via-sky-400 to-amber-400"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
