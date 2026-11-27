'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Sun, Moon, Globe, Search, Menu, X, User, LogIn } from 'lucide-react';
import { useCampus } from '@/lib/i18n';
import { LogoMark } from '@/components/brand/LogoMark';

export function Navbar() {
  const pathname = usePathname();
  const { isAr, t, toggleLocale, theme, toggleTheme, isAuthenticated, student } = useCampus();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: '/', label: isAr ? 'الرئيسية' : 'Home' },
    { href: '/map', label: isAr ? 'الخريطة 3D' : '3D Map' },
    { href: '/classrooms', label: isAr ? 'القاعات' : 'Classrooms' },
    { href: '/services', label: isAr ? 'الخدمات' : 'Services' },
    { href: '/events', label: isAr ? 'الفعاليات' : 'Events' },
    { href: '/dashboard', label: isAr ? 'لوحة الطالب' : 'Dashboard' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-900/10 bg-white/75 backdrop-blur-xl dark:border-white/10 dark:bg-[#05070B]/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href="/" aria-label="Yarmouk Spatial OS Home">
          <LogoMark />
        </Link>

        <nav aria-label="Primary Navigation" className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'bg-emerald-500 text-slate-950'
                    : 'text-slate-600 hover:bg-slate-900/5 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/search"
            aria-label={isAr ? 'بحث شامل' : 'Global Search'}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-900/10 bg-slate-900/5 text-slate-700 transition hover:border-emerald-500/50 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
          >
            <Search className="h-4 w-4" />
          </Link>

          <button
            type="button"
            onClick={toggleLocale}
            aria-label={isAr ? 'Switch to English' : 'التبديل إلى العربية'}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-slate-900/10 bg-slate-900/5 px-3 text-xs font-bold text-slate-700 transition hover:border-emerald-500/50 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
          >
            <Globe className="h-3.5 w-3.5 text-emerald-500" />
            <span>{isAr ? 'EN' : 'عربي'}</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isAr ? 'تبديل المظهر' : 'Toggle Dark/Light Theme'}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-900/10 bg-slate-900/5 text-slate-700 transition hover:border-emerald-500/50 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 text-amber-400" />
            ) : (
              <Moon className="h-4 w-4 text-slate-700" />
            )}
          </button>

          {isAuthenticated && student ? (
            <Link
              href="/profile"
              aria-label={isAr ? 'الملف الشخصي' : 'Student Profile'}
              className="hidden h-9 items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/15 px-3 text-xs font-bold text-emerald-600 transition hover:bg-emerald-500 hover:text-slate-950 sm:inline-flex dark:text-emerald-300"
            >
              <User className="h-3.5 w-3.5" />
              <span className="max-w-[96px] truncate">{t(student.name).split(' ')[0]}</span>
            </Link>
          ) : (
            <Link
              href="/login"
              aria-label={isAr ? 'تسجيل الدخول' : 'SIS Sign In'}
              className="hidden h-9 items-center gap-1.5 rounded-full bg-emerald-500 px-3.5 text-xs font-bold text-slate-950 transition hover:bg-emerald-400 sm:inline-flex"
            >
              <LogIn className="h-3.5 w-3.5" />
              <span>{isAr ? 'دخول SIS' : 'SIS Login'}</span>
            </Link>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-900/10 md:hidden dark:border-white/10"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-900/10 bg-white px-4 py-4 md:hidden dark:border-white/10 dark:bg-[#05070B]">
          <div className="flex flex-col gap-1.5">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`rounded-xl px-4 py-2.5 text-sm font-semibold ${
                  pathname === link.href
                    ? 'bg-emerald-500 text-slate-950'
                    : 'text-slate-700 dark:text-slate-200'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-2 flex gap-2 border-t border-slate-900/10 pt-3 dark:border-white/10">
              <Link
                href="/faq"
                onClick={() => setMobileOpen(false)}
                className="flex-1 rounded-xl bg-slate-900/5 py-2 text-center text-xs font-semibold dark:bg-white/5"
              >
                {isAr ? 'الأسئلة الشائعة' : 'FAQ'}
              </Link>
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="flex-1 rounded-xl bg-slate-900/5 py-2 text-center text-xs font-semibold dark:bg-white/5"
              >
                {isAr ? 'تواصل معنا' : 'Contact'}
              </Link>
              <Link
                href={isAuthenticated ? '/profile' : '/login'}
                onClick={() => setMobileOpen(false)}
                className="flex-1 rounded-xl bg-emerald-500/20 py-2 text-center text-xs font-bold text-emerald-500"
              >
                {isAuthenticated
                  ? isAr
                    ? 'حسابي'
                    : 'Profile'
                  : isAr
                    ? 'دخول SIS'
                    : 'SIS Login'}
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
