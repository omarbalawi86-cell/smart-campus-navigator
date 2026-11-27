import type {
  Building,
  Classroom,
  CampusEvent,
  CampusService,
  FaqItem,
  GraphNode,
  GraphEdge,
  RouteResult,
  StudentProfile,
  LocalizedText,
} from './types';

// Geographically aligned to Yarmouk University (Irbid, Jordan) Google Earth & Official Campus Map:
// North = -Z | South = +Z | West (Shafiq Irshidat St.) = -X | East = +X
export const BUILDINGS: Building[] = [
  {
    id: 'west-gate',
    code: 'GATE-W',
    name: { en: 'Main West Gate (University St.)', ar: 'البوابة الغربية الرئيسية (شارع الجامعة)' },
    category: 'gate',
    description: {
      en: 'Primary western entrance on Shafiq Irshidat Street opening directly onto the Yarmouk Clock Tower Plaza and Palm Boulevard.',
      ar: 'البوابة الرئيسية الغربية على شارع شفيق إرشيدات وتفتح مباشرة على ساحة برج الساعة وجادة النخيل.',
    },
    position: [-32, 0, 2],
    dimensions: [3.6, 4.2, 6.4],
    accentColor: '#F59E0B',
    floors: 1,
    hours: { en: '06:30 – 21:00', ar: '06:30 – 21:00' },
    wheelchairAccessible: true,
    landmarks: [
      { en: 'Yarmouk Clock Tower Plaza', ar: 'ساحة وبرج الساعة' },
      { en: 'Shafiq Irshidat St. Entrance', ar: 'مدخل شارع شفيق إرشيدات' },
    ],
    graphNodeId: 'n-west-gate',
  },
  {
    id: 'student-affairs',
    code: 'ADM-01',
    name: { en: 'Presidency, Admissions & Student Affairs', ar: 'رئاسة الجامعة والقبول والتسجيل وشؤون الطلبة' },
    category: 'admin',
    description: {
      en: 'Central administrative headquarters, Admissions & Registration Directorate, Royal Makruma scholarship desk, and Deanship of Student Affairs.',
      ar: 'مبنى رئاسة الجامعة، دائرة القبول والتسجيل، مكتب المكرمة الملكية، وعمادة شؤون الطلبة.',
    },
    position: [-20, 0, -9],
    dimensions: [8.4, 5.4, 6.2],
    accentColor: '#F97316',
    floors: 3,
    hours: { en: '08:00 – 16:00', ar: '08:00 – 16:00' },
    wheelchairAccessible: true,
    landmarks: [
      { en: 'Admissions & Registration Hall', ar: 'دائرة القبول والتسجيل' },
      { en: 'Royal Makruma Office', ar: 'مكتب المكرمة الملكية' },
    ],
    graphNodeId: 'n-student-affairs',
  },
  {
    id: 'university-mosque',
    code: 'MSQ-01',
    name: { en: 'Yarmouk University Grand Mosque', ar: 'مسجد جامعة اليرموك' },
    category: 'services',
    description: {
      en: 'Landmark northwestern campus mosque featuring an octagonal prayer hall, central dome, arched courtyard, and tall minaret.',
      ar: 'المسجد الجامعي الكبير في الجهة الشمالية الغربية بقبته المركزية ومئذنته الشامخة وساحته المقنطرة.',
    },
    position: [-21, 0, -23],
    dimensions: [6.4, 6.0, 6.4],
    accentColor: '#10B981',
    floors: 2,
    hours: { en: '05:00 – 21:00', ar: '05:00 – 21:00' },
    wheelchairAccessible: true,
    landmarks: [
      { en: 'Main Prayer Dome & Minaret', ar: 'القبة الرئيسية والمئذنة' },
      { en: 'North-West Courtyard', ar: 'الساحة الشمالية الغربية' },
    ],
    graphNodeId: 'n-mosque',
  },
  {
    id: 'sharia-faculty',
    code: 'SHR-110',
    name: { en: 'Faculty of Sharia & Islamic Studies', ar: 'كلية الشريعة والدراسات الإسلامية' },
    category: 'academic',
    description: {
      en: 'Northern academic complex adjacent to the University Mosque featuring Islamic geometric arches, central dome atrium, and lecture halls.',
      ar: 'مبنى كلية الشريعة والدراسات الإسلامية بمحاذاة مسجد الجامعة ويتميز بأقواسه الإسلامية وقبته المركزية.',
    },
    position: [-12, 0, -24],
    dimensions: [7.6, 5.2, 6.2],
    accentColor: '#10B981',
    floors: 3,
    hours: { en: '08:00 – 18:00', ar: '08:00 – 18:00' },
    wheelchairAccessible: true,
    landmarks: [
      { en: 'Islamic Heritage Atrium', ar: 'البهو الإسلامي المركزي' },
      { en: 'Al-Razi Lecture Hall', ar: 'مدرج الرازي' },
    ],
    graphNodeId: 'n-sharia',
  },
  {
    id: 'north-gate',
    code: 'GATE-N',
    name: { en: 'North Gate (Al-Quds Gate)', ar: 'البوابة الشمالية' },
    category: 'gate',
    description: {
      en: 'Northern pedestrian and faculty gate adjacent to Al-Hussein Bin Talal Library and the University Mosque.',
      ar: 'البوابة الشمالية للحرم الجامعي بالقرب من مكتبة الحسين بن طلال ومسجد الجامعة.',
    },
    position: [-2, 0, -29],
    dimensions: [5.4, 3.6, 2.8],
    accentColor: '#F59E0B',
    floors: 1,
    hours: { en: '07:00 – 20:00', ar: '07:00 – 20:00' },
    wheelchairAccessible: true,
    landmarks: [
      { en: 'Northern Promenade', ar: 'الممشى الشمالي' },
      { en: 'Library North Plaza', ar: 'ساحة المكتبة الشمالية' },
    ],
    graphNodeId: 'n-north-gate',
  },
  {
    id: 'arts-faculty',
    code: 'ART-108',
    name: { en: 'Faculty of Arts & Languages', ar: 'كلية الآداب واللغات' },
    category: 'academic',
    description: {
      en: 'Classic Jordanian limestone courtyard complex housing Arabic, English, Modern Languages, History, and Sociology departments.',
      ar: 'مبنى الحجر الأردني ذو الساحة الداخلية ويضم أقسام اللغة العربية والإنجليزية واللغات الحديثة والتاريخ وعلم الاجتماع.',
    },
    position: [-11, 0, -14],
    dimensions: [8.0, 5.0, 6.6],
    accentColor: '#F43F5E',
    floors: 3,
    hours: { en: '08:00 – 18:00', ar: '08:00 – 18:00' },
    wheelchairAccessible: true,
    landmarks: [
      { en: 'Limestone Cloister Courtyard', ar: 'الساحة الحجرية المقنطرة' },
      { en: 'Jubilee Humanities Auditorium', ar: 'مدرج الآداب' },
    ],
    graphNodeId: 'n-arts',
  },
  {
    id: 'library',
    code: 'LIB-01',
    name: { en: 'Al-Hussein Bin Talal Library', ar: 'مكتبة الحسين بن طلال' },
    category: 'services',
    description: {
      en: 'Monumental central university library in the northern-central campus with U-shaped courtyard wings, skylight atrium, and digital research halls.',
      ar: 'المكتبة الجامعية المركزية الكبرى في شمال وسط الحرم وتضم أجنحة المطالعة والقاعة الرقمية.',
    },
    position: [0, 0, -16],
    dimensions: [10.4, 6.0, 8.6],
    accentColor: '#14B8A6',
    floors: 3,
    hours: { en: '08:00 – 20:00', ar: '08:00 – 20:00' },
    wheelchairAccessible: true,
    landmarks: [
      { en: 'Central Skylight Atrium', ar: 'البهو المركزي ذو القبة الزجاجية' },
      { en: 'Digital Commons (Floor 2)', ar: 'قاعة المصادر الرقمية (الطابق الثاني)' },
    ],
    graphNodeId: 'n-library',
  },
  {
    id: 'archaeology-tourism',
    code: 'ARC-112',
    name: { en: 'Archaeology, Anthropology & Tourism', ar: 'كلية الآثار والأنثروبولوجيا والسياحة والفنادق' },
    category: 'academic',
    description: {
      en: 'Northeastern heritage complex housing the Museum of Jordanian Heritage, archaeological conservation labs, and hospitality suites.',
      ar: 'مجمع التراث الأردني ويضم متحف التراث الأردني ومختبرات صيانة الآثار وأجنحة السياحة والفنادق.',
    },
    position: [11, 0, -23],
    dimensions: [8.2, 4.8, 6.4],
    accentColor: '#D97706',
    floors: 3,
    hours: { en: '08:00 – 17:30', ar: '08:00 – 17:30' },
    wheelchairAccessible: true,
    landmarks: [
      { en: 'Museum of Jordanian Heritage', ar: 'متحف التراث الأردني' },
      { en: 'Conservation & Hospitality Labs', ar: 'مختبرات الترميم والضيافة' },
    ],
    graphNodeId: 'n-archaeology',
  },
  {
    id: 'law-faculty',
    code: 'LAW-106',
    name: { en: 'Faculty of Law', ar: 'كلية القانون' },
    category: 'academic',
    description: {
      en: 'Neoclassical stone-columned academic building featuring a circular Moot Court amphitheater and specialized legal library.',
      ar: 'مبنى كلية القانون بأعمدته الحجرية وقاعة المحكمة الصورية الدائرية والمكتبة القانونية المتخصصة.',
    },
    position: [-11, 0, -3],
    dimensions: [7.6, 5.2, 5.8],
    accentColor: '#8B5CF6',
    floors: 3,
    hours: { en: '08:00 – 18:00', ar: '08:00 – 18:00' },
    wheelchairAccessible: true,
    landmarks: [
      { en: 'Moot Court Rotunda', ar: 'قاعة المحكمة الصورية' },
      { en: 'Colonnade Entrance', ar: 'المدخل ذو الأعمدة الحجرية' },
    ],
    graphNodeId: 'n-law',
  },
  {
    id: 'economics-faculty',
    code: 'ECO-104',
    name: { en: 'Faculty of Economics & Administrative Sciences', ar: 'كلية الاقتصاد والعلوم الإدارية' },
    category: 'academic',
    description: {
      en: 'Large dual-courtyard business and economics complex housing Finance, Accounting, Marketing, and the Virtual Financial Trading Lab.',
      ar: 'مجمع كلية الاقتصاد والعلوم الإدارية ويضم أقسام المالية والمحاسبة والتسويق ومختبر التداول المالي الافتراضي.',
    },
    position: [-12, 0, 7],
    dimensions: [8.8, 5.4, 6.8],
    accentColor: '#0EA5E9',
    floors: 3,
    hours: { en: '08:00 – 18:30', ar: '08:00 – 18:30' },
    wheelchairAccessible: true,
    landmarks: [
      { en: 'Virtual Financial Trading Lab', ar: 'مختبر التداول المالي' },
      { en: 'Economics Amphitheater', ar: 'مدرج كلية الاقتصاد' },
    ],
    graphNodeId: 'n-economics',
  },
  {
    id: 'english-village',
    code: 'EV-015',
    name: { en: 'English Village & Vocational College', ar: 'القرية الإنجليزية والكلية التقنية' },
    category: 'academic',
    description: {
      en: 'Distinctive cluster of octagonal garden pavilions including Hall R15 (قاعة ر 15) and communication studios.',
      ar: 'مجمع الأجنحة المثمنة والحدائق الداخلية وتضم قاعة ر 15 واستوديوهات المهارات التواصلية.',
    },
    position: [0, 0, 7],
    dimensions: [8.2, 3.8, 7.2],
    accentColor: '#EC4899',
    floors: 2,
    hours: { en: '08:00 – 17:00', ar: '08:00 – 17:00' },
    wheelchairAccessible: true,
    landmarks: [
      { en: 'Hall R15 (قاعة ر 15)', ar: 'قاعة ر 15' },
      { en: 'Octagonal Garden Courtyards', ar: 'الساحات والحدائق المثمنة' },
    ],
    graphNodeId: 'n-english-village',
  },
  {
    id: 'education-faculty',
    code: 'EDU-201',
    name: { en: 'Faculty of Education', ar: 'كلية التربية' },
    category: 'academic',
    description: {
      en: 'Central-eastern E-shaped academic complex housing Curriculum & Instruction, Educational Psychology, and Smart Teaching Studios.',
      ar: 'مجمع كلية التربية على شكل حرف E ويضم أقسام المناهج والتدريس وعلم النفس التربوي واستوديوهات التعليم الذكي.',
    },
    position: [9, 0, 1],
    dimensions: [7.8, 5.2, 6.2],
    accentColor: '#22C55E',
    floors: 3,
    hours: { en: '08:00 – 18:00', ar: '08:00 – 18:00' },
    wheelchairAccessible: true,
    landmarks: [
      { en: 'Smart Micro-Teaching Labs', ar: 'مختبرات التعليم المصغر الذكي' },
      { en: 'Central Education Quad', ar: 'ساحة كلية التربية' },
    ],
    graphNodeId: 'n-education',
  },
  {
    id: 'khwarizmi',
    code: 'KH-101',
    name: { en: 'Al-Khwarizmi Building', ar: 'مبنى الخوارزمي' },
    category: 'academic',
    description: {
      en: 'Interconnected L-shaped computing hub housing technical diploma labs, digital skills suites, and smart classrooms.',
      ar: 'مجمع مختبرات الحاسوب وقاعات الدبلوم التقني وأجنحة المهارات الرقمية والابتكار.',
    },
    position: [10, 0, -10],
    dimensions: [8.4, 5.4, 7.2],
    accentColor: '#10B981',
    floors: 3,
    hours: { en: '07:30 – 19:00', ar: '07:30 – 19:00' },
    wheelchairAccessible: true,
    landmarks: [
      { en: 'Cybersecurity & Digital Labs', ar: 'مختبرات الأمن السيبراني والمهارات الرقمية' },
      { en: 'Al-Khwarizmi Auditorium', ar: 'مدرج الخوارزمي' },
    ],
    graphNodeId: 'n-khwarizmi',
  },
  {
    id: 'it-faculty',
    code: 'IT-202',
    name: { en: 'Faculty of IT & Computer Sciences', ar: 'كلية تكنولوجيا المعلومات وعلوم الحاسوب' },
    category: 'academic',
    description: {
      en: 'Twin-wing 4-story complex with an elevated glass skybridge housing Computer Science, CIS, and Cybersecurity departments.',
      ar: 'مبنى الكلية ذو الجناحين والجسر الزجاجي المعلق ويضم أقسام علوم الحاسوب ونظم المعلومات والأمن السيبراني.',
    },
    position: [21, 0, -18],
    dimensions: [9.4, 6.8, 7.4],
    accentColor: '#38BDF8',
    floors: 4,
    hours: { en: '07:30 – 18:30', ar: '07:30 – 18:30' },
    wheelchairAccessible: true,
    landmarks: [
      { en: 'Elevated Glass Skybridge', ar: 'الجسر الزجاجي الرابط بين الجناحين' },
      { en: 'AI & Network Security Labs', ar: 'مختبرات الذكاء الاصطناعي وأمن الشبكات' },
    ],
    graphNodeId: 'n-it',
  },
  {
    id: 'medical-complex',
    code: 'MED-305',
    name: { en: 'Medical, Pharmacy & Nursing Complex', ar: 'مجمع الكليات الطبية (الطب والصيدلة والتمريض)' },
    category: 'medical',
    description: {
      en: 'Modern multi-wing health sciences campus housing the Faculties of Medicine, Pharmacy, and Nursing with clinical simulation centers.',
      ar: 'مجمع الكليات الطبية الحديث ويضم كليات الطب البشري والصيدلة والتمريض ومراكز المحاكاة السريرية المتقدمة.',
    },
    position: [26, 0, -7],
    dimensions: [10.4, 6.4, 8.8],
    accentColor: '#EF4444',
    floors: 4,
    hours: { en: '07:30 – 19:00', ar: '07:30 – 19:00' },
    wheelchairAccessible: true,
    landmarks: [
      { en: 'Clinical Simulation Hospital', ar: 'مركز المحاكاة السريرية' },
      { en: 'Pharmacy & Nursing Wings', ar: 'أجنحة الصيدلة والتمريض' },
    ],
    graphNodeId: 'n-medical',
  },
  {
    id: 'east-gate',
    code: 'GATE-E',
    name: { en: 'East Gate (Medical Campus Gate)', ar: 'البوابة الشرقية (بوابة الكليات الطبية)' },
    category: 'gate',
    description: {
      en: 'Eastern perimeter gate serving the Medical Complex, Faculty of Science, and eastern campus avenues.',
      ar: 'البوابة الشرقية للحرم الجامعي وتخدم مجمع الكليات الطبية وكلية العلوم والجادة الشرقية.',
    },
    position: [33, 0, 1],
    dimensions: [3.6, 4.0, 6.0],
    accentColor: '#F59E0B',
    floors: 1,
    hours: { en: '07:00 – 20:00', ar: '07:00 – 20:00' },
    wheelchairAccessible: true,
    landmarks: [
      { en: 'Medical Campus Approach', ar: 'مدخل الكليات الطبية' },
      { en: 'Eastern Ring Avenue', ar: 'الشارع الدائري الشرقي' },
    ],
    graphNodeId: 'n-east-gate',
  },
  {
    id: 'science-faculty',
    code: 'SCI-205',
    name: { en: 'Faculty of Science & Al-Kindi Hall', ar: 'كلية العلوم ومدرج الكندي' },
    category: 'academic',
    description: {
      en: 'Eastern academic spine housing Physics, Chemistry, Biology laboratories, and the fan-shaped Al-Kindi Auditorium.',
      ar: 'مجمع المختبرات العلمية في الجناح الشرقي ويضم أقسام الفيزياء والكيمياء والأحياء ومدرج الكندي.',
    },
    position: [21, 0, 4],
    dimensions: [9.2, 5.8, 7.6],
    accentColor: '#A855F7',
    floors: 3,
    hours: { en: '07:30 – 18:30', ar: '07:30 – 18:30' },
    wheelchairAccessible: true,
    landmarks: [
      { en: 'Al-Kindi Fan Auditorium', ar: 'مدرج الكندي للمؤتمرات' },
      { en: 'Central Science Labs', ar: 'المختبرات العلمية المركزية' },
    ],
    graphNodeId: 'n-science',
  },
  {
    id: 'mass-comm',
    code: 'COM-204',
    name: { en: 'Faculty of Mass Communication & Yarmouk FM', ar: 'كلية الإعلام وإذاعة يرموك إف إم' },
    category: 'academic',
    description: {
      en: 'Media and journalism hub featuring TV newsrooms, digital radio studios, satellite dishes, and the Yarmouk FM broadcast tower.',
      ar: 'مجمع الإعلام والصحافة ويضم استوديوهات التلفزيون والإذاعة وبرج البث الخاص بإذاعة يرموك إف إم.',
    },
    position: [11, 0, 12],
    dimensions: [7.6, 5.0, 6.0],
    accentColor: '#06B6D4',
    floors: 3,
    hours: { en: '08:00 – 18:00', ar: '08:00 – 18:00' },
    wheelchairAccessible: true,
    landmarks: [
      { en: 'Yarmouk FM 105.7 Broadcast Tower', ar: 'برج إذاعة يرموك إف إم' },
      { en: 'TV & Journalism Newsroom', ar: 'استوديو الأخبار التلفزيوني' },
    ],
    graphNodeId: 'n-mass-comm',
  },
  {
    id: 'fine-arts',
    code: 'FA-206',
    name: { en: 'Faculty of Fine Arts & Design', ar: 'كلية الفنون الجميلة والتصميم' },
    category: 'academic',
    description: {
      en: 'Architectural landmark featuring a circular rotunda exhibition gallery, north-lit painting/sculpture studios, and acoustic music halls.',
      ar: 'صرح معماري يضم قاعة المعارض الدائرية ومراسم الفنون التشكيلية والتصميم واستوديوهات الموسيقى والمسرح.',
    },
    position: [0, 0, 18],
    dimensions: [8.0, 4.8, 7.0],
    accentColor: '#EC4899',
    floors: 3,
    hours: { en: '08:00 – 18:00', ar: '08:00 – 18:00' },
    wheelchairAccessible: true,
    landmarks: [
      { en: 'Circular Exhibition Rotunda', ar: 'قاعة المعارض الدائرية' },
      { en: 'Sculpture & Design Studios', ar: 'مراسم النحت والتصميم' },
    ],
    graphNodeId: 'n-fine-arts',
  },
  {
    id: 'hijjawi',
    code: 'HJ-301',
    name: { en: 'Hijjawi Faculty for Engineering Technology', ar: 'كلية الحجاوي للهندسة التكنولوجية' },
    category: 'engineering',
    description: {
      en: 'Iconic H-shaped southwestern engineering complex with sawtooth workshop roofs, solar arrays, and robotics laboratories.',
      ar: 'المجمع الهندسي الكبير على شكل حرف H في جنوب غرب الحرم ويضم الورش الهندسية ومختبرات الحاسوب والاتصالات.',
    },
    position: [-14, 0, 18],
    dimensions: [11.2, 6.8, 8.8],
    accentColor: '#6366F1',
    floors: 4,
    hours: { en: '07:30 – 19:30', ar: '07:30 – 19:30' },
    wheelchairAccessible: true,
    landmarks: [
      { en: 'Engineering Workshops & Solar Roof', ar: 'الورش الهندسية وألواح الطاقة الشمسية' },
      { en: 'HJ-AUD1 Conference Hall', ar: 'مدرج الحجاوي للمؤتمرات' },
    ],
    graphNodeId: 'n-hijjawi',
  },
  {
    id: 'south-gate',
    code: 'GATE-S',
    name: { en: 'South Gate (Hijjawi Gate)', ar: 'البوابة الجنوبية (بوابة الحجاوي)' },
    category: 'gate',
    description: {
      en: 'Southern campus gateway providing direct pedestrian access to Hijjawi Faculty for Engineering Technology.',
      ar: 'البوابة الجنوبية للحرم الجامعي وتوفر وصولاً مباشراً لكلية الحجاوي للهندسة التكنولوجية.',
    },
    position: [-23, 0, 28],
    dimensions: [5.4, 3.6, 2.8],
    accentColor: '#F59E0B',
    floors: 1,
    hours: { en: '07:00 – 20:00', ar: '07:00 – 20:00' },
    wheelchairAccessible: true,
    landmarks: [
      { en: 'Hijjawi Engineering Approach', ar: 'مدخل كلية الحجاوي' },
      { en: 'Southern Campus Avenue', ar: 'الجادة الجنوبية' },
    ],
    graphNodeId: 'n-south-gate',
  },
  {
    id: 'sports-complex',
    code: 'PE-401',
    name: { en: 'Olympic Stadium, Pool & Physical Education', ar: 'الملعب الأولمبي والمسبح وكلية التربية الرياضية' },
    category: 'sports',
    description: {
      en: 'Southeastern athletics complex featuring the oval stadium track, football pitch, and indoor heated Olympic swimming pool.',
      ar: 'المجمع الرياضي في جنوب شرق الحرم ويضم الملعب الأولمبي ومضمار الجري والمسبح الأولمبي المغلق.',
    },
    position: [20, 0, 22],
    dimensions: [13.6, 4.4, 9.6],
    accentColor: '#06B6D4',
    floors: 2,
    hours: { en: '07:00 – 21:00', ar: '07:00 – 21:00' },
    wheelchairAccessible: true,
    landmarks: [
      { en: 'Olympic Track & Football Stadium', ar: 'الملعب الأولمبي ومضمار ألعاب القوى' },
      { en: 'Heated Olympic Swimming Pool', ar: 'المسبح الأولمبي المغلق' },
    ],
    graphNodeId: 'n-sports',
  },
];

export const CLASSROOMS: Classroom[] = [
  {
    id: 'cr-r15',
    code: 'R-15',
    buildingId: 'english-village',
    floor: 1,
    capacity: 45,
    type: 'lecture',
    status: 'available',
    nextSession: { en: 'Communication Skills (13:00)', ar: 'مهارات التواصل المهني (13:00)' },
    equipment: [
      { en: 'Smart Interactive Board', ar: 'سبورة ذكية تفاعلية' },
      { en: 'Wireless Presentation Cast', ar: 'عرض لاسلكي' },
    ],
  },
  {
    id: 'cr-ev-204',
    code: 'EV-204',
    buildingId: 'english-village',
    floor: 2,
    capacity: 32,
    type: 'lab',
    status: 'available',
    nextSession: { en: 'Applied English Dialogue Studio', ar: 'استوديو المحادثة الإنجليزية التطبيقية' },
    equipment: [
      { en: 'Audio-Visual Language Pods', ar: 'مقصورات لغوية سمعية بصرية' },
      { en: 'Acoustic Isolation', ar: 'عزل صوتي كامل' },
    ],
  },
  {
    id: 'cr-kh-108',
    code: 'KH-108',
    buildingId: 'khwarizmi',
    floor: 1,
    capacity: 60,
    type: 'lecture',
    status: 'available',
    nextSession: { en: 'Teamwork & Ethics VTC105 (11:30)', ar: 'العمل الجماعي وأخلاقيات العمل VTC105 (11:30)' },
    equipment: [
      { en: '4K Laser Projector', ar: 'جهاز عرض ليزر 4K' },
      { en: 'Step-Free Entrance', ar: 'مدخل ميسر بدون درجات' },
    ],
  },
  {
    id: 'cr-kh-lab3',
    code: 'KH-L3',
    buildingId: 'khwarizmi',
    floor: 2,
    capacity: 36,
    type: 'lab',
    status: 'available',
    nextSession: { en: 'Digital Skills 102 (14:00)', ar: 'مهارات رقمية أساسية 102 (14:00)' },
    equipment: [
      { en: '36 Core i7 Workstations', ar: '36 جهاز حاسوب Core i7' },
      { en: 'Gigabit Fiber LAN', ar: 'شبكة ألياف ضوئية فائقة السرعة' },
    ],
  },
  {
    id: 'cr-kh-301',
    code: 'KH-301',
    buildingId: 'khwarizmi',
    floor: 3,
    capacity: 30,
    type: 'lab',
    status: 'occupied',
    nextSession: { en: 'BTEC Cyber Defense Lab (Ends 13:15)', ar: 'مختبر الدفاع السيبراني BTEC (ينتهي 13:15)' },
    equipment: [
      { en: 'Kali & Security Onion Sandbox', ar: 'بيئة اختبار اختراق ودفاع سيبراني' },
      { en: 'Dual Monitors', ar: 'شاشات مزدوجة' },
    ],
  },
  {
    id: 'cr-it-102',
    code: 'IT-102',
    buildingId: 'it-faculty',
    floor: 1,
    capacity: 85,
    type: 'auditorium',
    status: 'available',
    nextSession: { en: 'Algorithms & Data Structures', ar: 'الخوارزميات وهياكل البيانات' },
    equipment: [
      { en: 'Tiered Lecture Hall', ar: 'مدرج محاضرات متدرج' },
      { en: 'Dual Laser Projectors', ar: 'جهازا عرض ليزر' },
    ],
  },
  {
    id: 'cr-it-205',
    code: 'IT-205',
    buildingId: 'it-faculty',
    floor: 2,
    capacity: 40,
    type: 'lab',
    status: 'available',
    nextSession: { en: 'AI & Deep Learning Studio', ar: 'مختبر الذكاء الاصطناعي والتعلم العميق' },
    equipment: [
      { en: 'NVIDIA RTX GPU Cluster', ar: 'محطات عمل مزودة ببطاقات NVIDIA RTX' },
      { en: 'Skybridge East Access', ar: 'مدخل الجسر الزجاجي الشرقي' },
    ],
  },
  {
    id: 'cr-it-304',
    code: 'IT-304',
    buildingId: 'it-faculty',
    floor: 3,
    capacity: 40,
    type: 'lab',
    status: 'occupied',
    nextSession: { en: 'Network Security Lab (Ends 12:30)', ar: 'مختبر أمن الشبكات (ينتهي 12:30)' },
    equipment: [
      { en: 'Cisco Rack & Virtual Sandbox', ar: 'خوادم سيسكو وبيئة محاكاة افتراضية' },
      { en: 'Dual 4K Projectors', ar: 'جهازا عرض 4K' },
    ],
  },
  {
    id: 'cr-it-401',
    code: 'IT-401',
    buildingId: 'it-faculty',
    floor: 4,
    capacity: 28,
    type: 'lecture',
    status: 'reserved',
    nextSession: { en: 'M.Sc. Thesis Defense Seminar', ar: 'مناقشة رسائل الماجستير' },
    equipment: [
      { en: 'Video Conferencing Suite', ar: 'نظام مؤتمرات مرئية' },
      { en: 'Smart Board', ar: 'سبورة ذكية' },
    ],
  },
  {
    id: 'cr-hj-kindi',
    code: 'HJ-AUD1',
    buildingId: 'hijjawi',
    floor: 1,
    capacity: 220,
    type: 'auditorium',
    status: 'reserved',
    nextSession: { en: 'Graduation Projects Expo (15:00)', ar: 'معرض مشاريع التخرج (15:00)' },
    equipment: [
      { en: 'Dolby Acoustic Array', ar: 'نظام صوتي محيطي' },
      { en: 'Live Streaming Rig', ar: 'نظام بث مباشر' },
    ],
  },
  {
    id: 'cr-hj-210',
    code: 'HJ-210',
    buildingId: 'hijjawi',
    floor: 2,
    capacity: 35,
    type: 'lab',
    status: 'available',
    nextSession: { en: 'Embedded Systems & Robotics Lab', ar: 'مختبر الأنظمة المدمجة والروبوتات' },
    equipment: [
      { en: 'FPGA & Oscilloscope Benches', ar: 'طاولات قياس إلكتروني و FPGA' },
      { en: '3D Prototyping Printers', ar: 'طابعات ثلاثية الأبعاد' },
    ],
  },
  {
    id: 'cr-hj-312',
    code: 'HJ-312',
    buildingId: 'hijjawi',
    floor: 3,
    capacity: 48,
    type: 'lecture',
    status: 'occupied',
    nextSession: { en: 'Telecommunications Engineering', ar: 'هندسة الاتصالات الرقمية' },
    equipment: [
      { en: 'Smart Podium', ar: 'منصة محاضر ذكية' },
      { en: 'Elevator Access', ar: 'وصول عبر المصعد' },
    ],
  },
  {
    id: 'cr-lib-101',
    code: 'LIB-101',
    buildingId: 'library',
    floor: 1,
    capacity: 120,
    type: 'lecture',
    status: 'available',
    nextSession: { en: 'Main Periodicals & Reference Hall', ar: 'قاعة الدوريات والمراجع الرئيسية' },
    equipment: [
      { en: 'RFID Self-Checkout Kiosks', ar: 'أجهزة إعارة ذاتية ذكية' },
      { en: 'Quiet Reading Desks', ar: 'مقاعد مطالعة هادئة' },
    ],
  },
  {
    id: 'cr-lib-pod2',
    code: 'LIB-P2',
    buildingId: 'library',
    floor: 2,
    capacity: 12,
    type: 'lab',
    status: 'available',
    nextSession: { en: 'Open Study Pod Booking', ar: 'متاح لحجز مجموعات الدراسة' },
    equipment: [
      { en: 'Collaborative Glass Whiteboard', ar: 'لوح زجاجي للعصف الذهني' },
      { en: 'USB-C Power Docks', ar: 'منافذ شحن سريعة' },
    ],
  },
  {
    id: 'cr-lib-303',
    code: 'LIB-303',
    buildingId: 'library',
    floor: 3,
    capacity: 50,
    type: 'lab',
    status: 'available',
    nextSession: { en: 'IEEE & Postgraduate Research Hall', ar: 'قاعة أبحاث الدراسات العليا و IEEE' },
    equipment: [
      { en: 'Academic Database Terminals', ar: 'محطات قواعد البيانات العالمية' },
      { en: 'Skylight Atrium View', ar: 'إطلالة على القبة الزجاجية' },
    ],
  },
  {
    id: 'cr-med-101',
    code: 'MED-SIM1',
    buildingId: 'medical-complex',
    floor: 1,
    capacity: 40,
    type: 'lab',
    status: 'available',
    nextSession: { en: 'Clinical Skills & OSCE Simulation', ar: 'مختبر المهارات السريرية والمحاكاة' },
    equipment: [
      { en: 'High-Fidelity Patient Simulators', ar: 'أجهزة محاكاة مرضى متقدمة' },
      { en: 'Clinical Observation Glass', ar: 'غرفة مراقبة سريرية' },
    ],
  },
  {
    id: 'cr-med-204',
    code: 'PHR-204',
    buildingId: 'medical-complex',
    floor: 2,
    capacity: 36,
    type: 'lab',
    status: 'occupied',
    nextSession: { en: 'Pharmaceutics & Compounding Lab', ar: 'مختبر الصيدلانيات والتركيب الدوائي' },
    equipment: [
      { en: 'Fume Hoods & Analytical Balances', ar: 'خزائن سحب وموازين تحليلية' },
      { en: 'Safety Shower', ar: 'تجهيزات سلامة مخبرية' },
    ],
  },
  {
    id: 'cr-eco-105',
    code: 'ECO-TRD',
    buildingId: 'economics-faculty',
    floor: 1,
    capacity: 42,
    type: 'lab',
    status: 'available',
    nextSession: { en: 'Amman Stock Exchange Simulation', ar: 'محاكاة التداول في بورصة عمّان' },
    equipment: [
      { en: 'Live Market Ticker Wall', ar: 'شاشة مؤشرات مالية حية' },
      { en: 'Bloomberg / Financial Terminals', ar: 'محطات تحليل مالي' },
    ],
  },
  {
    id: 'cr-law-101',
    code: 'LAW-MC1',
    buildingId: 'law-faculty',
    floor: 1,
    capacity: 90,
    type: 'auditorium',
    status: 'available',
    nextSession: { en: 'Moot Court Practice Session', ar: 'جلسة تدريبية في المحكمة الصورية' },
    equipment: [
      { en: 'Bench, Bar & Jury Layout', ar: 'تصميم قاعة محكمة متكاملة' },
      { en: 'Recording & PA System', ar: 'نظام تسجيل وصوتيات' },
    ],
  },
  {
    id: 'cr-com-102',
    code: 'COM-TV1',
    buildingId: 'mass-comm',
    floor: 1,
    capacity: 30,
    type: 'lab',
    status: 'reserved',
    nextSession: { en: 'Yarmouk FM & TV Live Broadcast', ar: 'البث المباشر لإذاعة يرموك إف إم' },
    equipment: [
      { en: '4K Broadcast Cameras & Green Screen', ar: 'كاميرات بث 4K واستوديو كروما' },
      { en: 'Digital Mixing Console', ar: 'وحدة هندسة صوت رقمية' },
    ],
  },
];

export const EVENTS: CampusEvent[] = [
  {
    id: 'ev-cyber-summit',
    title: {
      en: 'Yarmouk Cybersecurity & AI Hackathon 2026',
      ar: 'هاكاثون اليرموك للأمن السيبراني والذكاء الاصطناعي 2026',
    },
    category: 'tech',
    date: '2026-12-03',
    time: '10:00 – 16:00',
    buildingId: 'hijjawi',
    hall: { en: 'Hijjawi Conference Auditorium (HJ-AUD1)', ar: 'مدرج الحجاوي للمؤتمرات (HJ-AUD1)' },
    organizer: { en: 'Faculty of IT & Hijjawi IEEE Branch', ar: 'كلية تكنولوجيا المعلومات وفرع IEEE الحجاوي' },
    seatsRemaining: 42,
  },
  {
    id: 'ev-jubilee-showcase',
    title: {
      en: 'Golden Jubilee Innovation & Startup Exhibition',
      ar: 'معرض اليوبيل الذهبي للابتكار والمشاريع الريادية',
    },
    category: 'academic',
    date: '2026-12-08',
    time: '11:00 – 15:00',
    buildingId: 'student-affairs',
    hall: { en: 'Clock Tower & Presidency Plaza', ar: 'ساحة برج الساعة ورئاسة الجامعة' },
    organizer: { en: 'Deanship of Student Affairs', ar: 'عمادة شؤون الطلبة' },
    seatsRemaining: 120,
  },
  {
    id: 'ev-swim-open',
    title: {
      en: 'Inter-Faculty Olympic Swimming Championship',
      ar: 'بطولة السباحة الأولمبية بين كليات الجامعة',
    },
    category: 'sports',
    date: '2026-12-12',
    time: '13:30 – 17:00',
    buildingId: 'sports-complex',
    hall: { en: 'Yarmouk Olympic Pool & Stadium', ar: 'المسبح الأولمبي - كلية التربية الرياضية' },
    organizer: { en: 'Faculty of Physical Education', ar: 'كلية التربية الرياضية' },
    seatsRemaining: 85,
  },
];

export const SERVICES: CampusService[] = [
  {
    id: 'srv-admissions',
    title: { en: 'Admissions, Registration & Scholarships', ar: 'القبول والتسجيل والمكارم الملكية' },
    category: 'admissions',
    description: {
      en: 'Course add/drop support, official transcripts, and Royal Makruma scholarship verification.',
      ar: 'دعم السحب والإضافة، كشوف العلامات الرسمية، وتدقيق معاملات المكرمة الملكية والمنح.',
    },
    buildingId: 'student-affairs',
    hours: { en: 'Sun–Thu • 08:00 – 15:30', ar: 'الأحد–الخميس • 08:00 – 15:30' },
    status: 'open',
    portalUrl: 'https://sis.yu.edu.jo',
  },
  {
    id: 'srv-library',
    title: { en: 'Digital Research Commons & Study Pods', ar: 'المكتبة الرقمية وغرف الدراسة' },
    category: 'library',
    description: {
      en: 'IEEE Xplore, ACM Digital Library access, textbook borrowing, and quiet study room reservations.',
      ar: 'الوصول إلى قواعد IEEE و ACM، استعارة المراجع، وحجز غرف المطالعة الفردية والجماعية.',
    },
    buildingId: 'library',
    hours: { en: 'Sun–Thu • 08:00 – 20:00', ar: 'الأحد–الخميس • 08:00 – 20:00' },
    status: 'open',
    portalUrl: 'https://library.yu.edu.jo',
  },
  {
    id: 'srv-it-helpdesk',
    title: { en: 'Campus Wi-Fi, Microsoft 365 & Lab Accounts', ar: 'الواي فاي الجامعي وحسابات مايكروسوفت 365' },
    category: 'it',
    description: {
      en: 'Eduroam wireless onboarding, university email activation, and lab workstation credential resets.',
      ar: 'تفعيل شبكة Eduroam اللاسلكية، البريد الجامعي، وإعادة تعيين كلمات مرور المختبرات.',
    },
    buildingId: 'khwarizmi',
    hours: { en: 'Sun–Thu • 08:00 – 16:00', ar: 'الأحد–الخميس • 08:00 – 16:00' },
    status: 'open',
    portalUrl: 'https://elearning.yu.edu.jo',
  },
  {
    id: 'srv-olympic-pool',
    title: { en: 'Olympic Pool & Fitness Membership', ar: 'اشتراك المسبح الأولمبي والصالة الرياضية' },
    category: 'wellness',
    description: {
      en: 'Semester student subscriptions for the heated Olympic swimming pool and indoor fitness facilities.',
      ar: 'الاشتراكات الفصلية للطلبة في المسبح الأولمبي المغلق والمرافق الرياضية.',
    },
    buildingId: 'sports-complex',
    hours: { en: 'Sat–Thu • 08:00 – 20:00', ar: 'السبت–الخميس • 08:00 – 20:00' },
    status: 'open',
    portalUrl: '/map?target=sports-complex',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'navigation',
    question: {
      en: 'How do I reach Hall R15 (قاعة ر 15) from the Main West Gate?',
      ar: 'كيف أصل إلى قاعة ر 15 في القرية الإنجليزية من البوابة الغربية الرئيسية؟',
    },
    answer: {
      en: 'Enter via Main West Gate on University Street, walk east past the Clock Tower Plaza down the central Palm Boulevard straight into the English Village pavilions (~4 minutes).',
      ar: 'ادخل من البوابة الغربية الرئيسية على شارع الجامعة، واتجه شرقاً مروراً بساحة برج الساعة عبر جادة النخيل الرئيسية مباشرة إلى أجنحة القرية الإنجليزية (حوالي 4 دقائق).',
    },
    relatedBuildingId: 'english-village',
  },
  {
    id: 'faq-2',
    category: 'accessibility',
    question: {
      en: 'Does the 3D Navigator support wheelchair-accessible step-free routes?',
      ar: 'هل يدعم نظام الملاحة مسارات ميسّرة بدون درجات لمستخدمي الكراسي المتحركة؟',
    },
    answer: {
      en: 'Yes. Toggle the "Step-Free / مسار ميسّر" switch in the 3D Map HUD to restrict A* pathfinding exclusively to ramped sidewalks and elevator-equipped entrances.',
      ar: 'نعم. قم بتفعيل خيار "مسار ميسّر" في لوحة الخريطة لحصر خوارزمية التوجيه في الممرات المزودة بمنحدرات ومداخل المصاعد فقط.',
    },
    relatedBuildingId: 'khwarizmi',
  },
  {
    id: 'faq-3',
    category: 'facilities',
    question: {
      en: 'Where can I register for the Yarmouk Olympic Swimming Pool?',
      ar: 'أين يمكنني التسجيل في اشتراك المسبح الأولمبي بجامعة اليرموك؟',
    },
    answer: {
      en: 'Visit the registration desk at the Faculty of Physical Education & Olympic Pool complex (PE-401) in the southeastern sports zone with your active student ID.',
      ar: 'توجّه إلى مكتب التسجيل في كلية التربية الرياضية والمسبح الأولمبي (PE-401) في الجهة الجنوبية الشرقية مصطحباً الهوية الجامعية سارية المفعول.',
    },
    relatedBuildingId: 'sports-complex',
  },
  {
    id: 'faq-4',
    category: 'academic',
    question: {
      en: 'Where are the Cybersecurity & Digital Skills labs located?',
      ar: 'أين تقع مختبرات الأمن السيبراني والمهارات الرقمية؟',
    },
    answer: {
      en: 'Technical diploma labs (Digital Skills 102) are located on Floor 2 of Al-Khwarizmi Building (KH-101), while advanced network security labs are in the Faculty of IT (IT-202).',
      ar: 'تقع مختبرات الدبلوم التقني (مهارات رقمية 102) في الطابق الثاني من مبنى الخوارزمي (KH-101)، بينما تقع مختبرات أمن الشبكات المتقدمة في كلية تكنولوجيا المعلومات (IT-202).',
    },
    relatedBuildingId: 'khwarizmi',
  },
];

// Graph nodes matching actual paved walkways & intersections across all 22 buildings & gates
export const CAMPUS_NODES: Record<string, GraphNode> = {
  'n-west-gate': { id: 'n-west-gate', position: [-32, 0.2, 2], buildingId: 'west-gate' },
  'n-clock-plaza': { id: 'n-clock-plaza', position: [-23, 0.2, 2] },
  'n-student-affairs': { id: 'n-student-affairs', position: [-20, 0.2, -9], buildingId: 'student-affairs' },
  'n-mosque': { id: 'n-mosque', position: [-21, 0.2, -23], buildingId: 'university-mosque' },
  'n-sharia': { id: 'n-sharia', position: [-12, 0.2, -24], buildingId: 'sharia-faculty' },
  'n-north-gate': { id: 'n-north-gate', position: [-2, 0.2, -29], buildingId: 'north-gate' },
  'n-arts': { id: 'n-arts', position: [-11, 0.2, -14], buildingId: 'arts-faculty' },
  'n-library': { id: 'n-library', position: [0, 0.2, -16], buildingId: 'library' },
  'n-archaeology': { id: 'n-archaeology', position: [11, 0.2, -23], buildingId: 'archaeology-tourism' },
  'n-law': { id: 'n-law', position: [-11, 0.2, -3], buildingId: 'law-faculty' },
  'n-economics': { id: 'n-economics', position: [-12, 0.2, 7], buildingId: 'economics-faculty' },
  'n-central-hub': { id: 'n-central-hub', position: [-3, 0.2, 2] },
  'n-english-village': { id: 'n-english-village', position: [0, 0.2, 7], buildingId: 'english-village' },
  'n-education': { id: 'n-education', position: [9, 0.2, 1], buildingId: 'education-faculty' },
  'n-khwarizmi': { id: 'n-khwarizmi', position: [10, 0.2, -10], buildingId: 'khwarizmi' },
  'n-it': { id: 'n-it', position: [21, 0.2, -18], buildingId: 'it-faculty' },
  'n-medical': { id: 'n-medical', position: [26, 0.2, -7], buildingId: 'medical-complex' },
  'n-east-gate': { id: 'n-east-gate', position: [33, 0.2, 1], buildingId: 'east-gate' },
  'n-science': { id: 'n-science', position: [21, 0.2, 4], buildingId: 'science-faculty' },
  'n-mass-comm': { id: 'n-mass-comm', position: [11, 0.2, 12], buildingId: 'mass-comm' },
  'n-fine-arts': { id: 'n-fine-arts', position: [0, 0.2, 18], buildingId: 'fine-arts' },
  'n-hijjawi': { id: 'n-hijjawi', position: [-14, 0.2, 18], buildingId: 'hijjawi' },
  'n-south-gate': { id: 'n-south-gate', position: [-23, 0.2, 28], buildingId: 'south-gate' },
  'n-sports': { id: 'n-sports', position: [20, 0.2, 22], buildingId: 'sports-complex' },
};

export const CAMPUS_EDGES: GraphEdge[] = [
  {
    from: 'n-west-gate',
    to: 'n-clock-plaza',
    distance: 90,
    accessible: true,
    instruction: {
      en: 'Enter through Main West Gate onto the Yarmouk Clock Tower Plaza.',
      ar: 'ادخل من البوابة الغربية الرئيسية باتجاه ساحة برج الساعة.',
    },
  },
  {
    from: 'n-clock-plaza',
    to: 'n-student-affairs',
    distance: 115,
    accessible: true,
    instruction: {
      en: 'Turn north from the Clock Tower Plaza toward Presidency & Student Affairs.',
      ar: 'انعطف شمالاً من ساحة برج الساعة نحو مبنى رئاسة الجامعة وشؤون الطلبة.',
    },
  },
  {
    from: 'n-student-affairs',
    to: 'n-mosque',
    distance: 140,
    accessible: true,
    instruction: {
      en: 'Continue north along the shaded stone colonnade to Yarmouk University Mosque.',
      ar: 'تابع السير شمالاً بمحاذاة الرواق الحجري وصولاً إلى مسجد جامعة اليرموك.',
    },
  },
  {
    from: 'n-mosque',
    to: 'n-sharia',
    distance: 90,
    accessible: true,
    instruction: {
      en: 'Walk east past the mosque courtyard to the Faculty of Sharia.',
      ar: 'اتجه شرقاً بمحاذاة ساحة المسجد وصولاً إلى كلية الشريعة.',
    },
  },
  {
    from: 'n-sharia',
    to: 'n-north-gate',
    distance: 110,
    accessible: true,
    instruction: {
      en: 'Walk northeast along the northern promenade to the North Gate.',
      ar: 'اتجه شمال شرق عبر الممشى الشمالي وصولاً إلى البوابة الشمالية.',
    },
  },
  {
    from: 'n-north-gate',
    to: 'n-library',
    distance: 130,
    accessible: true,
    instruction: {
      en: 'Head south from the North Gate directly to Al-Hussein Bin Talal Library.',
      ar: 'اتجه جنوباً من البوابة الشمالية مباشرة إلى مكتبة الحسين بن طلال.',
    },
  },
  {
    from: 'n-north-gate',
    to: 'n-archaeology',
    distance: 145,
    accessible: true,
    instruction: {
      en: 'Walk southeast from North Gate to Archaeology, Anthropology & Tourism.',
      ar: 'اتجه جنوب شرق من البوابة الشمالية نحو كلية الآثار والأنثروبولوجيا والسياحة.',
    },
  },
  {
    from: 'n-student-affairs',
    to: 'n-arts',
    distance: 105,
    accessible: true,
    instruction: {
      en: 'Walk east across the humanities courtyard to the Faculty of Arts.',
      ar: 'اعبر الساحة شرقاً باتجاه كلية الآداب واللغات.',
    },
  },
  {
    from: 'n-arts',
    to: 'n-sharia',
    distance: 100,
    accessible: true,
    instruction: {
      en: 'Head north through the stone cloister walkway to the Faculty of Sharia.',
      ar: 'اتجه شمالاً عبر الممر الحجري نحو كلية الشريعة.',
    },
  },
  {
    from: 'n-arts',
    to: 'n-library',
    distance: 110,
    accessible: true,
    instruction: {
      en: 'Walk east across the northern academic terrace to Al-Hussein Bin Talal Library.',
      ar: 'اعبر الساحة الشمالية شرقاً باتجاه مكتبة الحسين بن طلال.',
    },
  },
  {
    from: 'n-clock-plaza',
    to: 'n-law',
    distance: 130,
    accessible: true,
    instruction: {
      en: 'Head northeast from Clock Tower Plaza to the Faculty of Law.',
      ar: 'اتجه شمال شرق من ساحة برج الساعة نحو كلية القانون.',
    },
  },
  {
    from: 'n-law',
    to: 'n-arts',
    distance: 110,
    accessible: true,
    instruction: {
      en: 'Continue north past the Law colonnade to the Faculty of Arts.',
      ar: 'تابع السير شمالاً بمحاذاة كلية القانون نحو كلية الآداب.',
    },
  },
  {
    from: 'n-law',
    to: 'n-central-hub',
    distance: 95,
    accessible: true,
    instruction: {
      en: 'Walk southeast from the Faculty of Law to the central Palm Boulevard hub.',
      ar: 'اتجه جنوب شرق من كلية القانون إلى تقاطع جادة النخيل المركزي.',
    },
  },
  {
    from: 'n-clock-plaza',
    to: 'n-central-hub',
    distance: 200,
    accessible: true,
    instruction: {
      en: 'Walk east straight down the central Palm Boulevard to the heart of campus.',
      ar: 'سر شرقاً عبر جادة النخيل الرئيسية نحو قلب الحرم الجامعي.',
    },
  },
  {
    from: 'n-clock-plaza',
    to: 'n-economics',
    distance: 120,
    accessible: true,
    instruction: {
      en: 'Turn southeast from Clock Tower Plaza to the Faculty of Economics.',
      ar: 'انعطف جنوب شرق من ساحة برج الساعة نحو كلية الاقتصاد والعلوم الإدارية.',
    },
  },
  {
    from: 'n-economics',
    to: 'n-english-village',
    distance: 120,
    accessible: true,
    instruction: {
      en: 'Walk east along the southern boulevard to the English Village (Hall R15).',
      ar: 'سر شرقاً نحو أجنحة وحدائق القرية الإنجليزية (قاعة ر 15).',
    },
  },
  {
    from: 'n-economics',
    to: 'n-hijjawi',
    distance: 115,
    accessible: true,
    instruction: {
      en: 'Head south past the Economics quad to Hijjawi Faculty for Engineering.',
      ar: 'اتجه جنوباً بمحاذاة كلية الاقتصاد وصولاً إلى كلية الحجاوي للهندسة.',
    },
  },
  {
    from: 'n-central-hub',
    to: 'n-library',
    distance: 180,
    accessible: true,
    instruction: {
      en: 'Turn north up the ceremonial promenade to Al-Hussein Bin Talal Library.',
      ar: 'اتجه شمالاً عبر الممر المركزي وصولاً إلى مكتبة الحسين بن طلال.',
    },
  },
  {
    from: 'n-central-hub',
    to: 'n-english-village',
    distance: 60,
    accessible: true,
    instruction: {
      en: 'Head southeast into the landscaped garden walkways of the English Village (Hall R15).',
      ar: 'اتجه جنوب شرق إلى ممرات وحدائق القرية الإنجليزية (قاعة ر 15).',
    },
  },
  {
    from: 'n-central-hub',
    to: 'n-education',
    distance: 120,
    accessible: true,
    instruction: {
      en: 'Continue east along the academic promenade to the Faculty of Education.',
      ar: 'تابع السير شرقاً نحو كلية التربية.',
    },
  },
  {
    from: 'n-library',
    to: 'n-khwarizmi',
    distance: 115,
    accessible: true,
    instruction: {
      en: 'Follow the eastern library walkway southeast to Al-Khwarizmi Building.',
      ar: 'اسلك الممر الشرقي للمكتبة جنوب شرق باتجاه مبنى الخوارزمي.',
    },
  },
  {
    from: 'n-library',
    to: 'n-archaeology',
    distance: 130,
    accessible: true,
    instruction: {
      en: 'Walk northeast past the Library plaza to Archaeology & Tourism.',
      ar: 'سر شمال شرق بمحاذاة المكتبة نحو كلية الآثار والسياحة.',
    },
  },
  {
    from: 'n-archaeology',
    to: 'n-it',
    distance: 115,
    accessible: true,
    instruction: {
      en: 'Continue southeast along the northern tech avenue to the Faculty of IT.',
      ar: 'تابع السير جنوب شرق نحو كلية تكنولوجيا المعلومات وعلوم الحاسوب.',
    },
  },
  {
    from: 'n-education',
    to: 'n-khwarizmi',
    distance: 110,
    accessible: true,
    instruction: {
      en: 'Walk north from the Faculty of Education to Al-Khwarizmi Building.',
      ar: 'اتجه شمالاً من كلية التربية وصولاً إلى مبنى الخوارزمي.',
    },
  },
  {
    from: 'n-khwarizmi',
    to: 'n-it',
    distance: 135,
    accessible: true,
    instruction: {
      en: 'Continue northeast past the courtyard to the Faculty of IT & Computer Sciences.',
      ar: 'تابع السير شمال شرق بمحاذاة الساحة نحو كلية تكنولوجيا المعلومات وعلوم الحاسوب.',
    },
  },
  {
    from: 'n-it',
    to: 'n-medical',
    distance: 120,
    accessible: true,
    instruction: {
      en: 'Walk southeast from the Faculty of IT to the Medical, Pharmacy & Nursing Complex.',
      ar: 'اتجه جنوب شرق من كلية تكنولوجيا المعلومات نحو مجمع الكليات الطبية.',
    },
  },
  {
    from: 'n-medical',
    to: 'n-east-gate',
    distance: 105,
    accessible: true,
    instruction: {
      en: 'Head southeast along the medical boulevard to the East Gate.',
      ar: 'اتجه جنوب شرق عبر الجادة الطبية وصولاً إلى البوابة الشرقية.',
    },
  },
  {
    from: 'n-education',
    to: 'n-science',
    distance: 125,
    accessible: true,
    instruction: {
      en: 'Walk east across the academic spine to the Faculty of Science & Al-Kindi Hall.',
      ar: 'اتجه شرقاً نحو كلية العلوم ومدرج الكندي.',
    },
  },
  {
    from: 'n-science',
    to: 'n-medical',
    distance: 120,
    accessible: true,
    instruction: {
      en: 'Head northeast along the eastern science avenue to the Medical Complex.',
      ar: 'اتجه شمال شرق عبر الجادة الشرقية نحو مجمع الكليات الطبية.',
    },
  },
  {
    from: 'n-science',
    to: 'n-east-gate',
    distance: 125,
    accessible: true,
    instruction: {
      en: 'Walk east from the Faculty of Science directly to the East Gate.',
      ar: 'اتجه شرقاً من كلية العلوم مباشرة إلى البوابة الشرقية.',
    },
  },
  {
    from: 'n-english-village',
    to: 'n-mass-comm',
    distance: 120,
    accessible: true,
    instruction: {
      en: 'Walk southeast from the English Village to the Faculty of Mass Communication.',
      ar: 'اتجه جنوب شرق من القرية الإنجليزية نحو كلية الإعلام وإذاعة يرموك إف إم.',
    },
  },
  {
    from: 'n-mass-comm',
    to: 'n-science',
    distance: 130,
    accessible: true,
    instruction: {
      en: 'Head northeast past the media studios to the Faculty of Science.',
      ar: 'اتجه شمال شرق بمحاذاة استوديوهات الإعلام نحو كلية العلوم.',
    },
  },
  {
    from: 'n-english-village',
    to: 'n-fine-arts',
    distance: 110,
    accessible: true,
    instruction: {
      en: 'Walk south along the cultural avenue to the Faculty of Fine Arts.',
      ar: 'اتجه جنوباً عبر الجادة الثقافية نحو كلية الفنون الجميلة.',
    },
  },
  {
    from: 'n-fine-arts',
    to: 'n-mass-comm',
    distance: 125,
    accessible: true,
    instruction: {
      en: 'Head northeast from Fine Arts Rotunda to the Faculty of Mass Communication.',
      ar: 'اتجه شمال شرق من قاعة الفنون الجميلة نحو كلية الإعلام.',
    },
  },
  {
    from: 'n-hijjawi',
    to: 'n-fine-arts',
    distance: 140,
    accessible: true,
    instruction: {
      en: 'Walk east along the southern academic promenade to the Faculty of Fine Arts.',
      ar: 'اتجه شرقاً عبر الممشى الجنوبي نحو كلية الفنون الجميلة.',
    },
  },
  {
    from: 'n-hijjawi',
    to: 'n-south-gate',
    distance: 135,
    accessible: true,
    instruction: {
      en: 'Walk southwest past the engineering workshops to the South Gate.',
      ar: 'سر جنوب غرب بمحاذاة الورش الهندسية وصولاً إلى البوابة الجنوبية.',
    },
  },
  {
    from: 'n-science',
    to: 'n-sports',
    distance: 180,
    accessible: true,
    instruction: {
      en: 'Continue south down the eastern athletics avenue to the Olympic Stadium & Pool.',
      ar: 'تابع السير جنوباً عبر الجادة الشرقية إلى الملعب الأولمبي والمسبح.',
    },
  },
  {
    from: 'n-mass-comm',
    to: 'n-sports',
    distance: 135,
    accessible: true,
    instruction: {
      en: 'Head southeast from Mass Communication to the Olympic Stadium & Physical Education Complex.',
      ar: 'اتجه جنوب شرق من كلية الإعلام وصولاً إلى الملعب الأولمبي وكلية التربية الرياضية.',
    },
  },
  {
    from: 'n-fine-arts',
    to: 'n-sports',
    distance: 205,
    accessible: true,
    instruction: {
      en: 'Follow the southern sports walkway east to the Olympic Stadium & Pool.',
      ar: 'اسلك الممر الرياضي الجنوبي شرقاً نحو الملعب الأولمبي والمسبح.',
    },
  },
];

/**
 * Maps real-world GPS coordinates (Latitude, Longitude) on Yarmouk University campus (Irbid, Jordan)
 * to our 3D spatial campus coordinates [x, 0, z] and identifies the nearest campus building/gate.
 */
export function mapGpsToCampusCoordinates(lat: number, lng: number): {
  position: [number, number, number];
  nearestBuilding: Building;
  onCampus: boolean;
  distanceToNearestMeters: number;
} {
  // Yarmouk University Irbid real-world bounding box:
  // West (Shafiq Irshidat St.): lng ~ 35.8512 | East: lng ~ 35.8602
  // North (Al-Quds St.): lat ~ 32.5414 | South (Hijjawi / Stadium): lat ~ 32.5338
  const minLng = 35.8512;
  const maxLng = 35.8602;
  const minLat = 32.5338;
  const maxLat = 32.5414;

  const onCampus =
    lat >= minLat - 0.004 &&
    lat <= maxLat + 0.004 &&
    lng >= minLng - 0.004 &&
    lng <= maxLng + 0.004;

  const normX = Math.max(0, Math.min(1, (lng - minLng) / (maxLng - minLng)));
  const normZ = Math.max(0, Math.min(1, (maxLat - lat) / (maxLat - minLat)));

  const x = onCampus ? Number((-32 + normX * 65).toFixed(2)) : -32;
  const z = onCampus ? Number((-29 + normZ * 57).toFixed(2)) : 2;

  let nearestBuilding = BUILDINGS[0];
  let bestDist = Infinity;

  for (const b of BUILDINGS) {
    const d = Math.hypot(b.position[0] - x, b.position[2] - z);
    if (d < bestDist) {
      bestDist = d;
      nearestBuilding = b;
    }
  }

  return {
    position: [x, 0, z],
    nearestBuilding,
    onCampus,
    distanceToNearestMeters: Math.round(bestDist * 10),
  };
}

export function findShortestCampusRoute(
  originBuildingId: string,
  destinationBuildingId: string,
  requireAccessible = false
): RouteResult | null {
  const origin = BUILDINGS.find((b) => b.id === originBuildingId);
  const dest = BUILDINGS.find((b) => b.id === destinationBuildingId);
  if (!origin || !dest) return null;

  const startId = origin.graphNodeId;
  const goalId = dest.graphNodeId;

  if (startId === goalId) {
    return {
      originId: originBuildingId,
      destinationId: destinationBuildingId,
      points: [CAMPUS_NODES[startId].position],
      totalDistanceMeters: 0,
      estimatedMinutes: 0,
      steps: [{ en: 'You are already at your destination.', ar: 'أنت موجود بالفعل في وجهتك.' }],
    };
  }

  const adj: Record<string, { to: string; weight: number; instruction: LocalizedText }[]> = {};
  Object.keys(CAMPUS_NODES).forEach((id) => (adj[id] = []));

  for (const edge of CAMPUS_EDGES) {
    if (requireAccessible && !edge.accessible) continue;
    adj[edge.from].push({ to: edge.to, weight: edge.distance, instruction: edge.instruction });
    const reverseTarget = BUILDINGS.find((b) => b.graphNodeId === edge.from);
    adj[edge.to].push({
      to: edge.from,
      weight: edge.distance,
      instruction: {
        en: `Follow the walkway toward ${reverseTarget ? reverseTarget.name.en : 'the central plaza'}.`,
        ar: `تابع السير عبر الممر باتجاه ${reverseTarget ? reverseTarget.name.ar : 'الساحة المركزية'}.`,
      },
    });
  }

  const openSet = new Set<string>([startId]);
  const cameFrom: Record<string, { prev: string; instruction: LocalizedText }> = {};
  const gScore: Record<string, number> = {};
  const fScore: Record<string, number> = {};

  Object.keys(CAMPUS_NODES).forEach((id) => {
    gScore[id] = Infinity;
    fScore[id] = Infinity;
  });

  const heuristic = (a: string, b: string) => {
    const [x1, , z1] = CAMPUS_NODES[a].position;
    const [x2, , z2] = CAMPUS_NODES[b].position;
    return Math.hypot(x2 - x1, z2 - z1) * 10;
  };

  gScore[startId] = 0;
  fScore[startId] = heuristic(startId, goalId);

  while (openSet.size > 0) {
    let current = '';
    let bestF = Infinity;
    for (const id of openSet) {
      if (fScore[id] < bestF) {
        bestF = fScore[id];
        current = id;
      }
    }

    if (current === goalId) {
      const points: [number, number, number][] = [CAMPUS_NODES[current].position];
      const steps: LocalizedText[] = [];
      let curr = current;
      while (cameFrom[curr]) {
        steps.unshift(cameFrom[curr].instruction);
        curr = cameFrom[curr].prev;
        points.unshift(CAMPUS_NODES[curr].position);
      }
      const totalDistanceMeters = Math.round(gScore[goalId]);
      const estimatedMinutes = Math.max(1, Math.round(totalDistanceMeters / 78));
      return {
        originId: originBuildingId,
        destinationId: destinationBuildingId,
        points,
        totalDistanceMeters,
        estimatedMinutes,
        steps,
      };
    }

    openSet.delete(current);

    for (const neighbor of adj[current] || []) {
      const tentativeG = gScore[current] + neighbor.weight;
      if (tentativeG < gScore[neighbor.to]) {
        cameFrom[neighbor.to] = { prev: current, instruction: neighbor.instruction };
        gScore[neighbor.to] = tentativeG;
        fScore[neighbor.to] = tentativeG + heuristic(neighbor.to, goalId);
        openSet.add(neighbor.to);
      }
    }
  }

  return null;
}

export const DEFAULT_STUDENT: StudentProfile = {
  id: 'stu-2026-yu',
  studentNumber: '2026980412',
  email: '2026980412@ses.yu.edu.jo',
  name: { en: 'Rami Al-Khatib', ar: 'رامي الخطيب' },
  faculty: {
    en: 'Vocational & Technical College — Yarmouk University',
    ar: 'الكلية الجامعية المهنية والتقنية — جامعة اليرموك',
  },
  program: {
    en: 'Pearson BTEC Technical Diploma in Cybersecurity',
    ar: 'الدبلوم التقني (Pearson BTEC) في الأمن السيبراني',
  },
  academicYear: '2026 / 2027 — Fall Semester',
  scholarshipStatus: {
    en: 'Royal Makruma Scholarship Active',
    ar: 'المكرمة الملكية مفعّلة للفصل الحالي',
  },
  gpa: '3.78 / 4.00',
  completedCredits: 18,
  totalCredits: 68,
  schedule: [
    {
      id: 'sch-1',
      courseCode: 'VTC-100',
      courseName: { en: 'Professional Communication Skills', ar: 'مهارات التواصل المهني' },
      time: '10:00 – 11:30',
      days: { en: 'Sun / Tue / Thu', ar: 'أحد / ثلاثاء / خميس' },
      buildingId: 'english-village',
      roomCode: 'R-15',
    },
    {
      id: 'sch-2',
      courseCode: 'VTC-102',
      courseName: { en: 'Essential Digital Skills', ar: 'مهارات رقمية أساسية 102' },
      time: '12:00 – 13:30',
      days: { en: 'Sun / Tue / Thu', ar: 'أحد / ثلاثاء / خميس' },
      buildingId: 'khwarizmi',
      roomCode: 'KH-L3',
    },
    {
      id: 'sch-3',
      courseCode: 'VTC-105',
      courseName: { en: 'Teamwork & Workplace Ethics', ar: 'العمل الجماعي وأخلاقيات العمل' },
      time: '14:00 – 15:30',
      days: { en: 'Mon / Wed', ar: 'إثنين / أربعاء' },
      buildingId: 'khwarizmi',
      roomCode: 'KH-108',
    },
  ],
  notifications: [
    {
      id: 'not-1',
      title: {
        en: 'Next lecture in English Village (Hall R15) starts in 25 minutes.',
        ar: 'محاضرتك القادمة في القرية الإنجليزية (قاعة ر 15) تبدأ خلال 25 دقيقة.',
      },
      time: { en: '12m ago', ar: 'منذ 12 دقيقة' },
      unread: true,
    },
    {
      id: 'not-2',
      title: {
        en: 'SIS schedule synced with 3D spatial classroom coordinates.',
        ar: 'تمت مزامنة جدولك من نظام معلومات الطلبة مع إحداثيات القاعات ثلاثية الأبعاد.',
      },
      time: { en: '1h ago', ar: 'منذ ساعة' },
      unread: false,
    },
  ],
};
