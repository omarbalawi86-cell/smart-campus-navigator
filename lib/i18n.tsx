'use client';

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import type {
  Locale,
  ThemeMode,
  LocalizedText,
  RouteResult,
  StudentProfile,
  SisIntegrationMode,
  FacilityBooking,
} from './types';
import { BUILDINGS, findShortestCampusRoute } from './data';
import { fetchSisSession, logoutFromSis, type DemoAccountHint } from './auth';

interface CampusContextValue {
  locale: Locale;
  isAr: boolean;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  t: (text: LocalizedText) => string;
  theme: ThemeMode;
  toggleTheme: () => void;

  selectedBuildingId: string;
  hasUserSelectedBuilding: boolean;
  setSelectedBuildingId: (id: string, markUserSelection?: boolean) => void;
  resetBuildingSelection: () => void;
  hoveredBuildingId: string | null;
  setHoveredBuildingId: (id: string | null) => void;
  originBuildingId: string;
  setOriginBuildingId: (id: string) => void;
  destinationBuildingId: string | null;
  requireAccessible: boolean;
  toggleAccessible: () => void;
  activeRoute: RouteResult | null;
  navigateToBuilding: (destId: string, customOriginId?: string) => void;
  clearRoute: () => void;

  bookings: FacilityBooking[];
  addBooking: (booking: Omit<FacilityBooking, 'id' | 'referenceCode' | 'createdAt'>) => FacilityBooking;
  cancelBooking: (id: string) => void;

  isAssistantOpen: boolean;
  setIsAssistantOpen: (open: boolean) => void;

  authLoading: boolean;
  isAuthenticated: boolean;
  student: StudentProfile | null;
  sisMode: SisIntegrationMode;
  sisPortalUrl: string;
  sisSyncedAt: string | null;
  demoAccounts: DemoAccountHint[];
  refreshSession: () => Promise<void>;
  signOut: () => Promise<void>;
}

const CampusContext = createContext<CampusContextValue | null>(null);

export function CampusProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('en');
  const [theme, setTheme] = useState<ThemeMode>('dark');
  const [selectedBuildingId, setSelectedBuildingIdState] = useState<string>('khwarizmi');
  const [hasUserSelectedBuilding, setHasUserSelectedBuilding] = useState<boolean>(false);
  const [hoveredBuildingId, setHoveredBuildingId] = useState<string | null>(null);
  const [originBuildingId, setOriginBuildingIdState] = useState<string>('west-gate');
  const [destinationBuildingId, setDestinationBuildingId] = useState<string | null>(null);
  const [requireAccessible, setRequireAccessible] = useState<boolean>(false);
  const [activeRoute, setActiveRoute] = useState<RouteResult | null>(null);
  const [bookings, setBookings] = useState<FacilityBooking[]>([]);
  const [isAssistantOpen, setIsAssistantOpen] = useState<boolean>(false);

  const [authLoading, setAuthLoading] = useState<boolean>(true);
  const [student, setStudent] = useState<StudentProfile | null>(null);
  const [sisMode, setSisMode] = useState<SisIntegrationMode>('sis-gateway-sandbox');
  const [sisPortalUrl, setSisPortalUrl] = useState<string>('https://sis.yu.edu.jo');
  const [sisSyncedAt, setSisSyncedAt] = useState<string | null>(null);
  const [demoAccounts, setDemoAccounts] = useState<DemoAccountHint[]>([]);

  const refreshSession = useCallback(async () => {
    setAuthLoading(true);
    try {
      const session = await fetchSisSession();
      setStudent(session.authenticated ? session.student : null);
      setSisMode(session.mode);
      setSisPortalUrl(session.sisPortalUrl);
      setSisSyncedAt(session.syncedAt);
      setDemoAccounts(session.demoAccounts ?? []);
    } finally {
      setAuthLoading(false);
    }
  }, []);

  const signOut = useCallback(async () => {
    await logoutFromSis();
    setStudent(null);
    setSisSyncedAt(null);
    await refreshSession();
  }, [refreshSession]);

  useEffect(() => {
    refreshSession();
  }, [refreshSession]);

  useEffect(() => {
    const savedLocale = localStorage.getItem('yu-locale') as Locale | null;
    const savedTheme = localStorage.getItem('yu-theme') as ThemeMode | null;
    const savedBookings = localStorage.getItem('yu-facility-bookings');
    if (savedLocale === 'ar' || savedLocale === 'en') setLocaleState(savedLocale);
    if (savedTheme === 'light' || savedTheme === 'dark') setTheme(savedTheme);
    if (savedBookings) {
      try {
        const parsed = JSON.parse(savedBookings);
        if (Array.isArray(parsed)) setBookings(parsed);
      } catch {
        // ignore malformed cache
      }
    }
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = locale;
    root.dir = locale === 'ar' ? 'rtl' : 'ltr';
    localStorage.setItem('yu-locale', locale);
  }, [locale]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('yu-theme', theme);
  }, [theme]);

  const setLocale = useCallback((next: Locale) => setLocaleState(next), []);
  const toggleLocale = useCallback(
    () => setLocaleState((prev) => (prev === 'en' ? 'ar' : 'en')),
    []
  );
  const toggleTheme = useCallback(
    () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark')),
    []
  );

  const t = useCallback(
    (text: LocalizedText) => (locale === 'ar' ? text.ar : text.en),
    [locale]
  );

  const setSelectedBuildingId = useCallback((id: string, markUserSelection = true) => {
    setSelectedBuildingIdState(id);
    if (markUserSelection) {
      setHasUserSelectedBuilding(true);
    }
  }, []);

  const resetBuildingSelection = useCallback(() => {
    setHasUserSelectedBuilding(false);
    setDestinationBuildingId(null);
    setActiveRoute(null);
  }, []);

  const setOriginBuildingId = useCallback(
    (newOrigin: string) => {
      setOriginBuildingIdState(newOrigin);
      if (destinationBuildingId) {
        setActiveRoute(findShortestCampusRoute(newOrigin, destinationBuildingId, requireAccessible));
      }
    },
    [destinationBuildingId, requireAccessible]
  );

  const navigateToBuilding = useCallback(
    (destId: string, customOriginId?: string) => {
      const exists = BUILDINGS.some((b) => b.id === destId);
      if (!exists) return;
      const start = customOriginId ?? originBuildingId;
      if (customOriginId) setOriginBuildingIdState(customOriginId);
      setSelectedBuildingIdState(destId);
      setHasUserSelectedBuilding(true);
      setDestinationBuildingId(destId);
      setActiveRoute(findShortestCampusRoute(start, destId, requireAccessible));
    },
    [originBuildingId, requireAccessible]
  );

  const toggleAccessible = useCallback(() => {
    setRequireAccessible((prev) => {
      const next = !prev;
      if (destinationBuildingId) {
        setActiveRoute(findShortestCampusRoute(originBuildingId, destinationBuildingId, next));
      }
      return next;
    });
  }, [originBuildingId, destinationBuildingId]);

  const clearRoute = useCallback(() => {
    setDestinationBuildingId(null);
    setActiveRoute(null);
  }, []);

  const addBooking = useCallback(
    (input: Omit<FacilityBooking, 'id' | 'referenceCode' | 'createdAt'>): FacilityBooking => {
      const created: FacilityBooking = {
        ...input,
        id: `bk-${Date.now()}`,
        referenceCode: `YU-${Math.floor(1000 + Math.random() * 9000)}`,
        createdAt: new Date().toISOString(),
      };
      setBookings((prev) => {
        const next = [created, ...prev];
        localStorage.setItem('yu-facility-bookings', JSON.stringify(next));
        return next;
      });
      return created;
    },
    []
  );

  const cancelBooking = useCallback((id: string) => {
    setBookings((prev) => {
      const next = prev.filter((item) => item.id !== id);
      localStorage.setItem('yu-facility-bookings', JSON.stringify(next));
      return next;
    });
  }, []);

  return (
    <CampusContext.Provider
      value={{
        locale,
        isAr: locale === 'ar',
        setLocale,
        toggleLocale,
        t,
        theme,
        toggleTheme,
        selectedBuildingId,
        hasUserSelectedBuilding,
        setSelectedBuildingId,
        resetBuildingSelection,
        hoveredBuildingId,
        setHoveredBuildingId,
        originBuildingId,
        setOriginBuildingId,
        destinationBuildingId,
        requireAccessible,
        toggleAccessible,
        activeRoute,
        navigateToBuilding,
        clearRoute,
        bookings,
        addBooking,
        cancelBooking,
        isAssistantOpen,
        setIsAssistantOpen,
        authLoading,
        isAuthenticated: Boolean(student),
        student,
        sisMode,
        sisPortalUrl,
        sisSyncedAt,
        demoAccounts,
        refreshSession,
        signOut,
      }}
    >
      {children}
    </CampusContext.Provider>
  );
}

export function useCampus() {
  const ctx = useContext(CampusContext);
  if (!ctx) throw new Error('useCampus must be used inside CampusProvider');
  return ctx;
}
