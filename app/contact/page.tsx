'use client';

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { BRAND } from '@/lib/brand';
import { useCampus } from '@/lib/i18n';
import { PageShell } from '@/components/layout/PageShell';
import { GlassCard } from '@/components/ui/GlassCard';

export default function ContactPage() {
  const { isAr } = useCampus();
  const [submitted, setSubmitted] = useState(false);

  return (
    <PageShell>
      <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
        <div className="space-y-4">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-500">
            {isAr ? 'الدعم الفني والإرشاد' : 'CAMPUS SUPPORT DESK'}
          </span>
          <h1 className="text-3xl font-extrabold">
            {isAr ? 'تواصل مع فريق الملاحة الذكية' : 'Contact Spatial Campus Support'}
          </h1>
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {isAr
              ? 'هل واجهت مشكلة في تحديد موقع قاعة دراسية أو ترغب باقتراح ميزة جديدة لمنصة جامعة اليرموك؟ أرسل رسالتك مباشرة.'
              : 'Need assistance locating a lecture hall or reporting accessibility feedback on the Yarmouk University campus? Reach our support team directly.'}
          </p>

          <GlassCard className="space-y-3 text-xs">
            <div className="flex items-center gap-3">
              <MapPin className="h-4 w-4 text-emerald-500" />
              <span>{BRAND.coordinates.label}</span>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-sky-400" />
              <span>spatial-support@yu.edu.jo</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="h-4 w-4 text-amber-400" />
              <span dir="ltr">+962 2 721 1111</span>
            </div>
          </GlassCard>
        </div>

        <GlassCard>
          {submitted ? (
            <div className="flex h-full flex-col items-center justify-center py-8 text-center">
              <CheckCircle2 className="h-12 w-12 text-emerald-500" />
              <h2 className="mt-3 text-lg font-bold">
                {isAr ? 'تم استلام رسالتك بنجاح' : 'Message Received'}
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                {isAr
                  ? 'سيقوم فريق الدعم الفني بالرد عليك عبر البريد الجامعي قريباً.'
                  : 'Our campus operations team will respond to your university email shortly.'}
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-5 rounded-full bg-emerald-500 px-5 py-2 text-xs font-bold text-slate-950"
              >
                {isAr ? 'إرسال رسالة أخرى' : 'Send Another Message'}
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="space-y-4 text-xs"
            >
              <div>
                <label className="mb-1 block font-semibold">
                  {isAr ? 'الاسم الكامل' : 'Full Name'}
                </label>
                <input
                  type="text"
                  required
                  placeholder={isAr ? 'أدخل اسمك...' : 'Enter your full name...'}
                  className="w-full rounded-xl border border-slate-900/15 bg-white/80 px-3.5 py-2.5 outline-none focus:border-emerald-500 dark:border-white/10 dark:bg-slate-900/80"
                />
              </div>

              <div>
                <label className="mb-1 block font-semibold">
                  {isAr ? 'البريد الجامعي' : 'University Email'}
                </label>
                <input
                  type="email"
                  required
                  placeholder="2026980412@ses.yu.edu.jo"
                  className="w-full rounded-xl border border-slate-900/15 bg-white/80 px-3.5 py-2.5 outline-none focus:border-emerald-500 dark:border-white/10 dark:bg-slate-900/80"
                />
              </div>

              <div>
                <label className="mb-1 block font-semibold">
                  {isAr ? 'تفاصيل الرسالة' : 'Message'}
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder={
                    isAr ? 'اكتب استفسارك أو اقتراحك هنا...' : 'Describe your inquiry or feedback...'
                  }
                  className="w-full rounded-xl border border-slate-900/15 bg-white/80 px-3.5 py-2.5 outline-none focus:border-emerald-500 dark:border-white/10 dark:bg-slate-900/80"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 py-3 font-bold text-slate-950 transition hover:bg-emerald-400"
              >
                <Send className="h-4 w-4" />
                <span>{isAr ? 'إرسال الطلب' : 'Submit Support Request'}</span>
              </button>
            </form>
          )}
        </GlassCard>
      </div>
    </PageShell>
  );
}
