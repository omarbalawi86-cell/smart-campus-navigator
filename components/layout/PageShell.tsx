'use client';

import React from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

export function PageShell({
  children,
  hideFooter = false,
}: {
  children: React.ReactNode;
  hideFooter?: boolean;
}) {
  return (
    <div className="flex min-h-dvh flex-col">
      <Navbar />
      <main id="main-content" className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6">
        {children}
      </main>
      {!hideFooter && <Footer />}
    </div>
  );
}
