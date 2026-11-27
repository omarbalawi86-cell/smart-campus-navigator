'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  LogIn,
  ShieldCheck,
  AlertCircle,
  ExternalLink,
  KeyRound,
  CheckCircle2,
  Loader2,
} from 'lucide-react';
import { loginWithSis } from '@/lib/auth';
import { useCampus } from '@/lib/i18n';
import { PageShell } from '@/components/layout/PageShell';
import { GlassCard } from '@/components/ui/GlassCard';
import { LogoMark } from '@/components/brand/LogoMark';

export default function LoginPage() {
  const router = useRouter();
  const { isAr, isAuthenticated, student, sisMode, sisPortalUrl, demoAccounts, refreshSession } =
    useCampus();

  const [studentId, setStudentId] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (isAuthenticated && student) {
      router.replace('/dashboard');
    }
  }, [isAuthenticated, student, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    const res = await loginWithSis(studentId, password);
    if (!res.ok) {
      setErrorMsg(isAr ? res.messageAr : res.messageEn);
      setSubmitting(false);
      return;
    }

    await refreshSession();
    router.push('/dashboard');
  };

  return (
    <PageShell>
      <div className="mx-auto flex max-w-lg flex-col items-center py-6">
        <GlassCard className="w-full space-y-6">
          <div className="flex flex-col items-center text-center">
            <LogoMark compact />
            <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-500">
              <CheckCircle2 className="h-3.5 w-3.5" />
              {sisMode === 'live-sis'
                ? isAr
                  ? 'متصل ببوابة SIS الرسمية (Live)'
                  : 'Connected to Official YU SIS (Live)'
                : isAr
                  ? 'بوابة مصادقة نظام معلومات الطلبة (SIS Gateway)'
                  : 'Yarmouk SIS Authentication Gateway'}
            </span>
            <h1 className="mt-3 text-xl font-extrabold sm:text-2xl">
              {isAr ? 'تسجيل الدخول بنظام معلومات الطلبة' : 'Yarmouk University SIS Sign In'}
            </h1>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {isAr
                ? 'أدخل رقمك الجامعي وكلمة المرور لمزامنة جدولك الدراسي وقاعاتك مع الخريطة ثلاثية الأبعاد'
                : 'Authenticate with your university credentials to sync your SIS schedule & 3D classroom routes'}
            </p>
          </div>

          {errorMsg && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-xl border border-rose-500/40 bg-rose-500/10 p-3 text-xs text-rose-500 dark:text-rose-300"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div>
              <label htmlFor="yu-student-id" className="mb-1.5 block font-semibold">
                {isAr ? 'الرقم الجامعي' : 'University Student Number'}
              </label>
              <input
                id="yu-student-id"
                type="text"
                inputMode="numeric"
                autoComplete="username"
                required
                value={studentId}
                onChange={(e) => setStudentId(e.target.value)}
                placeholder="2026980412"
                className="w-full rounded-xl border border-slate-900/15 bg-white/80 px-3.5 py-2.5 font-mono outline-none focus:border-emerald-500 dark:border-white/10 dark:bg-slate-900/80"
              />
            </div>

            <div>
              <label htmlFor="yu-student-pass" className="mb-1.5 block font-semibold">
                {isAr ? 'كلمة مرور نظام معلومات الطلبة (SIS)' : 'SIS Portal Password'}
              </label>
              <input
                id="yu-student-pass"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full rounded-xl border border-slate-900/15 bg-white/80 px-3.5 py-2.5 outline-none focus:border-emerald-500 dark:border-white/10 dark:bg-slate-900/80"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 py-3 font-bold text-slate-950 transition hover:bg-emerald-400 disabled:opacity-60"
            >
              {submitting ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <LogIn className="h-4 w-4" />
              )}
              <span>
                {submitting
                  ? isAr
                    ? 'جاري التحقق من نظام معلومات الطلبة...'
                    : 'Verifying with Yarmouk SIS...'
                  : isAr
                    ? 'تسجيل الدخول ومزامنة الجدول'
                    : 'Sign In & Sync SIS Schedule'}
              </span>
            </button>
          </form>

          <div className="border-t border-slate-900/10 pt-4 dark:border-white/10">
            <a
              href={sisPortalUrl}
              target="_blank"
              rel="noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-900/15 bg-slate-900/5 py-2.5 text-xs font-semibold transition hover:border-emerald-500/50 dark:border-white/10 dark:bg-white/[0.04]"
            >
              <span>
                {isAr
                  ? 'فتح بوابة نظام معلومات الطلبة الرسمية (sis.yu.edu.jo)'
                  : 'Open Official Yarmouk SIS Portal (sis.yu.edu.jo)'}
              </span>
              <ExternalLink className="h-3.5 w-3.5 text-emerald-500" />
            </a>
          </div>

          {demoAccounts.length > 0 && (
            <div className="space-y-2 rounded-2xl border border-amber-500/25 bg-amber-500/5 p-3.5 text-xs">
              <div className="flex items-center gap-1.5 font-bold text-amber-600 dark:text-amber-400">
                <KeyRound className="h-3.5 w-3.5" />
                <span>
                  {isAr
                    ? 'حسابات طلبة مسجلة للاختبار الفوري (اضغط للتعبئة):'
                    : 'Registered SIS Test Accounts (Click to Autofill):'}
                </span>
              </div>
              <div className="space-y-1.5">
                {demoAccounts.map((acc) => (
                  <button
                    key={acc.studentNumber}
                    type="button"
                    onClick={() => {
                      setStudentId(acc.studentNumber);
                      setPassword(acc.password);
                      setErrorMsg(null);
                    }}
                    className="flex w-full items-center justify-between rounded-xl border border-slate-900/10 bg-white/70 px-3 py-2 text-start transition hover:border-emerald-500 dark:border-white/10 dark:bg-slate-900/70"
                  >
                    <span className="font-medium">{isAr ? acc.labelAr : acc.labelEn}</span>
                    <span className="font-mono text-[11px] text-emerald-500">
                      {acc.studentNumber}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
            <ShieldCheck className="h-4 w-4 text-emerald-500" />
            <span>
              {isAr
                ? 'جلسة مشفّرة عبر HTTP-Only Signed Cookie'
                : 'Protected via HTTP-Only HMAC-Signed Session Cookie'}
            </span>
          </div>
        </GlassCard>
      </div>
    </PageShell>
  );
}
