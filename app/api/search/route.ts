import { NextResponse } from 'next/server';
import { BUILDINGS, CLASSROOMS, EVENTS, SERVICES } from '@/lib/data';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = (searchParams.get('q') || '').trim().toLowerCase();

  if (!q) {
    return NextResponse.json({
      data: { buildings: BUILDINGS, classrooms: CLASSROOMS, events: EVENTS, services: SERVICES },
    });
  }

  const buildings = BUILDINGS.filter(
    (b) =>
      b.name.en.toLowerCase().includes(q) ||
      b.name.ar.includes(q) ||
      b.code.toLowerCase().includes(q) ||
      b.landmarks.some((l) => l.en.toLowerCase().includes(q) || l.ar.includes(q))
  );

  const classrooms = CLASSROOMS.filter(
    (c) =>
      c.code.toLowerCase().includes(q) ||
      c.nextSession.en.toLowerCase().includes(q) ||
      c.nextSession.ar.includes(q)
  );

  const events = EVENTS.filter(
    (e) => e.title.en.toLowerCase().includes(q) || e.title.ar.includes(q)
  );

  const services = SERVICES.filter(
    (s) => s.title.en.toLowerCase().includes(q) || s.title.ar.includes(q)
  );

  return NextResponse.json({ data: { buildings, classrooms, events, services } });
}
