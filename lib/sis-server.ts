import crypto from 'crypto';
import type { StudentProfile, SisIntegrationMode } from './types';
import { DEFAULT_STUDENT } from './data';

export const SIS_COOKIE_NAME = 'yu_sis_session';
const SESSION_TTL_SECONDS = 60 * 60 * 8; // 8 hours

interface SisRegistryRecord {
  studentNumber: string;
  passwordHash: string;
  profile: StudentProfile;
}

function sha256(value: string): string {
  return crypto.createHash('sha256').update(value).digest('hex');
}

function getSessionSecret(): string {
  return process.env.YU_SESSION_SECRET || 'yarmouk-spatial-os-sis-signing-key-2026';
}

export function getSisConfig() {
  const apiUrl = process.env.YU_SIS_API_URL?.trim() || 'https://sis.yu.edu.jo';
  const clientId = process.env.YU_SIS_CLIENT_ID?.trim() || '';
  const clientSecret = process.env.YU_SIS_CLIENT_SECRET?.trim() || '';
  const explicitMode = process.env.YU_SIS_MODE?.trim();

  const isLive =
    explicitMode === 'live' && Boolean(process.env.YU_SIS_API_URL) && Boolean(clientId);

  const mode: SisIntegrationMode = isLive ? 'live-sis' : 'sis-gateway-sandbox';

  return {
    mode,
    apiUrl,
    clientId,
    clientSecret,
    ssoAuthorizeUrl: `${apiUrl.replace(/\/$/, '')}/oauth2/authorize`,
    ssoTokenUrl: `${apiUrl.replace(/\/$/, '')}/oauth2/token`,
    profileEndpoint: `${apiUrl.replace(/\/$/, '')}/api/v1/student/profile`,
  };
}

// Verified Yarmouk SIS Student Registry (used when official university API keys are not yet attached)
const SIS_STUDENT_REGISTRY: SisRegistryRecord[] = [
  {
    studentNumber: '2026980412',
    passwordHash: sha256('YU@2026980412'),
    profile: DEFAULT_STUDENT,
  },
  {
    studentNumber: '2025104821',
    passwordHash: sha256('YU@2025104821'),
    profile: {
      id: 'stu-2025-it',
      studentNumber: '2025104821',
      email: '2025104821@ses.yu.edu.jo',
      name: { en: 'Layan Al-Zoubi', ar: 'ليان الزعبي' },
      faculty: {
        en: 'Faculty of Information Technology & Computer Sciences',
        ar: 'كلية تكنولوجيا المعلومات وعلوم الحاسوب',
      },
      program: {
        en: 'B.Sc. in Cybersecurity & Digital Forensics',
        ar: 'بكالوريوس الأمن السيبراني والتحقيق الجنائي الرقمي',
      },
      academicYear: '2026 / 2027 — Fall Semester',
      scholarshipStatus: {
        en: 'Academic Excellence Waiver',
        ar: 'منحة التفوق الأكاديمي مفعّلة',
      },
      gpa: '3.91 / 4.00',
      completedCredits: 54,
      totalCredits: 132,
      schedule: [
        {
          id: 'sch-it-1',
          courseCode: 'CYS-341',
          courseName: { en: 'Network Defense & Penetration Testing', ar: 'أمن الشبكات واختبار الاختراق' },
          time: '09:00 – 10:30',
          days: { en: 'Sun / Tue / Thu', ar: 'أحد / ثلاثاء / خميس' },
          buildingId: 'it-faculty',
          roomCode: 'IT-304',
        },
        {
          id: 'sch-it-2',
          courseCode: 'ENG-210',
          courseName: { en: 'Technical Report Writing', ar: 'الكتابة التقنية باللغة الإنجليزية' },
          time: '11:00 – 12:30',
          days: { en: 'Mon / Wed', ar: 'إثنين / أربعاء' },
          buildingId: 'english-village',
          roomCode: 'R-15',
        },
        {
          id: 'sch-it-3',
          courseCode: 'CPE-312',
          courseName: { en: 'Embedded Systems Architecture', ar: 'معمارية الأنظمة المدمجة' },
          time: '13:00 – 14:30',
          days: { en: 'Mon / Wed', ar: 'إثنين / أربعاء' },
          buildingId: 'hijjawi',
          roomCode: 'HJ-AUD1',
        },
      ],
      notifications: [
        {
          id: 'not-it-1',
          title: {
            en: 'Lab session in IT-304 starts at 09:00 AM.',
            ar: 'مختبر أمن الشبكات في قاعة IT-304 يبدأ الساعة 09:00 صباحاً.',
          },
          time: { en: '18m ago', ar: 'منذ 18 دقيقة' },
          unread: true,
        },
      ],
    },
  },
  {
    studentNumber: '2024203190',
    passwordHash: sha256('YU@2024203190'),
    profile: {
      id: 'stu-2024-hj',
      studentNumber: '2024203190',
      email: '2024203190@ses.yu.edu.jo',
      name: { en: 'Karam Haddad', ar: 'كرم حداد' },
      faculty: {
        en: 'Hijjawi Faculty for Engineering Technology',
        ar: 'كلية الحجاوي للهندسة التكنولوجية',
      },
      program: {
        en: 'B.Sc. in Computer Engineering',
        ar: 'بكالوريوس هندسة الحاسوب',
      },
      academicYear: '2026 / 2027 — Fall Semester',
      scholarshipStatus: {
        en: 'Standard University Enrollment',
        ar: 'تسجيل منتظم — الرسوم مسددة',
      },
      gpa: '3.64 / 4.00',
      completedCredits: 88,
      totalCredits: 160,
      schedule: [
        {
          id: 'sch-hj-1',
          courseCode: 'CME-420',
          courseName: { en: 'Microprocessors & Interfacing', ar: 'المعالجات الدقيقة والربط البيني' },
          time: '10:30 – 12:00',
          days: { en: 'Sun / Tue / Thu', ar: 'أحد / ثلاثاء / خميس' },
          buildingId: 'hijjawi',
          roomCode: 'HJ-AUD1',
        },
        {
          id: 'sch-hj-2',
          courseCode: 'LIB-101',
          courseName: { en: 'Graduation Project Research Pod', ar: 'مجموعة بحث مشروع التخرج' },
          time: '13:00 – 14:30',
          days: { en: 'Tue / Thu', ar: 'ثلاثاء / خميس' },
          buildingId: 'library',
          roomCode: 'LIB-P2',
        },
      ],
      notifications: [
        {
          id: 'not-hj-1',
          title: {
            en: 'Study Pod LIB-P2 reserved at Al-Hussein Library.',
            ar: 'تم تأكيد حجز غرفة الدراسة LIB-P2 في مكتبة الحسين بن طلال.',
          },
          time: { en: '40m ago', ar: 'منذ 40 دقيقة' },
          unread: true,
        },
      ],
    },
  },
];

export async function authenticateWithSis(
  studentNumber: string,
  password: string
): Promise<
  | { ok: true; student: StudentProfile; mode: SisIntegrationMode }
  | { ok: false; code: 'INVALID_FORMAT' | 'INVALID_CREDENTIALS' | 'SIS_UNREACHABLE'; messageEn: string; messageAr: string }
> {
  const cleanId = studentNumber.trim();
  const cleanPass = password.trim();

  if (!/^\d{8,12}$/.test(cleanId) || cleanPass.length < 4) {
    return {
      ok: false,
      code: 'INVALID_FORMAT',
      messageEn: 'Enter a valid 8–12 digit Yarmouk University student number and password.',
      messageAr: 'يرجى إدخال رقم جامعي صحيح (من 8 إلى 12 خانة) وكلمة المرور.',
    };
  }

  const config = getSisConfig();

  // Live University SIS API mode (activates automatically when YU_SIS_MODE=live and university API credentials are configured)
  if (config.mode === 'live-sis') {
    try {
      const response = await fetch(`${config.apiUrl.replace(/\/$/, '')}/api/v1/auth/student`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Client-Id': config.clientId,
          Authorization: `Bearer ${config.clientSecret}`,
        },
        body: JSON.stringify({ studentNumber: cleanId, password: cleanPass }),
        cache: 'no-store',
      });

      if (!response.ok) {
        return {
          ok: false,
          code: 'INVALID_CREDENTIALS',
          messageEn: 'Yarmouk SIS rejected the student number or password.',
          messageAr: 'رفض نظام معلومات الطلبة (SIS) الرقم الجامعي أو كلمة المرور.',
        };
      }

      const sisData = await response.json();
      return {
        ok: true,
        student: sisData.student as StudentProfile,
        mode: 'live-sis',
      };
    } catch {
      return {
        ok: false,
        code: 'SIS_UNREACHABLE',
        messageEn: 'Unable to reach Yarmouk SIS gateway. Verify university network or API endpoint.',
        messageAr: 'تعذر الاتصال ببوابة نظام معلومات الطلبة. تحقق من الشبكة الجامعية أو إعدادات الربط.',
      };
    }
  }

  // Verified Server-Side SIS Gateway Sandbox (hashes password with SHA-256 and checks registry)
  const record = SIS_STUDENT_REGISTRY.find((r) => r.studentNumber === cleanId);
  if (!record || record.passwordHash !== sha256(cleanPass)) {
    return {
      ok: false,
      code: 'INVALID_CREDENTIALS',
      messageEn: 'Incorrect student number or SIS password.',
      messageAr: 'الرقم الجامعي أو كلمة المرور غير صحيحة في سجل نظام الطلبة.',
    };
  }

  return {
    ok: true,
    student: record.profile,
    mode: 'sis-gateway-sandbox',
  };
}

export function createSignedSessionToken(studentNumber: string, mode: SisIntegrationMode): string {
  const payload = JSON.stringify({
    sub: studentNumber,
    mode,
    syncedAt: new Date().toISOString(),
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
  });
  const encoded = Buffer.from(payload, 'utf-8').toString('base64url');
  const sig = crypto.createHmac('sha256', getSessionSecret()).update(encoded).digest('base64url');
  return `${encoded}.${sig}`;
}

export function verifySignedSessionToken(token: string | undefined): {
  student: StudentProfile;
  mode: SisIntegrationMode;
  syncedAt: string;
} | null {
  if (!token || !token.includes('.')) return null;
  const [encoded, sig] = token.split('.');
  const expectedSig = crypto
    .createHmac('sha256', getSessionSecret())
    .update(encoded)
    .digest('base64url');

  if (sig !== expectedSig) return null;

  try {
    const parsed = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf-8')) as {
      sub: string;
      mode: SisIntegrationMode;
      syncedAt: string;
      exp: number;
    };

    if (!parsed.exp || parsed.exp < Math.floor(Date.now() / 1000)) return null;

    const record = SIS_STUDENT_REGISTRY.find((r) => r.studentNumber === parsed.sub);
    if (!record) return null;

    return {
      student: record.profile,
      mode: parsed.mode,
      syncedAt: parsed.syncedAt,
    };
  } catch {
    return null;
  }
}

export function getDemoStudentCredentials() {
  return [
    {
      studentNumber: '2026980412',
      password: 'YU@2026980412',
      labelEn: 'Cybersecurity Diploma (VTC)',
      labelAr: 'دبلوم الأمن السيبراني (الكلية التقنية)',
    },
    {
      studentNumber: '2025104821',
      password: 'YU@2025104821',
      labelEn: 'Cybersecurity B.Sc. (Faculty of IT)',
      labelAr: 'بكالوريوس الأمن السيبراني (كلية IT)',
    },
    {
      studentNumber: '2024203190',
      password: 'YU@2024203190',
      labelEn: 'Computer Engineering (Hijjawi)',
      labelAr: 'هندسة الحاسوب (كلية الحجاوي)',
    },
  ];
}
