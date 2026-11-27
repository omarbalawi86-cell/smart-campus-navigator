import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { BUILDINGS, CLASSROOMS, EVENTS, SERVICES, findShortestCampusRoute } from '@/lib/data';
import { SIS_COOKIE_NAME, verifySignedSessionToken } from '@/lib/sis-server';
import {
  OFFICIAL_PORTALS,
  fetchOfficialPortalLiveContext,
  retrieveUniversityKnowledge,
} from '@/lib/university-knowledge';
import type { AssistantHistoryItem, OfficialSourceLink, StudentProfile } from '@/lib/types';

function detectBuildingOrRoom(query: string): {
  buildingId: string | null;
  roomCode: string | null;
} {
  for (const room of CLASSROOMS) {
    const codeLower = room.code.toLowerCase();
    const compactCode = codeLower.replace('-', '');
    if (query.includes(codeLower) || query.includes(compactCode)) {
      return { buildingId: room.buildingId, roomCode: room.code };
    }
  }

  const entityKeywords: Record<string, string[]> = {
    khwarizmi: ['khwarizmi', 'خوارزمي', 'الخوارزمي', '102', '105', 'lab', 'مختبر', 'مختبرات'],
    'english-village': [
      'english village',
      'r15',
      'r-15',
      'القرية الإنجليزية',
      'القرية الانجليزية',
      'قاعة ر 15',
      'ر 15',
    ],
    'it-faculty': [
      'faculty of it',
      'computer science',
      'تكنولوجيا المعلومات',
      'كلية الحاسوب',
      'كلية it',
    ],
    'medical-complex': [
      'medicine',
      'pharmacy',
      'nursing',
      'medical',
      'كلية الطب',
      'الصيدلة',
      'التمريض',
      'الكليات الطبية',
    ],
    'economics-faculty': [
      'economics',
      'business',
      'finance',
      'accounting',
      'كلية الاقتصاد',
      'العلوم الإدارية',
      'المحاسبة',
    ],
    'law-faculty': ['law', 'moot court', 'كلية القانون', 'القانون', 'المحكمة الصورية'],
    'arts-faculty': ['faculty of arts', 'humanities', 'كلية الآداب', 'الآداب', 'اللغات'],
    'sharia-faculty': ['sharia', 'islamic studies', 'كلية الشريعة', 'الشريعة'],
    'education-faculty': ['faculty of education', 'كلية التربية', 'التربية'],
    'mass-comm': [
      'mass communication',
      'journalism',
      'yarmouk fm',
      'كلية الإعلام',
      'الاعلام',
      'يرموك اف ام',
      'يرموك إف إم',
    ],
    'fine-arts': ['fine arts', 'design', 'rotunda', 'كلية الفنون', 'الفنون الجميلة'],
    'archaeology-tourism': [
      'archaeology',
      'anthropology',
      'tourism',
      'heritage',
      'كلية الآثار',
      'الآثار',
      'السياحة',
    ],
    hijjawi: ['hijjawi', 'engineering', 'حجاوي', 'الحجاوي', 'هندسة', 'كلية الهندسة'],
    'science-faculty': ['faculty of science', 'kindi', 'كلية العلوم', 'الكندي', 'مدرج الكندي'],
    'university-mosque': ['mosque', 'prayer', 'مسجد', 'المسجد', 'صلاة'],
    library: ['library', 'hussein library', 'مكتبة', 'المكتبة', 'الحسين', 'مطالعة'],
    'student-affairs': [
      'student affairs',
      'presidency',
      'شؤون الطلبة',
      'عمادة شؤون الطلبة',
      'رئاسة الجامعة',
      'دائرة القبول',
    ],
    'sports-complex': [
      'pool',
      'swim',
      'sport',
      'olympic',
      'stadium',
      'مسبح',
      'المسبح',
      'رياضة',
      'التربية الرياضية',
      'اولمبي',
      'أولمبي',
      'ملعب',
      'الملعب',
    ],
    'north-gate': ['north gate', 'البوابة الشمالية'],
    'south-gate': ['south gate', 'البوابة الجنوبية'],
    'east-gate': ['east gate', 'البوابة الشرقية'],
    'west-gate': ['west gate', 'main gate', 'clock tower', 'البوابة الغربية', 'برج الساعة'],
  };

  for (const [id, terms] of Object.entries(entityKeywords)) {
    if (terms.some((term) => query.includes(term))) {
      return { buildingId: id, roomCode: null };
    }
  }

  return { buildingId: null, roomCode: null };
}

function buildSystemPrompt(params: {
  isAr: boolean;
  student: StudentProfile | null;
  matchedBuildingId: string | null;
  matchedRoomCode: string | null;
  routeSummary: string;
  knowledgeContext: string;
  livePortalContext: string;
}) {
  const {
    isAr,
    student,
    matchedBuildingId,
    matchedRoomCode,
    routeSummary,
    knowledgeContext,
    livePortalContext,
  } = params;

  const studentContext = student
    ? `Authenticated Student (Live SIS Session):
- Name: ${student.name.ar} (${student.name.en})
- Student ID: ${student.studentNumber} | Email: ${student.email}
- Faculty: ${student.faculty.ar} (${student.faculty.en})
- Program: ${student.program.ar} (${student.program.en})
- Academic Term: ${student.academicYear}
- GPA: ${student.gpa} | Credits: ${student.completedCredits}/${student.totalCredits}
- Scholarship: ${student.scholarshipStatus.ar}
- Schedule: ${student.schedule
        .map((s) => `${s.courseCode} ${s.courseName.ar} (${s.days.ar} ${s.time} @ ${s.roomCode})`)
        .join('; ')}`
    : 'Student Session: Guest (not signed into SIS).';

  const spatialContext = matchedBuildingId
    ? `Matched 3D Campus Location: ${matchedBuildingId}${matchedRoomCode ? ` (Room ${matchedRoomCode})` : ''}.
${routeSummary}`
    : 'No specific building navigation requested in this turn.';

  const liveSection = livePortalContext
    ? `\nLive Official Portal Metadata:\n${livePortalContext}`
    : '';

  return `You are the official AI Copilot for Yarmouk University (مساعد جامعة اليرموك الذكي) embedded in the Yarmouk Spatial OS 3D Campus Platform covering all 22 faculties, gates, and landmarks.
Your capabilities:
1. Answer any question about Yarmouk University (all faculties including IT, Hijjawi Engineering, Medicine/Pharmacy/Nursing, Science, Economics, Law, Arts, Sharia, Education, Mass Communication, Fine Arts, Archaeology & Tourism, Physical Education, and Vocational & Technical College, Pearson BTEC technical diplomas, bridging/Al-Shamel, SIS, GPA/credit hours, Royal Makruma, and Graduate Studies).
2. Ground your answers in official Yarmouk University portals (yu.edu.jo, sis.yu.edu.jo, grad.yu.edu.jo, adm.yu.edu.jo, elearning.yu.edu.jo, library.yu.edu.jo) and official Jordanian higher education authorities.
3. When the user asks about a building, hall, or route, confirm that the 3D campus map has been focused and give concise step-by-step walking guidance.
4. When the user is signed into SIS and asks about their own schedule, GPA, remaining credits, or academic plan, use their live SIS data accurately.
5. Respond in ${isAr ? 'Arabic (clear, natural, supportive, well-structured with concise bullet points when helpful)' : 'English (clear, natural, supportive, well-structured with concise bullet points when helpful)'}.

${studentContext}

${spatialContext}

Verified Yarmouk & Official Higher Education Knowledge Base:
${knowledgeContext}${liveSection}`;
}

async function generateWithGemini(
  systemPrompt: string,
  history: AssistantHistoryItem[],
  userMessage: string
): Promise<string | null> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;

  const model = process.env.GEMINI_MODEL?.trim() || 'gemini-2.5-flash';
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model
  )}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const contents = [
    ...history.slice(-8).map((item) => ({
      role: item.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: item.text }],
    })),
    {
      role: 'user',
      parts: [{ text: userMessage }],
    },
  ];

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      systemInstruction: {
        parts: [{ text: systemPrompt }],
      },
      contents,
      generationConfig: {
        temperature: 0.45,
        maxOutputTokens: 900,
      },
    }),
    cache: 'no-store',
  });

  if (!res.ok) return null;
  const data = await res.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  return typeof text === 'string' && text.trim() ? text.trim() : null;
}

async function generateWithOpenAiCompatible(
  systemPrompt: string,
  history: AssistantHistoryItem[],
  userMessage: string
): Promise<string | null> {
  const apiKey = process.env.OPENAI_API_KEY?.trim();
  if (!apiKey) return null;

  const baseUrl = (process.env.OPENAI_BASE_URL?.trim() || 'https://api.openai.com/v1').replace(
    /\/$/,
    ''
  );
  const model = process.env.OPENAI_MODEL?.trim() || 'gpt-4o-mini';

  const messages = [
    { role: 'system', content: systemPrompt },
    ...history.slice(-8).map((item) => ({
      role: item.role,
      content: item.text,
    })),
    { role: 'user', content: userMessage },
  ];

  const res = await fetch(`${baseUrl}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      messages,
      temperature: 0.45,
      max_tokens: 900,
    }),
    cache: 'no-store',
  });

  if (!res.ok) return null;
  const data = await res.json();
  const text = data?.choices?.[0]?.message?.content;
  return typeof text === 'string' && text.trim() ? text.trim() : null;
}

function synthesizeBuiltInIntelligentReply(params: {
  query: string;
  isAr: boolean;
  student: StudentProfile | null;
  matchedBuildingId: string | null;
  matchedRoomCode: string | null;
  originId: string;
  articles: ReturnType<typeof retrieveUniversityKnowledge>;
}): string {
  const { query, isAr, student, matchedBuildingId, matchedRoomCode, originId, articles } = params;
  const parts: string[] = [];

  const asksPersonalSis = [
    'جدولي',
    'محاضرتي',
    'معدلي',
    'ساعاتي',
    'تخصصي',
    'منحتي',
    'مكرمتي',
    'my schedule',
    'my gpa',
    'my lecture',
    'my credits',
    'my program',
  ].some((kw) => query.includes(kw));

  if (asksPersonalSis) {
    if (student) {
      const remaining = Math.max(0, student.totalCredits - student.completedCredits);
      const schedLines = student.schedule
        .map((s) =>
          isAr
            ? `• **${s.courseName.ar} (${s.courseCode})**: ${s.days.ar} (${s.time}) — قاعة **${s.roomCode}**`
            : `• **${s.courseName.en} (${s.courseCode})**: ${s.days.en} (${s.time}) — Room **${s.roomCode}**`
        )
        .join('\n');

      if (isAr) {
        parts.push(
          `أهلاً **${student.name.ar}**، هذه بياناتك المحدثة من نظام معلومات الطلبة (SIS):\n• **البرنامج:** ${student.program.ar}\n• **المعدل التراكمي:** ${student.gpa} | **الساعات المنجزة:** ${student.completedCredits} من ${student.totalCredits} (متبقٍ ${remaining} ساعة)\n• **حالة المنحة:** ${student.scholarshipStatus.ar}\n\n**جدولك الدراسي المسجّل:**\n${schedLines}`
        );
      } else {
        parts.push(
          `Here is your live profile synced from Yarmouk SIS (**${student.name.en}**):\n• **Program:** ${student.program.en}\n• **GPA:** ${student.gpa} | **Credits:** ${student.completedCredits}/${student.totalCredits} (${remaining} remaining)\n• **Status:** ${student.scholarshipStatus.en}\n\n**Registered Schedule:**\n${schedLines}`
        );
      }
    } else {
      parts.push(
        isAr
          ? 'لعرض جدولك الدراسي الفعلي ومعدلك التراكمي وساعاتك المنجزة مباشرة، يرجى تسجيل الدخول أولاً عبر صفحة **دخول SIS** برقمك الجامعي.'
          : 'To inspect your personal lecture schedule, GPA, and remaining credit hours, please sign in first via **SIS Login** with your university student ID.'
      );
    }
  }

  if (matchedBuildingId) {
    const target = BUILDINGS.find((b) => b.id === matchedBuildingId);
    const route = findShortestCampusRoute(originId, matchedBuildingId, false);
    if (target) {
      const stepList = (route?.steps || [])
        .map((st, idx) => `${idx + 1}. ${isAr ? st.ar : st.en}`)
        .join('\n');

      if (isAr) {
        parts.push(
          `تم تحديد **${target.name.ar} (${target.code})**${
            matchedRoomCode ? ` — قاعة **${matchedRoomCode}**` : ''
          } وتوجيه الخريطة ثلاثية الأبعاد إليه.\n• **المسافة والمشي:** حوالي **${
            route?.totalDistanceMeters ?? 140
          } متر** (~${route?.estimatedMinutes ?? 2} دقيقة سيراً).\n• **الوصف:** ${
            target.description.ar
          }${stepList ? `\n\n**خطوات الوصول:**\n${stepList}` : ''}`
        );
      } else {
        parts.push(
          `Located **${target.name.en} (${target.code})**${
            matchedRoomCode ? ` — Room **${matchedRoomCode}**` : ''
          } and plotted your 3D campus route.\n• **Walk Estimate:** ~**${
            route?.totalDistanceMeters ?? 140
          }m** (~${route?.estimatedMinutes ?? 2} min walk).\n• **Overview:** ${
            target.description.en
          }${stepList ? `\n\n**Turn-by-Turn Directions:**\n${stepList}` : ''}`
        );
      }
    }
  }

  if (articles.length > 0 && (!matchedBuildingId || articles.length > 1 || !asksPersonalSis)) {
    const primary = articles[0];
    const secondary = articles[1];

    if (isAr) {
      const bullets = primary.detailsAr.map((d) => `• ${d}`).join('\n');
      parts.push(`**${primary.title.ar}**\n${primary.summaryAr}\n\n${bullets}`);
      if (secondary && !matchedBuildingId) {
        parts.push(`**معلومة ذات صلة — ${secondary.title.ar}:**\n${secondary.summaryAr}`);
      }
    } else {
      const bullets = primary.detailsEn.map((d) => `• ${d}`).join('\n');
      parts.push(`**${primary.title.en}**\n${primary.summaryEn}\n\n${bullets}`);
      if (secondary && !matchedBuildingId) {
        parts.push(`**Related Official Info — ${secondary.title.en}:**\n${secondary.summaryEn}`);
      }
    }
  }

  if (query.includes('فعالية') || query.includes('هاكاثون') || query.includes('event')) {
    const evList = EVENTS.map((e) =>
      isAr
        ? `• **${e.title.ar}** (${e.date} | ${e.time}) — ${e.hall.ar}`
        : `• **${e.title.en}** (${e.date} | ${e.time}) — ${e.hall.en}`
    ).join('\n');
    parts.push(
      isAr ? `**أبرز الفعاليات القادمة في الجامعة:**\n${evList}` : `**Upcoming Campus Events:**\n${evList}`
    );
  }

  if (parts.length === 0) {
    const svcCount = SERVICES.length;
    return isAr
      ? `أنا مساعد جامعة اليرموك الذكي، ومرتبط بقاعدة بيانات الجامعة الرسمية والجهات الوطنية للتعليم العالي بالإضافة إلى ${svcCount} بوابات خدمات طلابية وخريطة ثلاثية الأبعاد تضم **22 كلية ومعلم وبوابة**.\n\nيمكنك سؤالي عن:\n• شروط القبول في **الماجستير والدكتوراه** ومسار الرسالة والشامل.\n• نظام **الدبلوم التقني (Pearson BTEC)** والامتحان الشامل و**التجسير**.\n• قوانين **التسجيل والساعات المعتمدة والمعدل التراكمي والمكارم الملكية**.\n• أو طلب **التوجيه ثلاثي الأبعاد** لأي كلية (الطب، الهندسة، IT، العلوم، الاقتصاد، القانون، الآداب، الشريعة، الإعلام، الفنون، الآثار) أو أي قاعة.`
      : `I am the Yarmouk University AI Copilot, connected to official Yarmouk portals, Jordanian higher education authorities, ${svcCount} campus service hubs, and a 3D map featuring **22 faculties, gates, and landmarks**.\n\nAsk me about:\n• **Graduate Studies (Master’s & Ph.D.)** requirements, thesis vs. comprehensive tracks.\n• **Pearson BTEC Technical Diplomas**, Al-Shamel exam, and **Bridging (التجسير)**.\n• **SIS Registration, Credit Hours, GPA rules, and Royal Makruma scholarships**.\n• Or ask for **3D walking directions** to any faculty (Medicine, Engineering, IT, Science, Economics, Law, Arts, Sharia, Mass Comm, Fine Arts, Archaeology) or hall.`;
  }

  return parts.join('\n\n');
}

export async function POST(request: Request) {
  const body = await request.json();
  const message = String(body?.message || '').trim();
  const locale = body?.locale === 'ar' ? 'ar' : 'en';
  const isAr = locale === 'ar';
  const originId = String(body?.originId || 'west-gate');
  const history: AssistantHistoryItem[] = Array.isArray(body?.history) ? body.history : [];

  const query = message.toLowerCase();

  const token = cookies().get(SIS_COOKIE_NAME)?.value;
  const verifiedSession = verifySignedSessionToken(token);
  const student = verifiedSession?.student ?? null;

  const { buildingId: matchedBuildingId, roomCode: matchedRoomCode } = detectBuildingOrRoom(query);
  let routeSummary = '';
  if (matchedBuildingId) {
    const target = BUILDINGS.find((b) => b.id === matchedBuildingId);
    const route = findShortestCampusRoute(originId, matchedBuildingId, false);
    if (target) {
      routeSummary = `Target Building: ${target.name.en} / ${target.name.ar} (${target.code}). Distance: ${
        route?.totalDistanceMeters ?? 140
      }m (~${route?.estimatedMinutes ?? 2} min walk). Steps: ${(route?.steps || [])
        .map((s) => s.en)
        .join(' -> ')}`;
    }
  }

  const articles = retrieveUniversityKnowledge(query, 3);
  const knowledgeContext = articles
    .map(
      (a) =>
        `### ${a.title.en} (${a.title.ar})\n${a.summaryEn}\n${a.detailsEn.map((d) => `- ${d}`).join('\n')}`
    )
    .join('\n\n');

  const sourceMap = new Map<string, OfficialSourceLink>();
  for (const art of articles) {
    for (const src of art.sources) {
      sourceMap.set(src.id, src);
    }
  }
  if (sourceMap.size === 0) {
    sourceMap.set(OFFICIAL_PORTALS.yuMain.id, OFFICIAL_PORTALS.yuMain);
  }
  const sources = Array.from(sourceMap.values()).slice(0, 4);

  const livePortalContext = await fetchOfficialPortalLiveContext(sources.map((s) => s.url));

  const systemPrompt = buildSystemPrompt({
    isAr,
    student,
    matchedBuildingId,
    matchedRoomCode,
    routeSummary,
    knowledgeContext,
    livePortalContext,
  });

  let aiProvider: 'gemini' | 'openai-compatible' | 'yarmouk-knowledge-engine' =
    'yarmouk-knowledge-engine';
  let reply = await generateWithGemini(systemPrompt, history, message);

  if (reply) {
    aiProvider = 'gemini';
  } else {
    reply = await generateWithOpenAiCompatible(systemPrompt, history, message);
    if (reply) {
      aiProvider = 'openai-compatible';
    }
  }

  if (!reply) {
    reply = synthesizeBuiltInIntelligentReply({
      query,
      isAr,
      student,
      matchedBuildingId,
      matchedRoomCode,
      originId,
      articles,
    });
  }

  return NextResponse.json({
    reply,
    navigateToBuildingId: matchedBuildingId,
    sources,
    aiProvider,
  });
}
