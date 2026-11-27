'use client';

import React from 'react';
import Link from 'next/link';
import {
  Clock,
  Navigation,
  Bell,
  GraduationCap,
  Award,
  ExternalLink,
  CheckCircle2,
  LogIn,
  RefreshCw,
  LogOut,
} from 'lucide-react';
import { BUILDINGS } from '@/lib/data';
import { useCampus } from '@/lib/i18n';
import { PageShell } from '@/components/layout/PageShell';
import { GlassCard } from '@/components/ui/GlassCard';
import { LoadingState } from '@/components/ui/LoadingState';

export default function DashboardPage() {
  const {
    isAr,
    t,
    navigateToBuilding,
    authLoading,
    isAuthenticated,
    student,
    sisMode,
    sisSyncedAt,
    refreshSession,
    signOut,
  } = useCampus();

  if (authLoading) {
    return (
      <PageShell>
        <LoadingState
          label={
            isAr
              ? 'جاري التحقق من جلسة نظام معلومات الطلبة...'
              : 'Verifying Yarmouk SIS session...'
          }
        />
      </PageShell>
    );
  }

  if (!isAuthenticated || !student) {
    return (
      <PageShell>
        <div className="mx-auto max-w-lg py-12 text-center">
          <GlassCard className="space-y-4">
            <span className="inline-flex rounded-full bg-amber-500/15 px-3 py-1 font-mono text-xs font-bold text-amber-500">
              {isAr ? 'مطلوب تسجيل الدخول' : 'SIS AUTHENTICATION REQUIRED'}
            </span>
            <h1 className="text-2xl font-extrabold">
              {isAr ? 'سجّل الدخول لعرض جدولك الدراسي' : 'Sign In to Access Your Student Dashboard'}
            </h1>
            <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              {isAr
                ? 'قم بتسجيل الدخول برقمك الجامعي لمزامنة محاضراتك، قاعاتك، ومعدلك التراكمي من نظام معلومات الطلبة.'
                : 'Sign in with your Yarmouk University student number to sync your lectures, rooms, and GPA from SIS.'}
            </p>
            <div className="pt-2">
              <Link
                href="/login"
                className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3 text-xs font-bold text-slate-950 transition hover:bg-emerald-400"
              >
                <LogIn className="h-4 w-4" />
                <span>{isAr ? 'الانتقال إلى تسجيل الدخول' : 'Go to SIS Login'}</span>
              </Link>
            </div>
          </GlassCard>
        </div>
      </PageShell>
    );
  }

  const nextLecture = student.schedule[0];
  const nextBuilding = nextLecture
    ? BUILDINGS.find((b) => b.id === nextLecture.buildingId)
    : undefined;
  const progressPct = Math.round((student.completedCredits / student.totalCredits) * 100);

  return (
    <PageShell>
      <div className="space-y-6">
        <GlassCard className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs font-semibold text-emerald-500">
                {isAr ? 'الرقم الجامعي:' : 'STUDENT ID:'} {student.studentNumber}
              </span>
              <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-500">
                {sisMode === 'live-sis' ? 'SIS LIVE SYNC' : 'SIS VERIFIED SESSION'}
              </span>
            </div>
            <h1 className="mt-1 text-2xl font-extrabold sm:text-3xl">
              {isAr ? `مرحباً، ${t(student.name)}` : `Welcome back, ${t(student.name)}`}
            </h1>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              {t(student.program)} • {t(student.faculty)}
            </p>
            {sisSyncedAt && (
              <p className="mt-1 font-mono text-[11px] text-slate-500">
                {isAr ? 'آخر مزامنة:' : 'Last SIS sync:'}{' '}
                {new Date(sisSyncedAt).toLocaleTimeString()}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-center">
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                {isAr ? 'المعدل التراكمي' : 'Cumulative GPA'}
              </p>
              <p className="font-mono text-lg font-extrabold text-emerald-500">{student.gpa}</p>
            </div>
            <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-center">
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                {isAr ? 'الساعات المنجزة' : 'Credits'}
              </p>
              <p className="font-mono text-lg font-extrabold text-amber-500">
                {student.completedCredits}/{student.totalCredits}
              </p>
            </div>
            <div className="flex flex-col gap-1.5">
              <button
                type="button"
                onClick={() => refreshSession()}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-900/15 px-3 py-2 text-xs font-semibold hover:border-emerald-500 dark:border-white/15"
              >
                <RefreshCw className="h-3.5 w-3.5 text-emerald-500" />
                <span>{isAr ? 'مزامنة' : 'Sync'}</span>
              </button>
              <button
                type="button"
                onClick={() => signOut()}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs font-semibold text-rose-400 hover:bg-rose-500 hover:text-white"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>{isAr ? 'خروج' : 'Logout'}</span>
              </button>
            </div>
          </div>
        </GlassCard>

        <div className="grid gap-6 lg:grid-cols-3">
          {nextLecture && (
            <GlassCard className="border-emerald-500/40 lg:col-span-2">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 font-mono text-xs font-bold text-emerald-500">
                  <Clock className="h-3.5 w-3.5" />
                  {isAr ? 'المحاضرة القادمة' : 'UPCOMING LECTURE'}
                </span>
                <span className="font-mono text-xs text-slate-500">{nextLecture.time}</span>
              </div>

              <h2 className="mt-4 text-xl font-extrabold">{t(nextLecture.courseName)}</h2>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                {nextLecture.courseCode} • {nextBuilding ? t(nextBuilding.name) : ''} (
                {nextLecture.roomCode})
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-900/10 pt-4 dark:border-white/10">
                <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                  {isAr
                    ? 'مسار المشي جاهز من البوابة الغربية الرئيسية'
                    : 'Pedestrian route ready from Main West Gate'}
                </span>
                <Link
                  href="/map"
                  onClick={() => navigateToBuilding(nextLecture.buildingId)}
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-5 py-2.5 text-xs font-bold text-slate-950 transition hover:bg-emerald-400"
                >
                  <Navigation className="h-3.5 w-3.5" />
                  <span>{isAr ? 'ابدأ الملاحة للقاعة الآن' : 'Navigate to Classroom'}</span>
                </Link>
              </div>
            </GlassCard>
          )}

          <GlassCard>
            <div className="mb-3 flex items-center gap-2">
              <Bell className="h-4 w-4 text-amber-500" />
              <h2 className="text-sm font-bold">
                {isAr ? 'التنبيهات الأكاديمية' : 'Campus Notifications'}
              </h2>
            </div>
            <div className="space-y-3">
              {student.notifications.map((n) => (
                <div
                  key={n.id}
                  className="rounded-xl border border-slate-900/10 bg-slate-900/5 p-3 text-xs dark:border-white/10 dark:bg-white/[0.03]"
                >
                  <p className="font-medium leading-relaxed">{t(n.title)}</p>
                  <p className="mt-1 font-mono text-[10px] text-slate-500">{t(n.time)}</p>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <GlassCard className="lg:col-span-2">
            <div className="mb-4 flex items-center gap-2">
              <GraduationCap className="h-4 w-4 text-emerald-500" />
              <h2 className="text-base font-bold">
                {isAr ? 'الجدول الدراسي الأسبوعي (SIS)' : 'Weekly Academic Schedule (SIS)'}
              </h2>
            </div>

            <div className="space-y-3">
              {student.schedule.map((item) => {
                const bld = BUILDINGS.find((b) => b.id === item.buildingId);
                return (
                  <div
                    key={item.id}
                    className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-900/10 bg-slate-900/[0.03] p-4 sm:flex-row sm:items-center dark:border-white/10 dark:bg-white/[0.02]"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-emerald-500">
                          {item.courseCode}
                        </span>
                        <span className="text-xs text-slate-500">• {t(item.days)}</span>
                      </div>
                      <h3 className="mt-1 text-sm font-bold">{t(item.courseName)}</h3>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {bld ? t(bld.name) : ''} • {item.roomCode} ({item.time})
                      </p>
                    </div>

                    <Link
                      href="/map"
                      onClick={() => navigateToBuilding(item.buildingId)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500/15 px-3.5 py-2 text-xs font-bold text-emerald-600 transition hover:bg-emerald-500 hover:text-slate-950 dark:text-emerald-300"
                    >
                      <Navigation className="h-3.5 w-3.5" />
                      <span>{isAr ? 'المسار 3D' : '3D Route'}</span>
                    </Link>
                  </div>
                );
              })}
            </div>
          </GlassCard>

          <GlassCard className="space-y-4">
            <div className="flex items-center gap-2">
              <Award className="h-4 w-4 text-amber-500" />
              <h2 className="text-base font-bold">
                {isAr ? 'تقدم الخطة الدراسية' : 'Degree Progress'}
              </h2>
            </div>
            <div>
              <div className="mb-1.5 flex justify-between text-xs font-semibold">
                <span>{isAr ? 'نسبة الإنجاز' : 'Completion'}</span>
                <span className="font-mono text-emerald-500">{progressPct}%</span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-900/10 dark:bg-white/10">
                <div
                  className="h-full rounded-full bg-emerald-500"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            <div className="space-y-2 border-t border-slate-900/10 pt-4 text-xs dark:border-white/10">
              <p className="font-bold text-slate-500">
                {isAr ? 'روابط بوابات الجامعة' : 'Quick University Portals'}
              </p>
              <a
                href="https://sis.yu.edu.jo"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-xl bg-slate-900/5 p-3 font-semibold hover:text-emerald-500 dark:bg-white/5"
              >
                <span>{isAr ? 'نظام معلومات الطلبة (SIS)' : 'Student Information System'}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href="https://elearning.yu.edu.jo"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-xl bg-slate-900/5 p-3 font-semibold hover:text-emerald-500 dark:bg-white/5"
              >
                <span>{isAr ? 'منصة التعليم الإلكتروني' : 'Yarmouk e-Learning'}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <div className="flex items-center gap-2 pt-2 text-[11px] text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="h-4 w-4" />
                <span>{t(student.scholarshipStatus)}</span>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </PageShell>
  );
}
