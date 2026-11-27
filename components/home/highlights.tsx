'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useCampus } from '@/lib/i18n';

function AnimatedCounter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let frame = 0;
    const totalFrames = 45;
    const timer = setInterval(() => {
      frame += 1;
      const progress = Math.min(1, frame / totalFrames);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(target * eased));
      if (frame >= totalFrames) clearInterval(timer);
    }, 24);
    return () => clearInterval(timer);
  }, [target]);

  return (
    <span className="font-mono text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

export function CampusHighlights() {
  const { isAr } = useCampus();

  const stats = [
    {
      value: 42000,
      suffix: '+',
      label: isAr ? 'طالب وطالبة في الحرم الجامعي' : 'Active Campus Students',
    },
    {
      value: 16,
      suffix: '',
      label: isAr ? 'كلية ومجمع أكاديمي متصل' : 'Connected Academic Faculties',
    },
    {
      value: 99,
      suffix: '.8%',
      label: isAr ? 'دقة التوجيه المكاني للمشاة' : 'Pedestrian Routing Precision',
    },
    {
      value: 2,
      suffix: 's',
      label: isAr ? 'زمن الاستجابة الفوري للمساعد الذكي' : 'Real-Time AI Copilot Response',
    },
  ];

  return (
    <section aria-label={isAr ? 'إحصائيات الحرم الذكي' : 'Smart Campus Telemetry'} className="py-10">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.08, duration: 0.45 }}
            className="glass-panel rounded-2xl p-6 text-center"
          >
            <AnimatedCounter target={item.value} suffix={item.suffix} />
            <p className="mt-2 text-xs font-medium text-slate-600 dark:text-slate-400">
              {item.label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
