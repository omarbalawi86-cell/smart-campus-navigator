'use client';

import React, { useEffect, useMemo, useRef, useState, useCallback } from 'react';
import dynamic from 'next/dynamic';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Navigation,
  Accessibility,
  Clock,
  Footprints,
  X,
  Building2,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Compass,
  Eye,
  Sun,
  Sunset,
  Moon,
  Search,
  LocateFixed,
  Play,
  Pause,
  RotateCcw,
  Layers,
  DoorOpen,
  Users,
  Video,
  Radar,
  CalendarClock,
  Share2,
  Check,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Wifi,
  WifiOff,
  CalendarPlus,
  Minimize2,
  Maximize2,
  PersonStanding,
  Trash2,
} from 'lucide-react';
import {
  BUILDINGS,
  CLASSROOMS,
  DEFAULT_STUDENT,
  mapGpsToCampusCoordinates,
} from '@/lib/data';
import { useCampus } from '@/lib/i18n';
import type {
  CameraPresetKey,
  CampusAtmosphere,
  Classroom,
} from '@/lib/types';

const CampusBackdrop = dynamic(
  () => import('@/components/visual/CampusBackdrop').then((m) => m.CampusBackdrop),
  { ssr: false }
);

interface BookableOption {
  buildingId: string;
  facilityCode: string;
  titleAr: string;
  titleEn: string;
}

const BOOKABLE_FACILITIES: BookableOption[] = [
  {
    buildingId: 'library',
    facilityCode: 'LIB-P2',
    titleAr: 'مقصورة دراسة جماعية ذكية (LIB-P2)',
    titleEn: 'Collaborative Study Pod (LIB-P2)',
  },
  {
    buildingId: 'library',
    facilityCode: 'LIB-101',
    titleAr: 'طاولة مطالعة هادئة — المكتبة الرئيسية',
    titleEn: 'Quiet Study Desk — Main Reference Hall',
  },
  {
    buildingId: 'sports-complex',
    facilityCode: 'POOL-L3',
    titleAr: 'حارة سباحة — المسبح الأولمبي (PE-401)',
    titleEn: 'Olympic Swimming Pool Lane Session (PE-401)',
  },
  {
    buildingId: 'sports-complex',
    facilityCode: 'STAD-01',
    titleAr: 'حجز ملعب كرة القدم / المضمار الأولمبي',
    titleEn: 'Olympic Football Pitch & Athletics Track',
  },
  {
    buildingId: 'khwarizmi',
    facilityCode: 'KH-L3',
    titleAr: 'محطة عمل في مختبر الحوسبة (KH-L3)',
    titleEn: 'Workstation in Computing Lab (KH-L3)',
  },
  {
    buildingId: 'it-faculty',
    facilityCode: 'IT-205',
    titleAr: 'مختبر الذكاء الاصطناعي و GPU (IT-205)',
    titleEn: 'AI & GPU Research Studio (IT-205)',
  },
];

const TIME_SLOTS = [
  '09:00 – 10:30',
  '11:00 – 12:30',
  '13:00 – 14:30',
  '15:00 – 16:30',
];

export function InteractiveCampusMap({
  initialTarget,
  initialFloor = null,
  initialRoomId = null,
}: {
  initialTarget?: string | null;
  initialFloor?: number | null;
  initialRoomId?: string | null;
}) {
  const {
    locale,
    isAr,
    t,
    theme,
    selectedBuildingId,
    hasUserSelectedBuilding,
    setSelectedBuildingId,
    resetBuildingSelection,
    originBuildingId,
    setOriginBuildingId,
    destinationBuildingId,
    requireAccessible,
    toggleAccessible,
    activeRoute,
    navigateToBuilding,
    clearRoute,
    setIsAssistantOpen,
    student,
    bookings,
    addBooking,
    cancelBooking,
  } = useCampus();

  const [cameraPreset, setCameraPreset] = useState<CameraPresetKey | undefined>(undefined);
  const [atmosphere, setAtmosphere] = useState<CampusAtmosphere>(
    theme === 'dark' ? 'night' : 'day'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);

  const [forceCompactLabels, setForceCompactLabels] = useState(false);
  const [firstPersonView, setFirstPersonView] = useState(false);

  const [cardTab, setCardTab] = useState<'overview' | 'floors'>('overview');
  const [selectedFloor, setSelectedFloor] = useState<number>(1);
  const [highlightedRoom, setHighlightedRoom] = useState<Classroom | null>(null);

  const [userGpsPosition, setUserGpsPosition] = useState<[number, number, number] | null>(null);
  const [gpsStatusMsg, setGpsStatusMsg] = useState<string | null>(null);
  const [locatingGps, setLocatingGps] = useState(false);

  const [walkProgress, setWalkProgress] = useState<number | null>(null);
  const [isWalking, setIsWalking] = useState(false);
  const [followWalkCam, setFollowWalkCam] = useState(true);
  const [liveWalkerPos, setLiveWalkerPos] = useState<[number, number, number] | null>(null);
  const walkRafRef = useRef<number | null>(null);
  const lastFrameTimeRef = useRef<number | null>(null);

  const [pinCopiedToast, setPinCopiedToast] = useState(false);

  const [isListeningVoice, setIsListeningVoice] = useState(false);
  const [voiceFeedbackMsg, setVoiceFeedbackMsg] = useState<string | null>(null);
  const [voiceGuidanceEnabled, setVoiceGuidanceEnabled] = useState(false);
  const lastSpokenStepRef = useRef<number>(-1);

  const [isOnline, setIsOnline] = useState(true);

  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [bookingFacilityCode, setBookingFacilityCode] = useState<string>('LIB-P2');
  const [bookingDate, setBookingDate] = useState<string>('2026-11-28');
  const [bookingSlot, setBookingSlot] = useState<string>('11:00 – 12:30');
  const [bookingNotes, setBookingNotes] = useState<string>('');
  const [bookingSuccessRef, setBookingSuccessRef] = useState<string | null>(null);

  const [nowMs, setNowMs] = useState<number>(() => Date.now());

  useEffect(() => {
    const interval = setInterval(() => setNowMs(Date.now()), 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    setIsOnline(navigator.onLine);
    const goOnline = () => setIsOnline(true);
    const goOffline = () => setIsOnline(false);
    window.addEventListener('online', goOnline);
    window.addEventListener('offline', goOffline);
    return () => {
      window.removeEventListener('online', goOnline);
      window.removeEventListener('offline', goOffline);
    };
  }, []);

  useEffect(() => {
    setAtmosphere(theme === 'dark' ? 'night' : 'day');
  }, [theme]);

  useEffect(() => {
    if (initialTarget && BUILDINGS.some((b) => b.id === initialTarget)) {
      setSelectedBuildingId(initialTarget, true);
      if (initialTarget !== originBuildingId) {
        navigateToBuilding(initialTarget);
      }
    }
    if (initialFloor && initialFloor >= 1) {
      setCardTab('floors');
      setSelectedFloor(initialFloor);
    }
    if (initialRoomId) {
      const foundRoom = CLASSROOMS.find(
        (r) => r.id === initialRoomId || r.code.toLowerCase() === initialRoomId.toLowerCase()
      );
      if (foundRoom) {
        setSelectedBuildingId(foundRoom.buildingId, true);
        setCardTab('floors');
        setSelectedFloor(foundRoom.floor);
        setHighlightedRoom(foundRoom);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialTarget, initialFloor, initialRoomId]);

  useEffect(() => {
    if (highlightedRoom && highlightedRoom.buildingId === selectedBuildingId) {
      setSelectedFloor(highlightedRoom.floor);
    } else {
      setSelectedFloor(1);
    }
  }, [selectedBuildingId, highlightedRoom]);

  useEffect(() => {
    setIsWalking(false);
    setWalkProgress(null);
    setLiveWalkerPos(null);
    lastSpokenStepRef.current = -1;
  }, [activeRoute?.originId, activeRoute?.destinationId]);

  useEffect(() => {
    if (!isWalking || !activeRoute) {
      lastFrameTimeRef.current = null;
      if (walkRafRef.current) cancelAnimationFrame(walkRafRef.current);
      return;
    }

    const durationSeconds = Math.max(8, Math.min(24, activeRoute.totalDistanceMeters / 16));

    const tick = (now: number) => {
      if (lastFrameTimeRef.current === null) {
        lastFrameTimeRef.current = now;
      }
      const dt = (now - lastFrameTimeRef.current) / 1000;
      lastFrameTimeRef.current = now;

      setWalkProgress((prev) => {
        const current = prev ?? 0;
        const next = current + dt / durationSeconds;
        if (next >= 1) {
          setIsWalking(false);
          return 1;
        }
        return next;
      });

      walkRafRef.current = requestAnimationFrame(tick);
    };

    walkRafRef.current = requestAnimationFrame(tick);
    return () => {
      if (walkRafRef.current) cancelAnimationFrame(walkRafRef.current);
    };
  }, [isWalking, activeRoute]);

  const speakText = useCallback(
    (text: string) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = isAr ? 'ar-SA' : 'en-US';
        utter.rate = 1.02;
        window.speechSynthesis.speak(utter);
      } catch {
        // ignore speech synthesis restrictions
      }
    },
    [isAr]
  );

  const activeStepIndex =
    activeRoute && walkProgress !== null
      ? Math.min(
          activeRoute.steps.length - 1,
          Math.floor(walkProgress * activeRoute.steps.length)
        )
      : -1;

  useEffect(() => {
    if (!voiceGuidanceEnabled || !activeRoute) return;
    if (activeStepIndex >= 0 && activeStepIndex !== lastSpokenStepRef.current) {
      lastSpokenStepRef.current = activeStepIndex;
      const stepObj = activeRoute.steps[activeStepIndex];
      if (stepObj) speakText(t(stepObj));
    } else if (activeStepIndex === -1 && lastSpokenStepRef.current === -1 && activeRoute.steps[0]) {
      lastSpokenStepRef.current = 0;
      speakText(t(activeRoute.steps[0]));
    }
  }, [voiceGuidanceEnabled, activeRoute, activeStepIndex, speakText, t]);

  const selectedBuilding =
    BUILDINGS.find((b) => b.id === selectedBuildingId) ?? BUILDINGS[0];
  const DirectionalArrow = isAr ? ArrowLeft : ArrowRight;

  const compactLabels =
    hasUserSelectedBuilding || Boolean(activeRoute) || forceCompactLabels;

  const nextLectureInfo = useMemo(() => {
    const activeStudent = student ?? DEFAULT_STUDENT;
    const schedule = activeStudent.schedule;
    if (!schedule || schedule.length === 0) return null;

    const now = new Date(nowMs);
    const nowMinutes = now.getHours() * 60 + now.getMinutes();
    const nowSeconds = now.getSeconds();

    let chosen = schedule[0];
    let diffSeconds = 0;
    let isOngoing = false;

    for (const item of schedule) {
      const match = item.time.match(/(\d{1,2}):(\d{2})\s*[–-]\s*(\d{1,2}):(\d{2})/);
      if (!match) continue;
      const startMins = Number(match[1]) * 60 + Number(match[2]);
      const endMins = Number(match[3]) * 60 + Number(match[4]);

      if (nowMinutes >= startMins && nowMinutes < endMins) {
        chosen = item;
        isOngoing = true;
        diffSeconds = Math.max(0, (endMins - nowMinutes) * 60 - nowSeconds);
        break;
      }
      if (startMins > nowMinutes) {
        chosen = item;
        isOngoing = false;
        diffSeconds = (startMins - nowMinutes) * 60 - nowSeconds;
        break;
      }
    }

    if (diffSeconds <= 0 && !isOngoing) {
      chosen = schedule[0];
      const match = chosen.time.match(/(\d{1,2}):(\d{2})/);
      const startMins = match ? Number(match[1]) * 60 + Number(match[2]) : 600;
      diffSeconds = (24 * 60 - nowMinutes + startMins) * 60 - nowSeconds;
    }

    const hrs = Math.floor(diffSeconds / 3600);
    const mins = Math.floor((diffSeconds % 3600) / 60);
    const secs = diffSeconds % 60;
    const countdownStr =
      hrs > 0
        ? `${hrs}h ${String(mins).padStart(2, '0')}m`
        : `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

    const building = BUILDINGS.find((b) => b.id === chosen.buildingId);
    const room =
      CLASSROOMS.find(
        (r) =>
          r.buildingId === chosen.buildingId &&
          r.code.toLowerCase() === chosen.roomCode.toLowerCase()
      ) ?? CLASSROOMS.find((r) => r.buildingId === chosen.buildingId) ?? null;

    return {
      lecture: chosen,
      building,
      room,
      isOngoing,
      countdownStr,
    };
  }, [student, nowMs]);

  const handleRouteToNextClass = () => {
    if (!nextLectureInfo) return;
    const { lecture, room } = nextLectureInfo;
    setCameraPreset(undefined);
    navigateToBuilding(lecture.buildingId);
    setCardTab('floors');
    if (room) {
      setSelectedFloor(room.floor);
      setHighlightedRoom(room);
    } else {
      setSelectedFloor(1);
      setHighlightedRoom(null);
    }
  };

  const buildingRooms = useMemo(
    () =>
      CLASSROOMS.filter((r) => r.buildingId === selectedBuilding.id).map((r) => {
        const isBooked = bookings.some(
          (bk) => bk.buildingId === r.buildingId && bk.facilityCode === r.code
        );
        return isBooked ? { ...r, status: 'reserved' as const } : r;
      }),
    [selectedBuilding.id, bookings]
  );

  const floorRooms = useMemo(
    () => buildingRooms.filter((r) => r.floor === selectedFloor),
    [buildingRooms, selectedFloor]
  );

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const matchedBuildings = BUILDINGS.filter(
      (b) =>
        b.name.en.toLowerCase().includes(q) ||
        b.name.ar.includes(q) ||
        b.code.toLowerCase().includes(q) ||
        b.landmarks.some((l) => l.en.toLowerCase().includes(q) || l.ar.includes(q))
    ).map((b) => ({
      type: 'building' as const,
      id: b.id,
      title: b.name[locale],
      subtitle: `${b.code} • ${b.floors} ${isAr ? 'طوابق' : 'Floors'}`,
      buildingId: b.id,
      room: null as Classroom | null,
    }));

    const matchedRooms = CLASSROOMS.filter(
      (r) =>
        r.code.toLowerCase().includes(q) ||
        r.nextSession.en.toLowerCase().includes(q) ||
        r.nextSession.ar.includes(q)
    ).map((r) => {
      const b = BUILDINGS.find((item) => item.id === r.buildingId);
      return {
        type: 'room' as const,
        id: r.id,
        title: `${isAr ? 'قاعة / مختبر' : 'Room / Lab'} ${r.code}`,
        subtitle: `${b ? b.name[locale] : r.buildingId} • ${
          isAr ? `الطابق ${r.floor}` : `Floor ${r.floor}`
        }`,
        buildingId: r.buildingId,
        room: r,
      };
    });

    return [...matchedRooms, ...matchedBuildings].slice(0, 8);
  }, [searchQuery, locale, isAr]);

  const handleUseMyGps = () => {
    setLocatingGps(true);
    setGpsStatusMsg(null);

    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      const fallback = mapGpsToCampusCoordinates(32.5378, 35.8515);
      setUserGpsPosition(fallback.position);
      setOriginBuildingId(fallback.nearestBuilding.id);
      setSelectedBuildingId(fallback.nearestBuilding.id, true);
      setGpsStatusMsg(
        isAr
          ? `تم تحديد نقطة الانطلاق الافتراضية عند ${fallback.nearestBuilding.name.ar}`
          : `Set starting point to ${fallback.nearestBuilding.name.en}`
      );
      setLocatingGps(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const mapped = mapGpsToCampusCoordinates(
          pos.coords.latitude,
          pos.coords.longitude
        );
        setUserGpsPosition(mapped.position);
        setOriginBuildingId(mapped.nearestBuilding.id);
        setSelectedBuildingId(mapped.nearestBuilding.id, true);
        setCameraPreset(undefined);
        setGpsStatusMsg(
          mapped.onCampus
            ? isAr
              ? `موقعك الفعلي داخل الحرم قرب ${mapped.nearestBuilding.name.ar}`
              : `Live campus GPS locked near ${mapped.nearestBuilding.name.en}`
            : isAr
            ? `أنت خارج الحرم حالياً — تم ضبط الانطلاق من ${mapped.nearestBuilding.name.ar}`
            : `Outside campus bounds — snapped start to ${mapped.nearestBuilding.name.en}`
        );
        setLocatingGps(false);
      },
      () => {
        const fallback = mapGpsToCampusCoordinates(32.5378, 35.8515);
        setUserGpsPosition(fallback.position);
        setOriginBuildingId(fallback.nearestBuilding.id);
        setSelectedBuildingId(fallback.nearestBuilding.id, true);
        setGpsStatusMsg(
          isAr
            ? `تعذر الوصول لـ GPS المتصفح — تم ضبط الانطلاق من ${fallback.nearestBuilding.name.ar}`
            : `GPS permission unavailable — defaulted to ${fallback.nearestBuilding.name.en}`
        );
        setLocatingGps(false);
      },
      { enableHighAccuracy: true, timeout: 6000 }
    );
  };

  const handleSharePin = async () => {
    if (typeof window === 'undefined') return;
    const url = new URL('/map', window.location.origin);
    url.searchParams.set('building', selectedBuilding.id);
    if (cardTab === 'floors') {
      url.searchParams.set('floor', String(selectedFloor));
    }
    if (highlightedRoom && highlightedRoom.buildingId === selectedBuilding.id) {
      url.searchParams.set('room', highlightedRoom.id);
    }
    const shareUrl = url.toString();

    try {
      if (navigator.share) {
        await navigator.share({
          title: `Yarmouk 3D Pin: ${selectedBuilding.name[locale]}`,
          text: isAr
            ? `نقطة التقاء في جامعة اليرموك: ${selectedBuilding.name.ar}`
            : `Campus meeting pin: ${selectedBuilding.name.en}`,
          url: shareUrl,
        });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareUrl);
      }
    } catch {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareUrl).catch(() => {});
      }
    }
    setPinCopiedToast(true);
    setTimeout(() => setPinCopiedToast(false), 2600);
  };

  const handleVoiceCommand = () => {
    if (typeof window === 'undefined') return;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const SpeechRec = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRec) {
      setVoiceFeedbackMsg(
        isAr
          ? 'متصفحك لا يدعم الأوامر الصوتية — استخدم شريط البحث أو الخريطة.'
          : 'Voice recognition is not supported in this browser.'
      );
      setTimeout(() => setVoiceFeedbackMsg(null), 3200);
      return;
    }

    const recognition = new SpeechRec();
    recognition.lang = isAr ? 'ar-JO' : 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    setIsListeningVoice(true);
    setVoiceFeedbackMsg(
      isAr ? 'تحدث الآن... مثلاً: "وديني على الحجاوي"' : 'Listening... e.g. "Navigate to Library"'
    );

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    recognition.onresult = (event: any) => {
      const transcript: string = event.results?.[0]?.[0]?.transcript ?? '';
      const clean = transcript
        .toLowerCase()
        .replace(/وديني على|خذني إلى|خذني على|وين|أين|اذهب إلى|navigate to|take me to|go to|where is/gi, '')
        .trim();

      const matchedRoom = CLASSROOMS.find(
        (r) =>
          clean.includes(r.code.toLowerCase()) ||
          (clean.includes('15') && r.code === 'R-15')
      );

      const matchedBuilding = matchedRoom
        ? BUILDINGS.find((b) => b.id === matchedRoom.buildingId)
        : BUILDINGS.find(
            (b) =>
              b.name.ar.includes(clean) ||
              b.name.en.toLowerCase().includes(clean) ||
              b.code.toLowerCase().includes(clean) ||
              (clean.includes('حجاوي') && b.id === 'hijjawi') ||
              (clean.includes('خوارزمي') && b.id === 'khwarizmi') ||
              (clean.includes('مكتبة') && b.id === 'library') ||
              (clean.includes('مسبح') && b.id === 'sports-complex') ||
              (clean.includes('طب') && b.id === 'medical-complex') ||
              (clean.includes('انجليز') && b.id === 'english-village')
          );

      if (matchedBuilding) {
        setCameraPreset(undefined);
        navigateToBuilding(matchedBuilding.id);
        if (matchedRoom) {
          setCardTab('floors');
          setSelectedFloor(matchedRoom.floor);
          setHighlightedRoom(matchedRoom);
        }
        const confirmMsg = isAr
          ? `جاري التوجيه إلى ${matchedBuilding.name.ar}`
          : `Navigating to ${matchedBuilding.name.en}`;
        setVoiceFeedbackMsg(`"${transcript}" → ${confirmMsg}`);
        speakText(confirmMsg);
      } else {
        setVoiceFeedbackMsg(
          isAr
            ? `لم أتمكن من مطابقة "${transcript}" — جرّب اسم الكلية.`
            : `Could not match "${transcript}" — try a faculty name.`
        );
      }
      setIsListeningVoice(false);
      setTimeout(() => setVoiceFeedbackMsg(null), 4000);
    };

    recognition.onerror = () => {
      setIsListeningVoice(false);
      setVoiceFeedbackMsg(
        isAr ? 'تعذر التقاط الصوت — تأكد من إذن الميكروفون.' : 'Microphone unavailable.'
      );
      setTimeout(() => setVoiceFeedbackMsg(null), 3000);
    };

    recognition.onend = () => {
      setIsListeningVoice(false);
    };

    recognition.start();
  };

  const openBookingForCurrentBuilding = () => {
    const matchingOption =
      BOOKABLE_FACILITIES.find((opt) => opt.buildingId === selectedBuilding.id) ??
      BOOKABLE_FACILITIES[0];
    setBookingFacilityCode(matchingOption.facilityCode);
    setBookingSuccessRef(null);
    setBookingModalOpen(true);
  };

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    const chosen =
      BOOKABLE_FACILITIES.find((f) => f.facilityCode === bookingFacilityCode) ??
      BOOKABLE_FACILITIES[0];
    const created = addBooking({
      buildingId: chosen.buildingId,
      facilityCode: chosen.facilityCode,
      facilityTitle: { ar: chosen.titleAr, en: chosen.titleEn },
      date: bookingDate,
      timeSlot: bookingSlot,
      notes: bookingNotes.trim(),
    });
    setBookingSuccessRef(created.referenceCode);
    setBookingNotes('');
  };

  const cameraPresets: { id: CameraPresetKey; labelAr: string; labelEn: string }[] = [
    { id: 'overview', labelAr: 'نظرة شاملة', labelEn: 'Full Campus' },
    { id: 'plaza', labelAr: 'ساحة الساعة', labelEn: 'West Plaza' },
    { id: 'computing', labelAr: 'الخوارزمي و IT', labelEn: 'IT & Khwarizmi' },
    { id: 'medical-east', labelAr: 'الطبية والشرقية', labelEn: 'Medical & East' },
    { id: 'engineering-sports', labelAr: 'الحجاوي والملعب', labelEn: 'Hijjawi & Stadium' },
  ];

  const toRadarXY = (x: number, z: number) => ({
    rx: ((x + 40) / 80) * 220,
    ry: ((z + 34) / 68) * 180,
  });

  const activeCutawayFloor = cardTab === 'floors' ? selectedFloor : null;

  return (
    <div className="relative h-[calc(100dvh-5.5rem)] w-full overflow-hidden rounded-3xl border border-slate-900/15 shadow-2xl dark:border-white/15">
      <CampusBackdrop
        interactive
        cameraPreset={cameraPreset}
        atmosphere={atmosphere}
        walkProgress={walkProgress}
        followWalkCam={followWalkCam}
        firstPersonView={firstPersonView}
        compactLabels={compactLabels}
        cutawayFloor={activeCutawayFloor}
        userGpsPosition={userGpsPosition}
        highlightedRoom={highlightedRoom}
        onWalkPointUpdate={setLiveWalkerPos}
      />

      {/* Left Spatial Navigation, Next Class Sync & Indoor 3D Cutaway HUD */}
      <aside
        aria-label={isAr ? 'لوحة الملاحة الذكية' : 'Spatial Navigation HUD'}
        className="pointer-events-none absolute inset-x-3 bottom-3 top-3 z-20 flex flex-col justify-between gap-2 md:inset-x-auto md:start-4 md:w-[412px]"
      >
        <div className="pointer-events-auto glass-panel max-h-[55%] overflow-y-auto rounded-2xl p-3.5 shadow-glass">
          <div className="mb-2.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-500">
                <Navigation className="h-4 w-4" />
              </span>
              <div>
                <h1 className="text-sm font-bold leading-tight">
                  {isAr ? 'الملاحة الذكية (22 موقع)' : '3D Campus Navigator (22 Sites)'}
                </h1>
                <div className="flex items-center gap-1.5 text-[10px]">
                  {isOnline ? (
                    <span className="inline-flex items-center gap-1 text-emerald-500">
                      <Wifi className="h-2.5 w-2.5" />
                      {isAr ? 'PWA جاهز بدون إنترنت' : 'Offline PWA Cached'}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-amber-400">
                      <WifiOff className="h-2.5 w-2.5" />
                      {isAr ? 'وضع العمل دون إنترنت' : 'Offline Mode Active'}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleVoiceCommand}
                title={isAr ? 'أوامر الملاحة الصوتية' : 'Voice Navigation Command'}
                className={`flex items-center gap-1 rounded-full border px-2 py-1 text-[11px] font-bold transition ${
                  isListeningVoice
                    ? 'animate-pulse border-rose-400 bg-rose-500 text-white'
                    : 'border-sky-500/30 bg-sky-500/15 text-sky-600 hover:bg-sky-500/25 dark:text-sky-300'
                }`}
              >
                {isListeningVoice ? <MicOff className="h-3 w-3" /> : <Mic className="h-3 w-3" />}
                <span>{isAr ? 'صوتي' : 'Voice'}</span>
              </button>

              <button
                type="button"
                onClick={toggleAccessible}
                aria-pressed={requireAccessible}
                className={`flex items-center gap-1 rounded-full border px-2 py-1 text-[11px] font-medium transition ${
                  requireAccessible
                    ? 'border-emerald-500 bg-emerald-500/20 text-emerald-600 dark:text-emerald-300'
                    : 'border-slate-900/10 bg-slate-900/5 text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300'
                }`}
              >
                <Accessibility className="h-3.5 w-3.5" />
                <span>{isAr ? 'ميسّر' : 'Step-Free'}</span>
              </button>
            </div>
          </div>

          {voiceFeedbackMsg && (
            <div className="mb-2 rounded-xl border border-sky-400/40 bg-sky-500/15 px-3 py-1.5 text-[11px] font-semibold text-sky-700 dark:text-sky-200">
              {voiceFeedbackMsg}
            </div>
          )}

          {nextLectureInfo && (
            <div className="mb-2.5 flex items-center justify-between gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-2">
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-300">
                  <CalendarClock className="h-3.5 w-3.5 shrink-0" />
                  <span>
                    {nextLectureInfo.isOngoing
                      ? isAr
                        ? 'محاضرتك الحالية'
                        : 'Current Lecture'
                      : isAr
                      ? 'محاضرتي القادمة'
                      : 'Next Class'}
                  </span>
                  <span className="rounded bg-slate-950/80 px-1.5 py-0.2 font-mono text-[10px] text-amber-300">
                    {nextLectureInfo.countdownStr}
                  </span>
                </div>
                <p className="truncate text-xs font-bold">
                  {nextLectureInfo.lecture.courseCode} • {t(nextLectureInfo.lecture.courseName)}
                </p>
                <p className="truncate text-[10px] text-slate-600 dark:text-slate-300">
                  {nextLectureInfo.building ? t(nextLectureInfo.building.name) : ''} •{' '}
                  <span className="font-mono font-bold text-emerald-500">
                    {nextLectureInfo.lecture.roomCode}
                  </span>
                </p>
              </div>

              <button
                type="button"
                onClick={handleRouteToNextClass}
                className="shrink-0 rounded-xl bg-emerald-500 px-2.5 py-2 text-[11px] font-extrabold text-slate-950 shadow transition hover:bg-emerald-400"
              >
                {isAr ? 'وجّهني للقاعة' : 'Route Class'}
              </button>
            </div>
          )}

          <div className="space-y-2">
            <div>
              <div className="mb-1 flex items-center justify-between">
                <label className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  {isAr ? 'نقطة الانطلاق' : 'Starting Point'}
                </label>
                <button
                  type="button"
                  onClick={handleUseMyGps}
                  disabled={locatingGps}
                  className="inline-flex items-center gap-1 rounded-full bg-sky-500/15 px-2 py-0.5 text-[10px] font-bold text-sky-600 transition hover:bg-sky-500/25 dark:text-sky-300"
                >
                  <LocateFixed className="h-3 w-3" />
                  <span>
                    {locatingGps
                      ? isAr
                        ? 'جاري التحديد...'
                        : 'Locating...'
                      : isAr
                      ? 'موقعي GPS'
                      : 'My GPS'}
                  </span>
                </button>
              </div>
              <select
                value={originBuildingId}
                onChange={(e) => setOriginBuildingId(e.target.value)}
                className="w-full rounded-xl border border-slate-900/15 bg-white/90 px-3 py-1.5 text-xs outline-none focus:border-emerald-500 dark:border-white/10 dark:bg-slate-900/90 dark:text-white"
              >
                {BUILDINGS.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name[locale]} ({b.code})
                  </option>
                ))}
              </select>
              {gpsStatusMsg && (
                <p className="mt-1 text-[10px] font-medium text-sky-600 dark:text-sky-300">
                  {gpsStatusMsg}
                </p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-[11px] font-medium text-slate-500 dark:text-slate-400">
                {isAr ? 'الوجهة المطلوبة' : 'Destination'}
              </label>
              <select
                value={destinationBuildingId ?? ''}
                onChange={(e) => e.target.value && navigateToBuilding(e.target.value)}
                className="w-full rounded-xl border border-slate-900/15 bg-white/90 px-3 py-1.5 text-xs outline-none focus:border-emerald-500 dark:border-white/10 dark:bg-slate-900/90 dark:text-white"
              >
                <option value="" disabled>
                  {isAr ? 'اختر الكلية أو البوابة...' : 'Select faculty or gate...'}
                </option>
                {BUILDINGS.filter((b) => b.id !== originBuildingId).map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name[locale]} ({b.code})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <AnimatePresence>
            {activeRoute && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                aria-live="polite"
                className="mt-2.5 overflow-hidden border-t border-slate-900/10 pt-2.5 dark:border-white/10"
              >
                <div className="mb-2 flex flex-wrap items-center justify-between gap-1.5">
                  <div className="flex items-center gap-2">
                    <span className="flex items-center gap-1 rounded-lg bg-emerald-500/15 px-2 py-1 font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400">
                      <Clock className="h-3.5 w-3.5" />
                      {activeRoute.estimatedMinutes} {isAr ? 'د' : 'm'}
                    </span>
                    <span className="flex items-center gap-1 font-mono text-xs text-slate-600 dark:text-slate-300">
                      <Footprints className="h-3.5 w-3.5" />
                      {activeRoute.totalDistanceMeters} {isAr ? 'م' : 'm'}
                    </span>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => {
                        const next = !voiceGuidanceEnabled;
                        setVoiceGuidanceEnabled(next);
                        if (next && activeRoute.steps[0]) {
                          speakText(t(activeRoute.steps[0]));
                        }
                      }}
                      title={isAr ? 'نطق التوجيهات خطوة بخطوة' : 'Turn-by-Turn Voice Guidance'}
                      className={`rounded-lg p-1.5 text-xs transition ${
                        voiceGuidanceEnabled
                          ? 'bg-emerald-500 text-slate-950'
                          : 'bg-slate-900/10 text-slate-500 dark:bg-white/10 dark:text-slate-300'
                      }`}
                    >
                      {voiceGuidanceEnabled ? (
                        <Volume2 className="h-3.5 w-3.5" />
                      ) : (
                        <VolumeX className="h-3.5 w-3.5" />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        if (walkProgress === null || walkProgress >= 1) {
                          setWalkProgress(0);
                        }
                        setIsWalking((prev) => !prev);
                      }}
                      className="inline-flex items-center gap-1 rounded-lg bg-sky-500 px-2.5 py-1 text-[11px] font-bold text-slate-950 transition hover:bg-sky-400"
                    >
                      {isWalking ? (
                        <>
                          <Pause className="h-3 w-3" />
                          <span>{isAr ? 'إيقاف' : 'Pause'}</span>
                        </>
                      ) : (
                        <>
                          <Play className="h-3 w-3" />
                          <span>{isAr ? 'مشي حي' : 'Walk 3D'}</span>
                        </>
                      )}
                    </button>

                    {walkProgress !== null && (
                      <>
                        <button
                          type="button"
                          onClick={() => setFollowWalkCam((prev) => !prev)}
                          title={isAr ? 'تتبع الكاميرا للمشي' : 'Follow Walker Camera'}
                          className={`rounded-lg p-1.5 text-xs transition ${
                            followWalkCam
                              ? 'bg-emerald-500/20 text-emerald-500'
                              : 'bg-white/10 text-slate-400'
                          }`}
                        >
                          <Video className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setIsWalking(false);
                            setWalkProgress(null);
                            setLiveWalkerPos(null);
                          }}
                          title={isAr ? 'إعادة ضبط المحاكاة' : 'Reset Simulation'}
                          className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
                        >
                          <RotateCcw className="h-3.5 w-3.5" />
                        </button>
                      </>
                    )}

                    <button
                      type="button"
                      onClick={clearRoute}
                      aria-label={isAr ? 'مسح المسار' : 'Clear route'}
                      className="rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-emerald-400"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {walkProgress !== null && (
                  <div className="mb-2 rounded-xl border border-sky-500/30 bg-sky-500/10 p-2">
                    <div className="mb-1 flex items-center justify-between font-mono text-[10px] font-bold text-sky-600 dark:text-sky-300">
                      <span>
                        {walkProgress >= 1
                          ? isAr
                            ? 'وصلت إلى وجهتك بنجاح!'
                            : 'Arrived at Destination!'
                          : isAr
                          ? 'جاري محاكاة المشي ثلاثية الأبعاد...'
                          : 'Live 3D Walk in Progress...'}
                      </span>
                      <span>{Math.round(walkProgress * 100)}%</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-900/20 dark:bg-white/10">
                      <div
                        className="h-full rounded-full bg-sky-400 transition-all duration-150"
                        style={{ width: `${Math.round(walkProgress * 100)}%` }}
                      />
                    </div>
                  </div>
                )}

                <ol className="max-h-24 space-y-1.5 overflow-y-auto pe-1 text-xs">
                  {activeRoute.steps.map((step, i) => {
                    const isCurrentStep = i === activeStepIndex;
                    return (
                      <li
                        key={i}
                        className={`flex items-start gap-2 rounded-lg p-1.5 transition ${
                          isCurrentStep
                            ? 'border border-sky-400/50 bg-sky-500/15 font-semibold'
                            : 'bg-slate-900/5 dark:bg-white/[0.04]'
                        }`}
                      >
                        <span
                          className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full font-mono text-[10px] font-bold ${
                            isCurrentStep
                              ? 'bg-sky-400 text-slate-950'
                              : 'bg-emerald-500/20 text-emerald-500'
                          }`}
                        >
                          {i + 1}
                        </span>
                        <span>{t(step)}</span>
                      </li>
                    );
                  })}
                </ol>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <motion.div
          key={selectedBuilding.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="pointer-events-auto glass-panel rounded-2xl p-3.5 shadow-glass"
        >
          <div className="flex items-center justify-between gap-1.5">
            <div className="flex items-center gap-1.5">
              <Building2 className="h-4 w-4 text-emerald-500" />
              <span className="font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                {selectedBuilding.code} • {selectedBuilding.floors}{' '}
                {isAr ? 'طوابق' : 'Floors'}
              </span>
            </div>

            <div className="flex items-center gap-1">
              <div className="flex rounded-full border border-slate-900/10 bg-slate-900/5 p-0.5 text-[11px] dark:border-white/10 dark:bg-white/5">
                <button
                  type="button"
                  onClick={() => {
                    setCardTab('overview');
                    setHighlightedRoom(null);
                  }}
                  className={`rounded-full px-2 py-0.5 font-semibold transition ${
                    cardTab === 'overview'
                      ? 'bg-emerald-500 text-slate-950'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {isAr ? 'معلومات' : 'Info'}
                </button>
                <button
                  type="button"
                  onClick={() => setCardTab('floors')}
                  className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-semibold transition ${
                    cardTab === 'floors'
                      ? 'bg-emerald-500 text-slate-950'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  <Layers className="h-3 w-3" />
                  <span>{isAr ? 'الطوابق 3D' : '3D Floors'}</span>
                </button>
              </div>

              <button
                type="button"
                onClick={handleSharePin}
                title={isAr ? 'مشاركة نقطة التقاء' : 'Share Meeting Pin'}
                className="inline-flex items-center gap-1 rounded-full border border-slate-900/10 bg-slate-900/5 px-2 py-1 text-[11px] font-semibold text-slate-700 transition hover:border-emerald-400 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
              >
                {pinCopiedToast ? (
                  <Check className="h-3 w-3 text-emerald-400" />
                ) : (
                  <Share2 className="h-3 w-3 text-emerald-500" />
                )}
              </button>

              <button
                type="button"
                onClick={() => setIsAssistantOpen(true)}
                className="inline-flex items-center gap-1 rounded-full bg-sky-500/15 px-2 py-1 text-[11px] font-semibold text-sky-600 hover:bg-sky-500/25 dark:text-sky-300"
              >
                <Sparkles className="h-3 w-3" />
                <span>AI</span>
              </button>
            </div>
          </div>

          {pinCopiedToast && (
            <div className="mt-1.5 rounded-lg bg-emerald-500/20 px-2.5 py-1 text-[11px] font-bold text-emerald-600 dark:text-emerald-300">
              {isAr
                ? 'تم نسخ رابط نقطة الالتقاء لمشاركته مع زملائك!'
                : 'Meeting pin deep-link copied to clipboard!'}
            </div>
          )}

          <h2 className="mt-1 text-base font-bold">{t(selectedBuilding.name)}</h2>

          {cardTab === 'overview' ? (
            <>
              <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {t(selectedBuilding.description)}
              </p>

              <div className="mt-2 flex flex-wrap gap-1.5">
                {selectedBuilding.landmarks.map((lm, idx) => (
                  <span
                    key={idx}
                    className="rounded-md border border-slate-900/10 bg-slate-900/5 px-2 py-0.5 text-[11px] dark:border-white/10 dark:bg-white/5"
                  >
                    {t(lm)}
                  </span>
                ))}
              </div>
            </>
          ) : (
            <div className="mt-2 space-y-2">
              <div className="flex items-center justify-between gap-1.5">
                <div className="flex items-center gap-1">
                  {Array.from({ length: selectedBuilding.floors }, (_, idx) => idx + 1).map(
                    (fl) => (
                      <button
                        key={fl}
                        type="button"
                        onClick={() => setSelectedFloor(fl)}
                        className={`rounded-lg border px-2 py-0.5 font-mono text-[11px] font-bold transition ${
                          selectedFloor === fl
                            ? 'border-emerald-400 bg-emerald-500/20 text-emerald-600 dark:text-emerald-300'
                            : 'border-slate-900/10 bg-slate-900/5 text-slate-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-300'
                        }`}
                      >
                        {isAr ? `طابق ${fl}` : `Floor ${fl}`}
                      </button>
                    )
                  )}
                </div>
                <span className="font-mono text-[10px] font-semibold text-emerald-400">
                  {isAr ? 'كشف داخلي 3D نشط' : '3D Cutaway Active'}
                </span>
              </div>

              {floorRooms.length > 0 ? (
                <div className="max-h-24 space-y-1.5 overflow-y-auto pe-1">
                  {floorRooms.map((room) => {
                    const isRoomHighlighted = highlightedRoom?.id === room.id;
                    return (
                      <div
                        key={room.id}
                        className={`flex items-center justify-between rounded-xl border p-2 text-xs transition ${
                          isRoomHighlighted
                            ? 'border-emerald-400 bg-emerald-500/15'
                            : 'border-slate-900/10 bg-slate-900/5 dark:border-white/10 dark:bg-white/5'
                        }`}
                      >
                        <div>
                          <div className="flex items-center gap-1.5">
                            <DoorOpen className="h-3.5 w-3.5 text-emerald-500" />
                            <span className="font-mono font-bold">{room.code}</span>
                            <span
                              className={`rounded-full px-1.5 py-0.5 font-mono text-[9px] font-bold ${
                                room.status === 'available'
                                  ? 'bg-emerald-500/20 text-emerald-400'
                                  : room.status === 'occupied'
                                  ? 'bg-rose-500/20 text-rose-400'
                                  : 'bg-amber-500/20 text-amber-400'
                              }`}
                            >
                              {room.status === 'available'
                                ? isAr
                                  ? 'متاح'
                                  : 'OPEN'
                                : room.status === 'occupied'
                                ? isAr
                                  ? 'مشغول'
                                  : 'BUSY'
                                : isAr
                                ? 'محجوز'
                                : 'RSVD'}
                            </span>
                          </div>
                          <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-300">
                            {t(room.nextSession)} •{' '}
                            <span className="inline-flex items-center gap-0.5">
                              <Users className="inline h-3 w-3" /> {room.capacity}
                            </span>
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            setHighlightedRoom(room);
                            if (room.buildingId !== originBuildingId) {
                              navigateToBuilding(room.buildingId);
                            }
                          }}
                          className="rounded-lg bg-emerald-500 px-2.5 py-1 text-[10px] font-bold text-slate-950 hover:bg-emerald-400"
                        >
                          {isAr ? 'تحديد 3D' : 'Locate 3D'}
                        </button>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="rounded-xl border border-slate-900/10 bg-slate-900/5 p-2 text-xs text-slate-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
                  {isAr
                    ? `الطابق ${selectedFloor}: مكاتب أعضاء الهيئة التدريسية وقاعات المحاضرات (${selectedBuilding.code}-F${selectedFloor}).`
                    : `Floor ${selectedFloor}: Faculty offices, seminar suites, and lecture halls (${selectedBuilding.code}-F${selectedFloor}).`}
                </div>
              )}
            </div>
          )}

          <div className="mt-2.5 flex items-center gap-2">
            {selectedBuilding.id !== originBuildingId && (
              <button
                type="button"
                onClick={() => navigateToBuilding(selectedBuilding.id)}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-500 px-3 py-2 text-xs font-bold text-slate-950 transition hover:bg-emerald-400"
              >
                <span>{isAr ? 'ابدأ التوجيه' : 'Navigate Here'}</span>
                <DirectionalArrow className="h-4 w-4" />
              </button>
            )}

            <button
              type="button"
              onClick={openBookingForCurrentBuilding}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-3 py-2 text-xs font-bold text-emerald-600 transition hover:bg-emerald-500 hover:text-slate-950 dark:text-emerald-300"
            >
              <CalendarPlus className="h-3.5 w-3.5" />
              <span>
                {isAr ? 'حجز قاعة / مرفق' : 'Book Room'}
                {bookings.length > 0 ? ` (${bookings.length})` : ''}
              </span>
            </button>
          </div>
        </motion.div>
      </aside>

      {/* Top-Right Search, Atmosphere, First-Person Street View, Label Compactor & Camera Presets */}
      <div className="pointer-events-none absolute end-4 top-4 z-20 hidden max-w-2xl flex-col items-end gap-2 lg:flex">
        <div className="pointer-events-auto flex items-center gap-2">
          <div className="relative w-64">
            <Search className="pointer-events-none absolute start-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                isAr ? 'ابحث عن كلية أو قاعة (R-15, الطب...)' : 'Search faculty or hall (R-15, Med...)'
              }
              className="w-full rounded-full border border-white/15 bg-slate-950/85 py-1.5 pe-3 ps-8 text-xs text-white placeholder-slate-400 backdrop-blur-md outline-none focus:border-emerald-400"
            />

            {searchFocused && searchResults.length > 0 && (
              <div className="absolute end-0 start-0 top-9 z-30 overflow-hidden rounded-2xl border border-white/15 bg-slate-950/95 shadow-2xl backdrop-blur-xl">
                {searchResults.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onMouseDown={() => {
                      setCameraPreset(undefined);
                      setSelectedBuildingId(item.buildingId, true);
                      if (item.room) {
                        setHighlightedRoom(item.room);
                        setCardTab('floors');
                        setSelectedFloor(item.room.floor);
                      } else {
                        setHighlightedRoom(null);
                      }
                      setSearchQuery('');
                    }}
                    className="flex w-full flex-col items-start border-b border-white/5 px-3.5 py-2 text-start transition last:border-none hover:bg-emerald-500/15"
                  >
                    <span className="text-xs font-bold text-white">{item.title}</span>
                    <span className="text-[10px] text-slate-400">{item.subtitle}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div
            role="group"
            aria-label={isAr ? 'إضاءة الحرم الجامعي' : 'Campus Time of Day'}
            className="flex items-center gap-1 rounded-full border border-white/15 bg-slate-950/85 p-1 text-[11px] text-slate-200 backdrop-blur-md"
          >
            <button
              type="button"
              onClick={() => setAtmosphere('day')}
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-semibold transition ${
                atmosphere === 'day'
                  ? 'bg-amber-400 text-slate-950'
                  : 'hover:bg-white/10'
              }`}
            >
              <Sun className="h-3 w-3" />
              <span>{isAr ? 'صباحي' : 'Day'}</span>
            </button>
            <button
              type="button"
              onClick={() => setAtmosphere('sunset')}
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-semibold transition ${
                atmosphere === 'sunset'
                  ? 'bg-orange-500 text-white'
                  : 'hover:bg-white/10'
              }`}
            >
              <Sunset className="h-3 w-3" />
              <span>{isAr ? 'غروب' : 'Sunset'}</span>
            </button>
            <button
              type="button"
              onClick={() => setAtmosphere('night')}
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-semibold transition ${
                atmosphere === 'night'
                  ? 'bg-sky-500 text-slate-950'
                  : 'hover:bg-white/10'
              }`}
            >
              <Moon className="h-3 w-3" />
              <span>{isAr ? 'ليلي' : 'Night'}</span>
            </button>
          </div>
        </div>

        <div className="pointer-events-auto flex flex-wrap items-center justify-end gap-1.5 rounded-full border border-white/15 bg-slate-950/85 px-2.5 py-1 text-[11px] text-slate-200 backdrop-blur-md">
          <span className="inline-flex items-center gap-1 font-mono font-bold text-emerald-400">
            <Compass className="h-3.5 w-3.5" />
            {isAr ? 'شمال ↑' : 'N ↑'}
          </span>
          <span className="text-white/20">|</span>
          <Eye className="h-3.5 w-3.5 text-slate-400" />
          {cameraPresets.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => {
                setFirstPersonView(false);
                setCameraPreset(preset.id);
              }}
              className={`rounded-full px-2 py-0.5 transition ${
                cameraPreset === preset.id && !firstPersonView
                  ? 'bg-emerald-500 font-bold text-slate-950'
                  : 'hover:bg-white/10'
              }`}
            >
              {isAr ? preset.labelAr : preset.labelEn}
            </button>
          ))}

          <span className="text-white/20">|</span>

          <button
            type="button"
            onClick={() => {
              setCameraPreset(undefined);
              setFirstPersonView((prev) => !prev);
            }}
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-bold transition ${
              firstPersonView
                ? 'bg-sky-400 text-slate-950'
                : 'bg-white/10 text-sky-300 hover:bg-white/20'
            }`}
          >
            <PersonStanding className="h-3.5 w-3.5" />
            <span>{isAr ? 'منظور الطالب' : 'Street View'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              if (compactLabels) {
                setForceCompactLabels(false);
                resetBuildingSelection();
              } else {
                setForceCompactLabels(true);
              }
            }}
            title={
              isAr
                ? 'تصغير أو تكبير أسماء المباني على الخريطة'
                : 'Toggle compact or full building labels'
            }
            className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-semibold transition ${
              compactLabels
                ? 'bg-emerald-500/20 text-emerald-300'
                : 'hover:bg-white/10 text-slate-300'
            }`}
          >
            {compactLabels ? (
              <>
                <Maximize2 className="h-3 w-3" />
                <span>{isAr ? 'إظهار الأسماء' : 'Expand Labels'}</span>
              </>
            ) : (
              <>
                <Minimize2 className="h-3 w-3" />
                <span>{isAr ? 'تصغير الأسماء' : 'Compact Labels'}</span>
              </>
            )}
          </button>
        </div>

        <div className="pointer-events-auto flex max-h-20 flex-wrap justify-end gap-1 overflow-y-auto pe-0.5">
          {BUILDINGS.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => {
                setCameraPreset(undefined);
                setSelectedBuildingId(b.id, true);
              }}
              className={`rounded-full border px-2 py-0.5 text-[10.5px] font-medium backdrop-blur-md transition ${
                selectedBuildingId === b.id
                  ? 'border-emerald-400 bg-emerald-500 font-bold text-slate-950'
                  : 'border-white/15 bg-slate-950/75 text-slate-200 hover:border-emerald-400/50'
              }`}
            >
              {b.name[locale]}
            </button>
          ))}
        </div>
      </div>

      {/* Bottom-Right Live 2D SVG Campus Radar Mini-Map */}
      <div className="pointer-events-auto absolute bottom-4 end-4 z-20 hidden rounded-2xl border border-white/15 bg-slate-950/85 p-2.5 shadow-2xl backdrop-blur-xl xl:block">
        <div className="mb-1.5 flex items-center justify-between px-1 text-[10px] font-bold text-slate-300">
          <span className="inline-flex items-center gap-1 text-emerald-400">
            <Radar className="h-3 w-3" />
            {isAr ? 'رادار الحرم الجامعي' : 'Live Campus Radar'}
          </span>
          <span className="font-mono text-slate-400">WASD / Drag</span>
        </div>

        <svg
          width="220"
          height="180"
          viewBox="0 0 220 180"
          className="overflow-hidden rounded-xl border border-white/10 bg-slate-900/95"
        >
          <rect x="20" y="12" width="182" height="156" rx="8" fill="#0F172A" stroke="#1E293B" />
          <line x1="12" y1="6" x2="12" y2="174" stroke="#475569" strokeWidth="4" />
          <line
            x1="12"
            y1="6"
            x2="12"
            y2="174"
            stroke="#FBBF24"
            strokeWidth="1"
            strokeDasharray="4 4"
          />

          {activeRoute && activeRoute.points.length > 1 && (
            <polyline
              fill="none"
              stroke="#10B981"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={activeRoute.points
                .map(([px, , pz]) => {
                  const { rx, ry } = toRadarXY(px, pz);
                  return `${rx.toFixed(1)},${ry.toFixed(1)}`;
                })
                .join(' ')}
            />
          )}

          {BUILDINGS.map((b) => {
            const { rx, ry } = toRadarXY(b.position[0], b.position[2]);
            const isSel = b.id === selectedBuildingId;
            return (
              <g
                key={b.id}
                onClick={() => {
                  setCameraPreset(undefined);
                  setSelectedBuildingId(b.id, true);
                }}
                className="cursor-pointer"
              >
                {isSel && (
                  <circle
                    cx={rx}
                    cy={ry}
                    r="7"
                    fill="none"
                    stroke="#10B981"
                    strokeWidth="1.5"
                  />
                )}
                <circle
                  cx={rx}
                  cy={ry}
                  r={isSel ? '4.2' : '3'}
                  fill={isSel ? '#10B981' : b.accentColor}
                />
              </g>
            );
          })}

          {userGpsPosition && (() => {
            const { rx, ry } = toRadarXY(userGpsPosition[0], userGpsPosition[2]);
            return <circle cx={rx} cy={ry} r="4.5" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="1.5" />;
          })()}

          {liveWalkerPos && (() => {
            const { rx, ry } = toRadarXY(liveWalkerPos[0], liveWalkerPos[2]);
            return <circle cx={rx} cy={ry} r="4.5" fill="#FACC15" stroke="#0F172A" strokeWidth="1.5" />;
          })()}
        </svg>
      </div>

      {/* Interactive Facility & Study Room Booking Modal */}
      <AnimatePresence>
        {bookingModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.95, y: 12 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 12 }}
              className="glass-panel max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-3xl border border-white/15 p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-slate-900/10 pb-3 dark:border-white/10">
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-500">
                    <CalendarPlus className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="text-base font-extrabold">
                      {isAr
                        ? 'حجز غرف الدراسة والمرافق الجامعية'
                        : 'Interactive Facility & Study Room Booking'}
                    </h3>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      {isAr
                        ? 'مكتبة الحسين بن طلال • المسبح الأولمبي • مختبرات الحوسبة'
                        : 'Al-Hussein Library • Olympic Pool • Computing Labs'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setBookingModalOpen(false)}
                  className="rounded-xl p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <form onSubmit={handleConfirmBooking} className="mt-4 space-y-3 text-xs">
                <div>
                  <label className="mb-1 block font-semibold">
                    {isAr ? 'اختر القاعة أو المرفق' : 'Select Study Room or Facility'}
                  </label>
                  <select
                    value={bookingFacilityCode}
                    onChange={(e) => setBookingFacilityCode(e.target.value)}
                    className="w-full rounded-xl border border-slate-900/15 bg-white/90 px-3 py-2.5 text-xs outline-none focus:border-emerald-500 dark:border-white/10 dark:bg-slate-900/90 dark:text-white"
                  >
                    {BOOKABLE_FACILITIES.map((item) => (
                      <option key={item.facilityCode} value={item.facilityCode}>
                        {isAr ? item.titleAr : item.titleEn}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1 block font-semibold">
                      {isAr ? 'التاريخ' : 'Date'}
                    </label>
                    <input
                      type="date"
                      value={bookingDate}
                      onChange={(e) => setBookingDate(e.target.value)}
                      required
                      className="w-full rounded-xl border border-slate-900/15 bg-white/90 px-3 py-2 text-xs outline-none focus:border-emerald-500 dark:border-white/10 dark:bg-slate-900/90 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block font-semibold">
                      {isAr ? 'الفترة الزمنية' : 'Time Slot'}
                    </label>
                    <select
                      value={bookingSlot}
                      onChange={(e) => setBookingSlot(e.target.value)}
                      className="w-full rounded-xl border border-slate-900/15 bg-white/90 px-3 py-2 text-xs outline-none focus:border-emerald-500 dark:border-white/10 dark:bg-slate-900/90 dark:text-white"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-1 block font-semibold">
                    {isAr ? 'ملاحظات أو عدد الزملاء (اختياري)' : 'Purpose / Group Notes (Optional)'}
                  </label>
                  <input
                    type="text"
                    value={bookingNotes}
                    onChange={(e) => setBookingNotes(e.target.value)}
                    placeholder={
                      isAr
                        ? 'مثال: دراسة جماعية لمادة الأمن السيبراني (4 طلاب)'
                        : 'e.g. Cybersecurity group study session (4 students)'
                    }
                    className="w-full rounded-xl border border-slate-900/15 bg-white/90 px-3 py-2 text-xs outline-none focus:border-emerald-500 dark:border-white/10 dark:bg-slate-900/90 dark:text-white"
                  />
                </div>

                {bookingSuccessRef && (
                  <div className="rounded-xl border border-emerald-400/50 bg-emerald-500/15 p-3 text-xs font-bold text-emerald-600 dark:text-emerald-300">
                    {isAr
                      ? `تم تأكيد حجزك بنجاح! رقم الحجز المرجعي: ${bookingSuccessRef}`
                      : `Reservation confirmed! Reference ID: ${bookingSuccessRef}`}
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full rounded-xl bg-emerald-500 py-2.5 text-xs font-extrabold text-slate-950 transition hover:bg-emerald-400"
                >
                  {isAr ? 'تأكيد الحجز الفوري' : 'Confirm Instant Reservation'}
                </button>
              </form>

              {bookings.length > 0 && (
                <div className="mt-5 border-t border-slate-900/10 pt-4 dark:border-white/10">
                  <h4 className="mb-2 text-xs font-bold text-slate-500 dark:text-slate-300">
                    {isAr
                      ? `حجوزاتي النشطة (${bookings.length})`
                      : `My Active Reservations (${bookings.length})`}
                  </h4>
                  <div className="max-h-36 space-y-2 overflow-y-auto pe-1">
                    {bookings.map((bk) => (
                      <div
                        key={bk.id}
                        className="flex items-center justify-between rounded-xl border border-slate-900/10 bg-slate-900/5 p-2.5 text-xs dark:border-white/10 dark:bg-white/5"
                      >
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 font-mono text-[10px] font-bold text-emerald-400">
                              {bk.referenceCode}
                            </span>
                            <span className="font-bold">{t(bk.facilityTitle)}</span>
                          </div>
                          <p className="mt-0.5 font-mono text-[10px] text-slate-500 dark:text-slate-400">
                            {bk.date} • {bk.timeSlot}
                          </p>
                        </div>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => {
                              setBookingModalOpen(false);
                              navigateToBuilding(bk.buildingId);
                            }}
                            className="rounded-lg bg-sky-500/20 px-2 py-1 text-[10px] font-bold text-sky-400 hover:bg-sky-500/30"
                          >
                            {isAr ? 'توجيه' : 'Route'}
                          </button>
                          <button
                            type="button"
                            onClick={() => cancelBooking(bk.id)}
                            title={isAr ? 'إلغاء الحجز' : 'Cancel Booking'}
                            className="rounded-lg p-1 text-rose-400 hover:bg-rose-500/20"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
