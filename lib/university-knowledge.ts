import type { LocalizedText, OfficialSourceLink } from './types';

export interface KnowledgeArticle {
  id: string;
  category:
    | 'about-yu'
    | 'faculties-programs'
    | 'vtc-bridging'
    | 'graduate-studies'
    | 'admissions-sis'
    | 'scholarships-mohe'
    | 'facilities-services'
    | 'accreditation-quality';
  keywords: string[];
  title: LocalizedText;
  summaryAr: string;
  summaryEn: string;
  detailsAr: string[];
  detailsEn: string[];
  sources: OfficialSourceLink[];
}

export const OFFICIAL_PORTALS: Record<string, OfficialSourceLink> = {
  yuMain: {
    id: 'yu-main',
    title: { en: 'Yarmouk University Official Portal', ar: 'الموقع الرسمي لجامعة اليرموك' },
    url: 'https://www.yu.edu.jo',
    authority: { en: 'Yarmouk University (YU)', ar: 'جامعة اليرموك' },
  },
  yuSis: {
    id: 'yu-sis',
    title: { en: 'Yarmouk Student Information System (SIS)', ar: 'نظام معلومات الطلبة (SIS) - اليرموك' },
    url: 'https://sis.yu.edu.jo',
    authority: { en: 'Admissions & Registration Directorate', ar: 'دائرة القبول والتسجيل' },
  },
  yuAdm: {
    id: 'yu-adm',
    title: { en: 'Admissions & Registration Directorate', ar: 'بوابة القبول والتسجيل - جامعة اليرموك' },
    url: 'https://adm.yu.edu.jo',
    authority: { en: 'Yarmouk University', ar: 'جامعة اليرموك' },
  },
  yuGrad: {
    id: 'yu-grad',
    title: {
      en: 'Deanship of Scientific Research & Graduate Studies',
      ar: 'عمادة البحث العلمي والدراسات العليا - اليرموك',
    },
    url: 'https://grad.yu.edu.jo',
    authority: { en: 'Yarmouk Graduate Studies', ar: 'عمادة الدراسات العليا' },
  },
  yuElearning: {
    id: 'yu-elearning',
    title: { en: 'Yarmouk e-Learning Platform (Moodle)', ar: 'منصة التعليم الإلكتروني - جامعة اليرموك' },
    url: 'https://elearning.yu.edu.jo',
    authority: { en: 'Computer & Information Center', ar: 'مركز الحاسب والمعلومات' },
  },
  yuLibrary: {
    id: 'yu-library',
    title: { en: 'Al-Hussein Bin Talal Library Portal', ar: 'مكتبة الحسين بن طلال الإلكترونية' },
    url: 'https://library.yu.edu.jo',
    authority: { en: 'Yarmouk University Library', ar: 'مكتبة جامعة اليرموك' },
  },
  yuIt: {
    id: 'yu-it',
    title: { en: 'Faculty of IT & Computer Sciences', ar: 'كلية تكنولوجيا المعلومات وعلوم الحاسوب' },
    url: 'https://it.yu.edu.jo',
    authority: { en: 'Yarmouk University', ar: 'جامعة اليرموك' },
  },
  yuHijjawi: {
    id: 'yu-hijjawi',
    title: { en: 'Hijjawi Faculty for Engineering Technology', ar: 'كلية الحجاوي للهندسة التكنولوجية' },
    url: 'https://hijjawi.yu.edu.jo',
    authority: { en: 'Yarmouk University', ar: 'جامعة اليرموك' },
  },
  mohe: {
    id: 'mohe-jo',
    title: {
      en: 'Ministry of Higher Education & Scientific Research',
      ar: 'وزارة التعليم العالي والبحث العلمي الأردنية',
    },
    url: 'https://www.mohe.gov.jo',
    authority: { en: 'Government of Jordan (MOHE)', ar: 'وزارة التعليم العالي - الأردن' },
  },
  admhec: {
    id: 'admhec-jo',
    title: {
      en: 'Unified Admission Coordination Unit',
      ar: 'وحدة تنسيق القبول الموحد',
    },
    url: 'https://www.admhec.gov.jo',
    authority: { en: 'Higher Education Council - Jordan', ar: 'مجلس التعليم العالي' },
  },
  heac: {
    id: 'heac-jo',
    title: {
      en: 'Accreditation & Quality Assurance Commission (AQACHEI)',
      ar: 'هيئة اعتماد مؤسسات التعليم العالي وضمان جودتها',
    },
    url: 'https://www.heac.org.jo',
    authority: { en: 'AQACHEI Jordan', ar: 'هيئة الاعتماد وضمان الجودة' },
  },
  bauShamel: {
    id: 'bau-shamel',
    title: {
      en: 'Comprehensive Exam (Al-Shamel) & Bridging Unit',
      ar: 'وحدة التقييم والامتحانات العامة (الشامل والتجسير)',
    },
    url: 'https://www.bau.edu.jo',
    authority: { en: 'Al-Balqa Applied University', ar: 'جامعة البلقاء التطبيقية' },
  },
};

export const UNIVERSITY_KNOWLEDGE_BASE: KnowledgeArticle[] = [
  {
    id: 'yu-overview',
    category: 'about-yu',
    keywords: [
      'yarmouk',
      'university',
      'irbid',
      'history',
      'founded',
      'colleges',
      'faculties',
      'campus',
      'يرموك',
      'اليرموك',
      'تأسست',
      'اربد',
      'إربد',
      'كليات',
      'نبذة',
      'تاريخ',
      'موقع الجامعة',
    ],
    title: {
      en: 'Yarmouk University Overview, History & Campus Structure',
      ar: 'نبذة عن جامعة اليرموك وتاريخها وكلياتها',
    },
    summaryAr:
      'تأسست جامعة اليرموك عام 1976 بإرادة ملكية سامية في مدينة إربد شمال الأردن، وتُعد من أعرق الجامعات الحكومية الأردنية، وتضم أكثر من 15 كلية أكاديمية وتقنية وأكثر من 40 ألف طالب وطالبة في مراحل الدبلوم التقني والبكالوريوس والماجستير والدكتوراه.',
    summaryEn:
      'Established in 1976 by Royal Decree in Irbid, northern Jordan, Yarmouk University is one of Jordan’s flagship public universities with 15+ faculties and over 40,000 students across technical diplomas, Bachelor’s, Master’s, and Ph.D. degrees.',
    detailsAr: [
      'الموقع: مدينة إربد — شارع شفيق إرشيدات (شارع الجامعة)، وللحرم 4 بوابات رئيسية: البوابة الغربية (برج الساعة)، البوابة الشمالية (قرب المكتبة والمسجد)، البوابة الجنوبية (قرب كلية الحجاوي)، والبوابة الشرقية.',
      'الكليات الأكاديمية: الطب، الصيدلة، التمريض، تكنولوجيا المعلومات وعلوم الحاسوب، الحجاوي للهندسة التكنولوجية، العلوم، الاقتصاد والعلوم الإدارية، القانون، الآداب، الشريعة والدراسات الإسلامية، التربية، الإعلام، الفنون الجميلة، السياحة والفنادق، الآثار والأنثروبولوجيا، التربية الرياضية، والكلية الجامعية المهنية والتقنية.',
      'البوابة الإلكترونية الرسمية للجامعة: www.yu.edu.jo ونظام معلومات الطلبة: sis.yu.edu.jo.',
    ],
    detailsEn: [
      'Location: Irbid, Jordan along Shafiq Irshidat St. (University Street), served by 4 main gates: West Gate (Clock Tower Plaza), North Gate (Library & Mosque), South Gate (Hijjawi Engineering), and East Gate.',
      'Academic Faculties: Medicine, Pharmacy, Nursing, IT & Computer Sciences, Hijjawi Engineering Technology, Science, Economics & Administrative Sciences, Law, Arts, Sharia, Education, Mass Communication, Fine Arts, Tourism & Hotel Management, Archaeology & Anthropology, Physical Education, and the Vocational & Technical College.',
      'Official University Portal: www.yu.edu.jo and Student Information System: sis.yu.edu.jo.',
    ],
    sources: [OFFICIAL_PORTALS.yuMain, OFFICIAL_PORTALS.yuSis],
  },
  {
    id: 'vtc-btec-bridging',
    category: 'vtc-bridging',
    keywords: [
      'btec',
      'pearson',
      'diploma',
      'vocational',
      'technical',
      'vtc',
      'bridging',
      'shamel',
      'comprehensive',
      'cybersecurity',
      'دبلوم',
      'تقني',
      'بيرسون',
      'مهنية',
      'تجسير',
      'التجسير',
      'شامل',
      'الشامل',
      'امن سيبراني',
      'أمن سيبراني',
      'تكنو',
    ],
    title: {
      en: 'Vocational & Technical College (Pearson BTEC) & Bridging (التجسير)',
      ar: 'الكلية الجامعية المهنية والتقنية (Pearson BTEC) ومسار التجسير والشامل',
    },
    summaryAr:
      'تطرح الكلية الجامعية المهنية والتقنية في جامعة اليرموك برامج الدبلوم التقني المتوسط المعتمدة دولياً بنظام Pearson BTEC (مثل الأمن السيبراني وتكنولوجيا المعلومات بواقع 68 ساعة معتمدة)، وتُعقد محاضراتها ومختبراتها في مبنى الخوارزمي والقرية الإنجليزية.',
    summaryEn:
      'The Vocational & Technical College at Yarmouk University offers internationally benchmarked Pearson BTEC intermediate technical diplomas (such as Cybersecurity, 68 credit hours), hosted primarily in Al-Khwarizmi Building and the English Village.',
    detailsAr: [
      'نظام الدراسة والتقييم في BTEC: يعتمد على التقييم العملي والمشاريع والتقارير التطبيقية (Pass / Merit / Distinction) بدلاً من الاقتصار على الامتحانات التقليدية.',
      'الامتحان الشامل والتجسير: بعد إنهاء متطلبات الدبلوم بنجاح والتقدم للامتحان الشامل الذي تشرف عليه جامعة البلقاء التطبيقية (bau.edu.jo)، يُتاح للخريجين الحاصلين على معدلات التجسير المعتمدة التقدم بطلبات التجسير (التنافس أو الموازي) لإكمال درجة البكالوريوس في التخصصات المناظرة (مثل الأمن السيبراني أو علوم الحاسوب) في جامعة اليرموك أو جامعة العلوم والتكنولوجيا الأردنية (JUST) وفق قوائم التجسير الصادرة عن مجلس التعليم العالي.',
      'ملاحظة مهمة: الحد الأدنى لمعدل الشامل المطلوب للتجسير في تخصصات تكنولوجيا المعلومات والهندسة يحدده مجلس التعليم العالي سنوياً (غالباً 70% فأعلى للتخصصات الهندسية/التقنية المناظرة وفق تعليمات القبول الموحد).',
    ],
    detailsEn: [
      'Assessment Model: Pearson BTEC relies on competency-based practical assignments, lab portfolios, and projects graded as Pass, Merit, or Distinction.',
      'Al-Shamel Exam & Bridging (التجسير): Upon completing diploma credits and passing the national Comprehensive Exam administered by Al-Balqa Applied University (bau.edu.jo), eligible graduates can apply via Unified Admission (admhec.gov.jo) to bridge into a Bachelor’s degree in Cybersecurity or Computer Science at Yarmouk University or JUST.',
      'Eligibility Thresholds: Minimum Comprehensive Exam averages for bridging into IT/Engineering programs are set annually by the Higher Education Council (typically 70%+ for technical/engineering tracks).',
    ],
    sources: [OFFICIAL_PORTALS.yuMain, OFFICIAL_PORTALS.bauShamel, OFFICIAL_PORTALS.admhec],
  },
  {
    id: 'graduate-studies',
    category: 'graduate-studies',
    keywords: [
      'graduate',
      'postgraduate',
      'master',
      'masters',
      'phd',
      'doctorate',
      'thesis',
      'research',
      'toefl',
      'ielts',
      'دراسات عليا',
      'الدراسات العليا',
      'ماجستير',
      'الماجستير',
      'دكتوراه',
      'الدكتوراه',
      'رسالة',
      'شامل ماجستير',
      'بحث علمي',
      'توفل',
      'ايلتس',
    ],
    title: {
      en: 'Graduate Studies (Master’s, Ph.D. & Higher Diploma) — Yarmouk University',
      ar: 'الدراسات العليا (الماجستير والدكتوراه والدبلوم العالي) في جامعة اليرموك',
    },
    summaryAr:
      'تشرف عمادة البحث العلمي والدراسات العليا في جامعة اليرموك (grad.yu.edu.jo) على عشرات برامج الماجستير والدكتوراه والدبلوم العالي في الكليات العلمية والإنسانية والهندسية وتكنولوجيا المعلومات، وفق تعليمات وزارة التعليم العالي الأردنية.',
    summaryEn:
      'The Deanship of Scientific Research & Graduate Studies at Yarmouk University (grad.yu.edu.jo) oversees Master’s, Ph.D., and Higher Diploma programs across scientific, engineering, IT, and humanities disciplines in accordance with Jordanian MOHE regulations.',
    detailsAr: [
      'شروط القبول في الماجستير: الحصول على درجة البكالوريوس بتقدير لا يقل عن (جيد) من جامعة معترف بها (ويجوز قبول تقدير مقبول في بعض البرامج ضمن شروط محددة من مجلس التعليم العالي)، واجتياز امتحان اللغة الإنجليزية الوطني أو تقديم شهادة TOEFL iBT / IELTS سارية المفعول بالعلامة المطلوبة للتخصص.',
      'مسارات الماجستير (33 ساعة معتمدة غالباً): 1) مسار الرسالة (Thesis Track): يشمل 24 ساعة معتمدة مساقات + 9 ساعات معتمدة لإعداد ومناقشة رسالة ماجستير علمية. 2) المسار الشامل (Comprehensive Track): يشمل 33 ساعة معتمدة مساقات + اجتياز الامتحان الشامل.',
      'شروط القبول في الدكتوراه: الحصول على درجة الماجستير بتقدير لا يقل عن (جيد جداً) في تخصص مناظر، وتحقيق شرط اللغة الإنجليزية الأعلى، واستيفاء متطلبات النشر العلمي قبل المناقشة (54 ساعة معتمدة عادةً: 36 مساقات + 18 أطروحة دكتوراه).',
      'التقديم والمنح: يتم تقديم الطلبات إلكترونياً عبر بوابة عمادة الدراسات العليا قبل بداية الفصل الأول أو الثاني، وتتوفر منح مساعدي البحث والتدريس (RA/TA) للطلبة المتفوقين.',
    ],
    detailsEn: [
      'Master’s Admission Requirements: Accredited Bachelor’s degree with a minimum rating of "Good" (or conditional tracks per MOHE rules) plus passing the Jordanian National English Proficiency Exam or submitting valid TOEFL iBT / IELTS scores.',
      'Master’s Study Tracks (typically 33 credit hours): 1) Thesis Track (24 coursework credits + 9 thesis credits). 2) Comprehensive Track (33 coursework credits + comprehensive exam).',
      'Ph.D. Admission Requirements: Master’s degree with a minimum rating of "Very Good" in a related field, higher English proficiency threshold, and peer-reviewed publication requirements (typically 54 credits: 36 coursework + 18 dissertation).',
      'Applications & Assistantships: Applications are submitted online via grad.yu.edu.jo ahead of Fall and Spring semesters; Research & Teaching Assistantships (RA/TA) are awarded competitively.',
    ],
    sources: [OFFICIAL_PORTALS.yuGrad, OFFICIAL_PORTALS.mohe, OFFICIAL_PORTALS.heac],
  },
  {
    id: 'admissions-sis-rules',
    category: 'admissions-sis',
    keywords: [
      'sis',
      'registration',
      'register',
      'add',
      'drop',
      'withdraw',
      'gpa',
      'credit',
      'credits',
      'hours',
      'transfer',
      'postpone',
      'تسجيل',
      'سحب',
      'اضافة',
      'إضافة',
      'انسحاب',
      'معدل',
      'المعدل',
      'ساعات',
      'الساعات',
      'تأجيل',
      'تحويل',
      'تخصص',
      'انذار',
      'إنذار',
      'قبول موحد',
    ],
    title: {
      en: 'Admissions, Registration, Credit Hours & GPA Regulations (SIS)',
      ar: 'أنظمة القبول والتسجيل والساعات المعتمدة وحساب المعدل (SIS)',
    },
    summaryAr:
      'تُدار جميع عمليات التسجيل والسحب والإضافة وكشوف العلامات والتحويل بين التخصصات عبر نظام معلومات الطلبة (sis.yu.edu.jo) ودائرة القبول والتسجيل في جامعة اليرموك.',
    summaryEn:
      'Course registration, add/drop, transcripts, and major transfers are managed through Yarmouk’s Student Information System (sis.yu.edu.jo) and the Directorate of Admissions & Registration.',
    detailsAr: [
      'العبء الدراسي (الساعات المعتمدة): الحد الأدنى في الفصلين الأول والثاني 12 ساعة معتمدة والحد الأعلى 18 ساعة (ويرتفع إلى 21 ساعة للطالب المتوقع تخرجه أو المتفوق وفق التعليمات)، وفي الفصل الصيفي الحد الأعلى 9–10 ساعات معتمدة.',
      'السحب والإضافة والانسحاب: يُسمح بالسحب والإضافة دون رسوم إضافية خلال الأسبوع الأول من الفصل، بينما يُتاح الانسحاب من مساق (تقدير W) خلال الفترة المحددة في التقويم الجامعي دون تأثير على المعدل التراكمي.',
      'المعدل التراكمي والإنذار الأكاديمي: يُحسب المعدل التراكمي (من 4.00 أو بالنسب المئوية للدفعات المشمولة بالنظام المئوي)، ويُوجّه إنذار أكاديمي للطالب إذا انخفض معدله التراكمي عن الحد الأدنى المقرر (2.00 من 4.00 أو 60%).',
      'القبول الموحد والانتقال: القبول في البكالوريوس والدبلوم الحكومي يتم عبر وحدة تنسيق القبول الموحد (admhec.gov.jo)، بينما تُقدّم طلبات البرنامج الموازي والتحويل الداخلي مباشرة عبر بوابة القبول في جامعة اليرموك (adm.yu.edu.jo).',
    ],
    detailsEn: [
      'Credit Hour Load: Regular Fall/Spring semesters require 12–18 credit hours (up to 21 for graduating/honor students); Summer term allows up to 9–10 credit hours.',
      'Add/Drop & Withdrawal: Penalty-free Add/Drop occurs during the first week of classes; course withdrawal ("W" grade) is permitted before the academic calendar deadline without affecting GPA.',
      'GPA & Academic Standing: Cumulative GPA is computed on a 4.00 scale (or percentage scale for applicable cohorts); academic probation applies below 2.00 / 60%.',
      'Unified Admission & Parallel Track: Regular undergraduate admission runs through admhec.gov.jo, while Parallel Program and internal major transfers are processed via adm.yu.edu.jo.',
    ],
    sources: [OFFICIAL_PORTALS.yuSis, OFFICIAL_PORTALS.yuAdm, OFFICIAL_PORTALS.admhec],
  },
  {
    id: 'scholarships-makruma',
    category: 'scholarships-mohe',
    keywords: [
      'scholarship',
      'makruma',
      'military',
      'grant',
      'loan',
      'financial',
      'tuition',
      'fees',
      'مكرمة',
      'المكرمة',
      'ابناء العسكريين',
      'أبناء العسكريين',
      'منحة',
      'منح',
      'قرض',
      'قروض',
      'صندوق دعم الطالب',
      'رسوم',
      'كفالة',
      'سند',
    ],
    title: {
      en: 'Royal Makruma, Scholarships & Student Support Fund',
      ar: 'المكارم الملكية السامية والمنح وصندوق دعم الطالب الجامعي',
    },
    summaryAr:
      'تشمل المنح والمكارم المتاحة لطلبة جامعة اليرموك: مكرمة أبناء العسكريين (المكرمة الملكية السامية)، مكرمة أبناء المعلمين، منح الديوان الملكي، ومنح وقروض صندوق دعم الطالب التابع لوزارة التعليم العالي.',
    summaryEn:
      'Financial aid at Yarmouk University includes the Royal Makruma for Children of Military Personnel, Teachers’ Makruma, Royal Court grants, and MOHE Student Support Fund grants/loans.',
    detailsAr: [
      'مكرمة أبناء العسكريين (المكرمة الملكية): تغطي الرسوم الدراسية للساعات المعتمدة ضمن الخطة الدراسية، وتتطلب استكمال الكفالة العدلية والوثائق الرسمية (عبر تطبيق سند الرقمي ومكتب المكرمة في عمادة شؤون الطلبة) والحفاظ على الوضع الأكاديمي المنتظم.',
      'صندوق دعم الطالب الجامعي (وزارة التعليم العالي): يُقدّم طلب الاستفادة من المنح والقروض إلكترونياً عبر موقع وزارة التعليم العالي (mohe.gov.jo) لطلبة البكالوريوس والدبلوم في الجامعات الرسمية بناءً على نقاط الحالة الاجتماعية والتحصيل الأكاديمي.',
      'منح التفوق والأنشطة: تمنح جامعة اليرموك خصومات ومنحاً للطلبة المتفوقين أكاديمياً (لوحة الشرف) والمتميزين في الأنشطة الرياضية والثقافية.',
    ],
    detailsEn: [
      'Royal Military Makruma: Covers tuition fees for credit hours within the approved degree plan, requiring judicial guarantor paperwork (via Sanad digital services and the Makruma Office at Student Affairs) and good academic standing.',
      'MOHE Student Support Fund: Grants and soft loans are applied for online via mohe.gov.jo for Jordanian undergraduate and diploma students based on academic merit and socioeconomic scoring.',
      'Merit & Athletic Waivers: Yarmouk University awards tuition waivers to Dean’s Honor List students and varsity athletes.',
    ],
    sources: [OFFICIAL_PORTALS.mohe, OFFICIAL_PORTALS.yuMain, OFFICIAL_PORTALS.admhec],
  },
  {
    id: 'faculties-it-hijjawi-science',
    category: 'faculties-programs',
    keywords: [
      'it',
      'computer',
      'hijjawi',
      'engineering',
      'science',
      'kindi',
      'khwarizmi',
      'english village',
      'r15',
      'تكنولوجيا المعلومات',
      'الحجاوي',
      'حجاوي',
      'هندسة',
      'العلوم',
      'الخوارزمي',
      'القرية الانجليزية',
      'القرية الإنجليزية',
      'قاعة ر 15',
      'الكندي',
    ],
    title: {
      en: 'IT, Hijjawi Engineering, Science & Al-Khwarizmi Computing Hub',
      ar: 'كليات تكنولوجيا المعلومات والحجاوي للهندسة والعلوم ومبنى الخوارزمي',
    },
    summaryAr:
      'يُشكّل المحور العلمي والتكنولوجي في جامعة اليرموك قلب التخصصات التقنية والهندسية، ويضم كلية تكنولوجيا المعلومات (IT-202)، كلية الحجاوي للهندسة التكنولوجية (HJ-301)، كلية العلوم (SCI-205)، ومبنى الخوارزمي (KH-101).',
    summaryEn:
      'Yarmouk’s technological and scientific core comprises the Faculty of IT & Computer Sciences (IT-202), Hijjawi Faculty for Engineering Technology (HJ-301), Faculty of Science (SCI-205), and Al-Khwarizmi Building (KH-101).',
    detailsAr: [
      'كلية تكنولوجيا المعلومات وعلوم الحاسوب (it.yu.edu.jo): تطرح تخصصات علوم الحاسوب، نظم المعلومات الحاسوبية (CIS)، الأمن السيبراني، وعلم البيانات والذكاء الاصطناعي، وتتميز بمبناها ذي الجناحين والجسر الزجاجي شمال شرق الحرم.',
      'كلية الحجاوي للهندسة التكنولوجية (hijjawi.yu.edu.jo): من أبرز كليات الهندسة التطبيقية في الأردن، وتضم أقسام هندسة الحاسوب، هندسة الإلكترونيات، هندسة الاتصالات، الهندسة الطبية الحيوية، هندسة القوى الكهربائية، الهندسة الصناعية، والهندسة المدنية والمعمارية، وتقع في جنوب غرب الحرم قرب البوابة الجنوبية.',
      'مبنى الخوارزمي والقرية الإنجليزية: يضم مبنى الخوارزمي مختبرات الحاسوب والشبكات وقاعات مساقات مهارات رقمية 102 وأخلاقيات العمل VTC105، بينما تضم القرية الإنجليزية (بأجنحتها المثمنة وحدائقها في وسط الحرم) قاعة ر 15 (Hall R15) واستوديوهات اللغات ومهارات التواصل.',
    ],
    detailsEn: [
      'Faculty of IT & Computer Sciences (it.yu.edu.jo): Offers B.Sc. and M.Sc. programs in Computer Science, CIS, Cybersecurity, and Data Science & AI in its twin-wing skybridge complex.',
      'Hijjawi Faculty for Engineering Technology (hijjawi.yu.edu.jo): Leading applied engineering faculty offering Computer, Electronics, Communications, Biomedical, Electrical Power, Industrial, and Civil/Architectural Engineering in the southwestern campus.',
      'Al-Khwarizmi & English Village: Al-Khwarizmi houses core computing labs (Digital Skills 102, VTC105), while the octagonal garden pavilions of the English Village house Hall R15 and communication studios.',
    ],
    sources: [OFFICIAL_PORTALS.yuIt, OFFICIAL_PORTALS.yuHijjawi, OFFICIAL_PORTALS.yuMain],
  },
  {
    id: 'campus-services-library-sports',
    category: 'facilities-services',
    keywords: [
      'library',
      'hussein',
      'mosque',
      'pool',
      'olympic',
      'stadium',
      'sports',
      'wifi',
      'eduroam',
      'email',
      'elearning',
      'moodle',
      'مكتبة',
      'المكتبة',
      'الحسين',
      'مسجد',
      'المسجد',
      'مسبح',
      'المسبح',
      'اولمبي',
      'أولمبي',
      'ملعب',
      'رياضية',
      'واي فاي',
      'ايميل',
      'بريد',
      'تعليم الكتروني',
      'مودل',
    ],
    title: {
      en: 'Al-Hussein Library, Olympic Pool, Mosque & Digital Campus Services',
      ar: 'مكتبة الحسين بن طلال والمسبح الأولمبي والخدمات الرقمية للطلبة',
    },
    summaryAr:
      'توفر جامعة اليرموك بنية خدمية متكاملة تشمل مكتبة الحسين بن طلال المركزية، المسبح والملعب الأولمبي في كلية التربية الرياضية، مسجد الجامعة الكبير، وشبكة Eduroam وبريد مايكروسوفت 365 الجامعي.',
    summaryEn:
      'Yarmouk University provides comprehensive student facilities including Al-Hussein Bin Talal Library, the Olympic Pool & Stadium, the Grand University Mosque, Eduroam Wi-Fi, and Microsoft 365 student accounts.',
    detailsAr: [
      'مكتبة الحسين بن طلال (library.yu.edu.jo): تقع في شمال وسط الحرم قرب البوابة الشمالية، وتضم مئات آلاف الكتب والمراجع وقواعد البيانات العالمية (IEEE Xplore, ACM, ScienceDirect) وغرف الدراسة الفردية والجماعية.',
      'المسبح الأولمبي والملعب الرياضي: يقعان في كلية التربية الرياضية جنوب شرق الحرم، ويتاح للطلبة الاشتراك الفصلي في المسبح الأولمبي المغلق والمدفأ والصالات الرياضية بإبراز الهوية الجامعية.',
      'الخدمات الرقمية: يحصل كل طالب على بريد جامعي رسمي بصيغة (الرقم_الجامعي@ses.yu.edu.jo) وحساب Microsoft 365 ومنصة التعليم الإلكتروني (elearning.yu.edu.jo) وشبكة الواي فاي Eduroam في كافة الكليات.',
    ],
    detailsEn: [
      'Al-Hussein Bin Talal Library (library.yu.edu.jo): Located in the north-central campus near the North Gate, offering vast print collections, IEEE/ACM/ScienceDirect databases, and collaborative study pods.',
      'Olympic Pool & Stadium: Located at the Faculty of Physical Education in the southeastern campus; students can subscribe per semester to the heated indoor Olympic swimming pool with their student ID.',
      'Digital Campus Infrastructure: Every student receives an official @ses.yu.edu.jo Microsoft 365 account, Moodle e-Learning access (elearning.yu.edu.jo), and campus-wide Eduroam Wi-Fi.',
    ],
    sources: [OFFICIAL_PORTALS.yuLibrary, OFFICIAL_PORTALS.yuElearning, OFFICIAL_PORTALS.yuMain],
  },
  {
    id: 'heac-accreditation-equivalency',
    category: 'accreditation-quality',
    keywords: [
      'heac',
      'accreditation',
      'quality',
      'ranking',
      'equivalency',
      'attestation',
      'ministry',
      'mohe',
      'اعتماد',
      'هيئة الاعتماد',
      'جودة',
      'تصنيف',
      'معادلة',
      'تصديق',
      'شهادات',
      'وزارة التعليم العالي',
    ],
    title: {
      en: 'Program Accreditation, Quality Assurance & Degree Attestation (HEAC & MOHE)',
      ar: 'الاعتماد وضمان الجودة ومعادلة وتصديق الشهادات (هيئة الاعتماد ووزارة التعليم العالي)',
    },
    summaryAr:
      'تخضع جميع برامج البكالوريوس والدبلوم والدراسات العليا في جامعة اليرموك للاعتماد العام والخاص من هيئة اعتماد مؤسسات التعليم العالي وضمان جودتها (heac.org.jo)، وتُصدّق شهاداتها رسمياً لدى وزارة التعليم العالي والبحث العلمي (mohe.gov.jo).',
    summaryEn:
      'All undergraduate, diploma, and graduate programs at Yarmouk University hold general and programmatic accreditation from Jordan’s Accreditation & Quality Assurance Commission (heac.org.jo) and official attestation from MOHE (mohe.gov.jo).',
    detailsAr: [
      'هيئة اعتماد مؤسسات التعليم العالي وضمان جودتها (heac.org.jo): الجهة الوطنية المسؤولة عن اعتماد التخصصات الجامعية، ضبط الطاقة الاستيعابية، وتطبيق الإطار الوطني للمؤهلات (JNQF) والتصنيف الأردني للجامعات.',
      'تصديق ومعادلة الشهادات (mohe.gov.jo): تتولى وزارة التعليم العالي تصديق كشوف العلامات والمصدقات الجامعية الصادرة عن جامعة اليرموك للاستخدام داخل الأردن وخارجه، كما تتولى معادلة الشهادات الصادرة عن الجامعات غير الأردنية.',
    ],
    detailsEn: [
      'AQACHEI / HEAC (heac.org.jo): National authority governing programmatic accreditation, Jordan National Qualifications Framework (JNQF) alignment, and Jordanian university rankings.',
      'MOHE Attestation & Equivalency (mohe.gov.jo): Attests official Yarmouk University transcripts and degrees for domestic and international recognition, and evaluates foreign university credentials.',
    ],
    sources: [OFFICIAL_PORTALS.heac, OFFICIAL_PORTALS.mohe, OFFICIAL_PORTALS.yuMain],
  },
];

export function retrieveUniversityKnowledge(query: string, maxArticles = 3): KnowledgeArticle[] {
  const clean = query.toLowerCase().trim();
  if (!clean) {
    return UNIVERSITY_KNOWLEDGE_BASE.slice(0, 2);
  }

  const tokens = clean.split(/\s+/).filter((t) => t.length >= 2);

  const scored = UNIVERSITY_KNOWLEDGE_BASE.map((article) => {
    let score = 0;
    for (const kw of article.keywords) {
      const kLower = kw.toLowerCase();
      if (clean.includes(kLower)) {
        score += kLower.length >= 5 ? 6 : 4;
      }
    }
    const haystack = `${article.title.ar} ${article.title.en} ${article.summaryAr} ${article.summaryEn}`.toLowerCase();
    for (const tok of tokens) {
      if (haystack.includes(tok)) score += 1;
    }
    return { article, score };
  });

  scored.sort((a, b) => b.score - a.score);
  const top = scored.filter((s) => s.score > 0).slice(0, maxArticles).map((s) => s.article);
  return top.length > 0 ? top : [UNIVERSITY_KNOWLEDGE_BASE[0], UNIVERSITY_KNOWLEDGE_BASE[3]];
}

/**
 * Optional live grounding hook: fetches real-time public metadata/announcements from official
 * Yarmouk University / MOHE portals when YU_ENABLE_LIVE_WEB_GROUNDING=true is enabled.
 */
export async function fetchOfficialPortalLiveContext(urls: string[]): Promise<string> {
  if (process.env.YU_ENABLE_LIVE_WEB_GROUNDING !== 'true') {
    return '';
  }

  const uniqueUrls = Array.from(new Set(urls)).slice(0, 2);
  const snippets: string[] = [];

  await Promise.all(
    uniqueUrls.map(async (url) => {
      try {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 2500);
        const res = await fetch(url, {
          signal: controller.signal,
          headers: { 'User-Agent': 'YarmoukSpatialAICopilot/2.0' },
          cache: 'no-store',
        });
        clearTimeout(timer);
        if (!res.ok) return;
        const html = await res.text();
        const titleMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i);
        const descMatch = html.match(
          /<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["']/i
        );
        const title = titleMatch ? titleMatch[1].trim() : url;
        const desc = descMatch ? descMatch[1].trim() : '';
        snippets.push(`- Live Portal (${url}): ${title}${desc ? ` — ${desc}` : ''}`);
      } catch {
        // Ignore network timeout and rely on verified knowledge base
      }
    })
  );

  return snippets.join('\n');
}
