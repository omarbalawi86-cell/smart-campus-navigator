'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Route,
  Bot,
  DoorOpen,
  Accessibility,
  Calendar,
  MapPin,
  ArrowRight,
  ArrowLeft,
  BookOpen,
  Cpu,
  GraduationCap,
  Waves,
  Quote,
} from 'lucide-react';
import { BUILDINGS, EVENTS, SERVICES } from '@/lib/data';
import { useCampus } from '@/lib/i18n';
import { GlassCard } from '@/components/ui/GlassCard';

export function SiteSections() {
  const { isAr, t, navigateToBuilding, setIsAssistantOpen } = useCampus();
  const DirectionalArrow = isAr ? ArrowLeft : ArrowRight;

  const features = [
    {
      icon: Route,
      title: isAr ? 'توجيه المشاة الذكي (A*)' : 'A* Pedestrian Pathfinding',
      desc: isAr
        ? 'حساب أقصر مسار مشي بين البوابات والكليات مع تقدير المسافة والوقت بالدقائق.'
        : 'Computes optimal walking splines across campus quads with real-time distance and walk-time estimates.',
      accent: 'text-emerald-400 bg-emerald-500/15',
    },
    {
      icon: Bot,
      title: isAr ? 'مساعد الحرم بالذكاء الاصطناعي' : 'Bilingual AI Campus Copilot',
      desc: isAr
        ? 'اسأل بالعربية أو الإنجليزية عن أي قاعة أو خدمة ليقوم المساعد بتوجيه الكاميرا ثلاثية الأبعاد فوراً.'
        : 'Ask in Arabic or English for any lecture hall or office and watch the 3D camera fly directly there.',
      accent: 'text-sky-400 bg-sky-500/15',
    },
    {
      icon: DoorOpen,
      title: isAr ? 'حالة القاعات والمختبرات الحية' : 'Live Classroom & Lab Telemetry',
      desc: isAr
        ? 'تحقق من توفر القاعات مثل قاعة ر 15 ومختبرات الخوارزمي قبل التوجه إليها.'
        : 'Inspect real-time room occupancy, seating capacity, and lab equipment across every faculty.',
      accent: 'text-amber-400 bg-amber-500/15',
    },
    {
      icon: Accessibility,
      title: isAr ? 'مسارات ميسّرة للجميع' : 'Accessibility-First Routing',
      desc: isAr
        ? 'تصفية فورية للمسارات الخالية من الدرجات والمزودة بمنحدرات ومصاعد.'
        : 'One-tap step-free path filtering tailored for wheelchair and mobility-assisted campus navigation.',
      accent: 'text-indigo-400 bg-indigo-500/15',
    },
  ];

  const serviceIcons = [GraduationCap, BookOpen, Cpu, Waves];

  const testimonials = [
    {
      quote: isAr
        ? 'في أول أسبوع لي في الدبلوم التقني للأمن السيبراني، ساعدتني الخريطة ثلاثية الأبعاد في الوصول لقاعة ر 15 ومختبرات الخوارزمي دون أي تأخير.'
        : 'During my first week in the Cybersecurity technical diploma, the 3D map guided me straight to Hall R15 and Al-Khwarizmi labs without wasting a minute.',
      author: isAr ? 'طالب دبلوم الأمن السيبراني' : 'Cybersecurity Diploma Student',
      role: isAr ? 'الكلية الجامعية المهنية والتقنية' : 'Vocational & Technical College',
    },
    {
      quote: isAr
        ? 'ميزة المسار الميسّر بدون درجات والتبديل الفوري بين العربية والإنجليزية تجعل النظام نموذجاً متكاملاً للتحول الرقمي في جامعة اليرموك.'
        : 'The step-free accessibility toggle and instant Arabic/English mirroring set a new benchmark for digital campus transformation at Yarmouk.',
      author: isAr ? 'د. سارة العلي' : 'Dr. Sara Al-Ali',
      role: isAr ? 'كلية تكنولوجيا المعلومات وعلوم الحاسوب' : 'Faculty of IT & Computer Sciences',
    },
  ];

  return (
    <div className="space-y-20 pb-16">
      <section aria-labelledby="features-heading">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-500">
              {isAr ? 'قدرات المنصة' : 'SPATIAL CAPABILITIES'}
            </span>
            <h2 id="features-heading" className="mt-1 text-2xl font-extrabold sm:text-3xl">
              {isAr
                ? 'مصممة لتجربة جامعية تضاهي كبرى منصات التقنية'
                : 'Engineered Like a Flagship Spatial Product'}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setIsAssistantOpen(true)}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 hover:underline dark:text-emerald-400"
          >
            <span>{isAr ? 'جرّب المساعد الذكي الآن' : 'Try the AI Copilot now'}</span>
            <DirectionalArrow className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
              >
                <GlassCard hoverEffect className="h-full">
                  <div className={`inline-flex rounded-xl p-3 ${feat.accent}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-bold">{feat.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {feat.desc}
                  </p>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="services-heading">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-500">
              {isAr ? 'الخدمات الجامعية' : 'CAMPUS SERVICES'}
            </span>
            <h2 id="services-heading" className="mt-1 text-2xl font-extrabold sm:text-3xl">
              {isAr ? 'الوصول السريع لمرافق وخدمات الطلبة' : 'Essential Student Services & Portals'}
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 hover:underline dark:text-emerald-400"
          >
            <span>{isAr ? 'جميع الخدمات' : 'All Services'}</span>
            <DirectionalArrow className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {SERVICES.map((srv, idx) => {
            const Icon = serviceIcons[idx % serviceIcons.length];
            const bld = BUILDINGS.find((b) => b.id === srv.buildingId);
            return (
              <GlassCard key={srv.id} hoverEffect className="flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                      <Icon className="h-4 w-4" />
                      <span>{bld ? t(bld.name) : ''}</span>
                    </span>
                    <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-600 dark:text-emerald-300">
                      {isAr ? 'متاح الآن' : 'OPEN'}
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg font-bold">{t(srv.title)}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {t(srv.description)}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-slate-900/10 pt-3 text-xs dark:border-white/10">
                  <span className="font-mono text-slate-500">{t(srv.hours)}</span>
                  <Link
                    href="/map"
                    onClick={() => navigateToBuilding(srv.buildingId)}
                    className="inline-flex items-center gap-1 font-bold text-emerald-600 hover:underline dark:text-emerald-400"
                  >
                    <MapPin className="h-3.5 w-3.5" />
                    <span>{isAr ? 'حدد على الخريطة' : 'Locate in 3D'}</span>
                  </Link>
                </div>
              </GlassCard>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="events-heading">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-500">
              {isAr ? 'الفعاليات القادمة' : 'LIVE CAMPUS EVENTS'}
            </span>
            <h2 id="events-heading" className="mt-1 text-2xl font-extrabold sm:text-3xl">
              {isAr ? 'المؤتمرات والأنشطة الطلابية في اليرموك' : 'Upcoming Conferences & Student Events'}
            </h2>
          </div>
          <Link
            href="/events"
            className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 hover:underline dark:text-emerald-400"
          >
            <span>{isAr ? 'عرض التقويم' : 'View Calendar'}</span>
            <DirectionalArrow className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {EVENTS.map((ev) => (
            <GlassCard key={ev.id} hoverEffect className="flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs text-amber-600 dark:text-amber-400">
                  <span className="inline-flex items-center gap-1.5 font-mono font-semibold">
                    <Calendar className="h-3.5 w-3.5" />
                    {ev.date}
                  </span>
                  <span className="font-mono">{ev.time}</span>
                </div>
                <h3 className="mt-3 text-base font-bold leading-snug">{t(ev.title)}</h3>
                <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">{t(ev.hall)}</p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-slate-900/10 pt-3 dark:border-white/10">
                <span className="text-[11px] text-slate-500">
                  {ev.seatsRemaining} {isAr ? 'مقعد متاح' : 'seats left'}
                </span>
                <Link
                  href="/map"
                  onClick={() => navigateToBuilding(ev.buildingId)}
                  className="rounded-lg bg-emerald-500/15 px-3 py-1.5 text-xs font-bold text-emerald-600 transition hover:bg-emerald-500 hover:text-slate-950 dark:text-emerald-300"
                >
                  {isAr ? 'التوجيه للموقع' : 'Route to Venue'}
                </Link>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      <section aria-label={isAr ? 'آراء الطلبة وأعضاء الهيئة التدريسية' : 'Campus Voices'}>
        <div className="grid gap-5 md:grid-cols-2">
          {testimonials.map((item, i) => (
            <GlassCard key={i} className="relative">
              <Quote className="h-7 w-7 text-emerald-500/30" />
              <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                “{item.quote}”
              </p>
              <div className="mt-4 border-t border-slate-900/10 pt-3 dark:border-white/10">
                <p className="text-xs font-bold">{item.author}</p>
                <p className="text-[11px] text-slate-500">{item.role}</p>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden rounded-3xl border border-emerald-500/30 bg-gradient-to-br from-emerald-950 via-slate-950 to-slate-900 p-8 text-white shadow-2xl sm:p-12">
        <div className="relative z-10 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <span className="rounded-full bg-emerald-500/20 px-3 py-1 font-mono text-xs font-semibold text-emerald-300">
              {isAr ? 'جاهز للانطلاق' : 'READY FOR DEPLOYMENT'}
            </span>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-4xl">
              {isAr
                ? 'ابدأ رحلتك الذكية داخل حرم جامعة اليرموك الآن'
                : 'Experience the Future of Campus Navigation Today'}
            </h2>
            <p className="mt-2 text-sm text-slate-300">
              {isAr
                ? 'استعرض الخريطة ثلاثية الأبعاد، تحقق من جدولك الدراسي، أو تحدث مع المساعد الذكي.'
                : 'Explore the 3D campus map, sync your personal lecture schedule, or launch the AI Copilot.'}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/map"
              className="rounded-full bg-emerald-500 px-6 py-3.5 text-sm font-bold text-slate-950 transition hover:bg-emerald-400"
            >
              {isAr ? 'دخول الخريطة التفاعلية' : 'Open Interactive 3D Map'}
            </Link>
            <Link
              href="/dashboard"
              className="rounded-full border border-white/20 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/20"
            >
              {isAr ? 'لوحة الطالب' : 'Student Dashboard'}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
