'use client';

import React from 'react';
import { PageShell } from '@/components/layout/PageShell';
import { LaunchSequence } from '@/components/launch/LaunchSequence';
import { Hero } from '@/components/home/Hero';
import { CampusHighlights } from '@/components/home/highlights';
import { SiteSections } from '@/components/home/SiteSections';

export function HomeExperience() {
  return (
    <PageShell>
      <LaunchSequence />
      <Hero />
      <CampusHighlights />
      <SiteSections />
    </PageShell>
  );
}
