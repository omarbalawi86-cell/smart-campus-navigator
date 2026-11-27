'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { User, LogOut, Award, BookOpen, Mail, Calendar, LogIn } from 'lucide-react';
import { useCampus } from '@/lib/i18n';
import { PageShell } from '@/components/layout/PageShell';
import { GlassCard } from '@/components/ui/GlassCard';
import { LoadingState } from '@/components/ui/LoadingState';

export default function ProfilePage() {
  const router = useRouter();
  const { isAr, t, authLoading, isAuthenticated, student, signOut } = useCampus();

  const handleLogout = async () => {
    await signOut();
    router.push('/login');
  };

  if (authLoading) {
    return (
      <PageShell>
        <LoadingState />
      </PageShell>
    );
  }

  if (!isAuthenticated || !student) {
    return (
      <PageShell>
        <div className="mx-auto max-w-md py-12 text-center">
          <GlassCard className="space-y-4">
            <h1 className="text-xl font-extrabold">
              {isAr ? 'لا توجد جلسة طالب نشطة' : 'No Active Student Session'}
            </h1>
            <p className="text-xs text-slate-500">
              {isAr
                ? 'سجّل الدخول عبر نظام معلومات الطلبة لعرض ملفك الجامعي.'
                : 'Sign in via Yarmouk SIS to view your academic profile.'}
            </p>
            <Link
              href="/login"
              className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-5 py-2.5 text-xs font-bold text-slate-950"
            >
              <LogIn className="h-4 w-4" />
              <span>{isAr ? 'تسجيل الدخول' : 'Sign In'}</span>
            </Link>
          </GlassCard>
        </div>
      </PageShell>
    );
  }

  return (
    <PageShell>
      <div className="mx-auto max-w-2xl space-y-6">
        <GlassCard className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/20 text-emerald-500">
                <User className="h-7 w-7" />
              </div>
              <div>
                <h1 className="text-xl font-extrabold">{t(student.name)}</h1>
                <p className="font-mono text-xs text-emerald-500">{student.studentNumber}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2 text-xs font-bold text-rose-400 transition hover:bg-rose-500 hover:text-white"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>{isAr ? 'تسجيل الخروج' : 'Sign Out'}</span>
            </button>
          </div>

          <div className="grid gap-4 border-t border-slate-900/10 pt-4 text-xs sm:grid-cols-2 dark:border-white/10">
            <div className="rounded-xl bg-slate-900/5 p-3.5 dark:bg-white/[0.03]">
              <span className="inline-flex items-center gap-1.5 text-slate-500">
                <BookOpen className="h-3.5 w-3.5 text-emerald-500" />
                {isAr ? 'البرنامج الأكاديمي' : 'Academic Program'}
              </span>
              <p className="mt-1 font-bold">{t(student.program)}</p>
            </div>

            <div className="rounded-xl bg-slate-900/5 p-3.5 dark:bg-white/[0.03]">
              <span className="inline-flex items-center gap-1.5 text-slate-500">
                <Award className="h-3.5 w-3.5 text-amber-500" />
                {isAr ? 'الكلية' : 'Faculty'}
              </span>
              <p className="mt-1 font-bold">{t(student.faculty)}</p>
            </div>

            <div className="rounded-xl bg-slate-900/5 p-3.5 dark:bg-white/[0.03]">
              <span className="inline-flex items-center gap-1.5 text-slate-500">
                <Mail className="h-3.5 w-3.5 text-sky-400" />
                {isAr ? 'البريد الجامعي الرسمي' : 'University Email'}
              </span>
              <p className="mt-1 font-mono font-semibold">{student.email}</p>
            </div>

            <div className="rounded-xl bg-slate-900/5 p-3.5 dark:bg-white/[0.03]">
              <span className="inline-flex items-center gap-1.5 text-slate-500">
                <Calendar className="h-3.5 w-3.5 text-emerald-500" />
                {isAr ? 'الفصل الدراسي' : 'Academic Term'}
              </span>
              <p className="mt-1 font-semibold">{student.academicYear}</p>
            </div>
          </div>
        </GlassCard>
      </div>
    </PageShell>
  );
}
