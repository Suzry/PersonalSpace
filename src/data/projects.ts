import type { Locale } from './site';

export type Project = {
  slug: string;
  number: string;
  year: string;
  category: string;
  github: string;
  technologies: string[];
  visual: 'roomify' | 'ahyiha' | 'exampulse';
  media: ProjectMedia[];
  architecture: ProjectArchitecture;
  en: ProjectCopy;
  ar: ProjectCopy;
};
export type ArchitectureNode = {
  id: string;
  label: Record<Locale, string>;
  detail: Record<Locale, string>;
};
export type ProjectArchitecture = {
  main: ArchitectureNode[];
  branch: ArchitectureNode & { from: string };
};
export type ProjectMedia = {
  src: string;
  width: number;
  height: number;
  demo: boolean;
  alt: Record<Locale, string>;
  caption: Record<Locale, string>;
};
export type ProjectCopy = {
  name: string;
  punchline: string;
  summary: string;
  role: string;
  status: string;
  problem: string;
  solution: string;
  decisions: string[];
  boundaries: string;
};

export const projects: Project[] = [
  {
    slug: 'roomify', number: '01', year: '2026', category: 'FULL-STACK · HOSPITALITY',
    github: 'https://github.com/yqwz1/roomify-hotel-management',
    technologies: ['React', 'Java / Spring Boot', 'PostgreSQL', 'FastAPI', 'Python', 'Docker'],
    visual: 'roomify',
    media: [
      {
        src: '/projects/roomify/home-page-demo.webp', width: 1440, height: 900, demo: true,
        alt: { en: 'Roomify public homepage with an embedded hotel operations demo dashboard', ar: 'الصفحة الرئيسية العامة لـRoomify وبداخلها لوحة تجريبية لعمليات الفندق' },
        caption: { en: 'Public homepage · verified local capture · demo dashboard', ar: 'الصفحة الرئيسية · لقطة محلية موثقة · لوحة تجريبية' },
      },
    ],
    architecture: {
      main: [
        { id: 'roles', label: { en: 'Users / Roles', ar: 'المستخدمون والأدوار' }, detail: { en: 'Guest · Staff · Manager', ar: 'نزيل · موظف · مدير' } },
        { id: 'frontend', label: { en: 'React Frontend', ar: 'واجهة React' }, detail: { en: 'Reservations · Billing · Inventory', ar: 'الحجوزات · الفوترة · المخزون' } },
        { id: 'backend', label: { en: 'Spring Boot Backend', ar: 'خلفية Spring Boot' }, detail: { en: 'Auth / RBAC · Workflows', ar: 'الصلاحيات · سير العمل' } },
        { id: 'database', label: { en: 'PostgreSQL', ar: 'PostgreSQL' }, detail: { en: 'Operational data', ar: 'البيانات التشغيلية' } },
      ],
      branch: { id: 'ml', from: 'backend', label: { en: 'FastAPI ML Service', ar: 'خدمة FastAPI للتحليلات' }, detail: { en: 'Forecasts · Pricing', ar: 'التوقعات · التسعير' } },
    },
    en: {
      name: 'Roomify', punchline: 'One platform. Every hotel operation.',
      summary: 'A multi-service hotel operations platform that connects bookings, guest experiences, staff operations, billing, and financial analytics.',
      role: 'End-to-end engineering across frontend, backend, database, and ML service. Built as part of a graduation project team.',
      status: 'Functional local demo · Not a verified production deployment',
      problem: 'Hotel workflows often live in separate tools. Reservations, billing, room activity, staff tasks, and reporting need to share consistent state without making everyday operations harder.',
      solution: 'A React interface connects to a Spring Boot API backed by PostgreSQL, with a separate FastAPI service for forecasting and pricing analysis. The platform includes role-aware interfaces for guests, staff, managers, and administrators.',
      decisions: [
        'Implemented transactional reservation workflows with status-aware overlap checks and row-locking strategies to reduce conflicting bookings.',
        'Integrated Spring Boot with a separate Python/FastAPI analytics service, using request timeouts and an explicitly labelled demonstration fallback.',
        'Designed role-specific workflows with JWT authentication, authorization, audit records, and Arabic/English interface support.',
        'Built the data layer with tracked migrations and a repeatable Docker-based local demonstration environment.',
      ],
      boundaries: 'Financial forecasts use synthetic/demo-oriented data; payments are mock workflows. Invoice QR fields are not proof of certified ZATCA Phase 2 integration. A backend integration-test setup issue was noted in the audited documentation. No live hosted deployment was verified.',
    },
    ar: {
      name: 'Roomify', punchline: 'إدارة الفندق في نظام واحد.',
      summary: 'منصة لإدارة عمليات الفنادق تجمع الحجوزات وخدمات النزلاء ومهام الموظفين والفوترة والتحليلات المالية.',
      role: 'طورت أغلب مكونات النظام من البداية للنهاية: الواجهات والـBackend وقاعدة البيانات وخدمة ML، ضمن فريق مشروع تخرج.',
      status: 'نسخة محلية قابلة للعرض · ليست خدمة إنتاجية موثقة',
      problem: 'عمليات الفندق مترابطة: الحجز والفوترة وخدمات الغرف وتقارير الإدارة تحتاج بيانات موحدة وقواعد واضحة تمنع التعارض.',
      solution: 'واجهة React تتصل بـSpring Boot وPostgreSQL، مع خدمة FastAPI مستقلة للتحليلات والتنبؤات. واجهات وصلاحيات مختلفة للنزيل والموظف والمدير والإدارة.',
      decisions: [
        'معالجة دورة الحجز ضمن Transactions، مع التحقق من تداخل التواريخ واستخدام آليات قفل لتخفيف التعارض.',
        'فصل التحليلات في خدمة Python/FastAPI مع ضبط مهلات الاتصال وبديل تجريبي مُعلَّم بوضوح.',
        'تنفيذ JWT وصلاحيات مرتبطة بالأدوار وسجلات تدقيق ودعم واجهة عربية وإنجليزية.',
        'بناء قاعدة البيانات بترحيلات قابلة للتتبع وتجهيز تشغيل محلي باستخدام Docker.',
      ],
      boundaries: 'بيانات التحليلات تجريبية، وعمليات الدفع محاكاة. رمز QR لا يعني اعتماد المرحلة الثانية من الفوترة الإلكترونية. وثائق المشروع تشير إلى مشكلة إعداد في بعض اختبارات تكامل الـBackend. لم يتم توثيق نشر إنتاجي مباشر.',
    },
  },
  {
    slug: 'ahyiha', number: '02', year: '2026', category: 'FULL-STACK · COMMUNITY',
    github: 'https://github.com/yqwz1/ahyeha',
    technologies: ['React', 'TypeScript', 'NestJS', 'Prisma', 'PostgreSQL', 'RTL'],
    visual: 'ahyiha',
    media: [
      {
        src: '/projects/ahyiha/public-home.webp', width: 1440, height: 900, demo: false,
        alt: { en: 'Public Arabic homepage of the Ahyiha blood-donation initiative', ar: 'الصفحة العربية العامة لمبادرة أحييها للتبرع بالدم' },
        caption: { en: 'Public homepage · local development capture', ar: 'الصفحة العامة · لقطة من بيئة التطوير المحلية' },
      },
    ],
    architecture: {
      main: [
        { id: 'audience', label: { en: 'Visitors / Admin', ar: 'الزوار والإدارة' }, detail: { en: 'Public access · Management', ar: 'وصول عام · إدارة المحتوى' } },
        { id: 'frontend', label: { en: 'React Frontend', ar: 'واجهة React' }, detail: { en: 'Arabic-first · RTL', ar: 'عربية أولًا · RTL' } },
        { id: 'api', label: { en: 'NestJS API', ar: 'واجهة NestJS البرمجية' }, detail: { en: 'Validation · Events', ar: 'التحقق · الفعاليات' } },
        { id: 'database', label: { en: 'PostgreSQL / Prisma', ar: 'PostgreSQL / Prisma' }, detail: { en: 'Data · Revisions', ar: 'البيانات · الإصدارات' } },
      ],
      branch: { id: 'auth', from: 'api', label: { en: 'Auth / Sessions', ar: 'المصادقة والجلسات' }, detail: { en: 'Secure cookies · Access', ar: 'ملفات آمنة · صلاحيات' } },
    },
    en: {
      name: 'Ahyiha', punchline: 'Technology in service of community.',
      summary: 'An Arabic-first platform for a blood donation initiative, pairing public campaign information with secure event administration.',
      role: 'Volunteer contribution within a collaborative full-stack project; specific individual module ownership remains unstated until documented.',
      status: 'In development · Content and medical review pending',
      problem: 'A campaign needs clear, accessible information for visitors and a secure, reliable way for organizers to manage event details without exposing internal data.',
      solution: 'A responsive RTL React experience connects to a NestJS API. Prisma and PostgreSQL persist events, administration sessions, and revision history. A protected editor publishes validated event updates to public pages.',
      decisions: [
        'Used revocable server-side admin sessions, secure cookies, CSRF/origin validation, and database-backed login throttling.',
        'Handled concurrent event edits with revision matching, transactional updates, and audit snapshots.',
        'Kept database credentials and administrative history server-side, exposing only public-safe event information.',
        'Built Arabic-first responsive and keyboard-aware screens with reusable UI primitives.',
      ],
      boundaries: 'The preliminary donation guidance is not an approved medical eligibility determination. Donor registration, QR attendance, certificates, Wallet cards, and WhatsApp features are planned, not shipped. Production hosting and operational approvals remain pending.',
    },
    ar: {
      name: 'أحييها', punchline: 'تقنية تخدم أثرًا مجتمعيًا.',
      summary: 'منصة عربية لدعم حملة تبرع بالدم، تجمع معلومات الزوار وإدارة الفعاليات بطريقة آمنة.',
      role: 'مساهمة تطوعية ضمن مشروع Full-Stack تعاوني، من دون نسب ملكية وحدات محددة قبل توثيقها.',
      status: 'قيد التطوير · محتوى وضوابط طبية تنتظر الاعتماد',
      problem: 'تحتاج الحملة صفحات معلومات واضحة للزوار، وإدارة فعاليات منظمة مع حماية بيانات الإدارة ومراجعة التعديلات.',
      solution: 'واجهة React داعمة للـRTL تتصل بواجهة NestJS، مع Prisma وPostgreSQL لحفظ الفعاليات والجلسات والإصدارات. يمكن للإدارة تعديل الفعالية ونشر معلوماتها العامة.',
      decisions: [
        'جلسات إدارة قابلة للإلغاء، وملفات Cookie محمية، ودفاعات CSRF والتحقق من المصدر وتحديد محاولات تسجيل الدخول.',
        'منع الكتابة فوق التحديثات المتزامنة باستخدام أرقام الإصدارات والمعاملات وسجل تعديلات.',
        'عدم إرسال بيانات قاعدة البيانات أو معلومات الإدارة الحساسة للمتصفح.',
        'واجهات عربية متجاوبة مع دعم لوحة المفاتيح وتنظيم مكونات الواجهة.',
      ],
      boundaries: 'الإرشاد الأولي للتبرع ليس تشخيصًا أو حكم أهلية طبي معتمدًا. التسجيل، شهادات التبرع، Wallet، QR وWhatsApp ما زالت ضمن الخطة. النشر والإجراءات التشغيلية لم تُحسم.',
    },
  },
  {
    slug: 'exampulse', number: '03', year: '2026', category: 'PYTHON · DATA TOOLING',
    github: 'https://github.com/Suzry/exampulse',
    technologies: ['Python', 'WHOOP API', 'OAuth', 'SQLModel', 'SQLite', 'pytest'],
    visual: 'exampulse',
    media: [
      {
        src: '/projects/exampulse/status-and-report-demo.png', width: 859, height: 508, demo: true,
        alt: { en: 'Exampulse status sync and exam-readiness reports shown in two terminal windows using demo data', ar: 'حالة المزامنة وتقارير الاستعداد للاختبارات في Exampulse ضمن نافذتي طرفية وباستخدام بيانات تجريبية' },
        caption: { en: 'Actual Exampulse terminal capture · demo data', ar: 'لقطة طرفية فعلية من Exampulse · بيانات تجريبية' },
      },
    ],
    architecture: {
      main: [
        { id: 'sources', label: { en: 'WHOOP API / Exports', ar: 'WHOOP API / ملفات التصدير' }, detail: { en: 'OAuth · Import', ar: 'OAuth · الاستيراد' } },
        { id: 'cli', label: { en: 'Python CLI', ar: 'أداة Python CLI' }, detail: { en: 'Sync · Commands', ar: 'المزامنة · الأوامر' } },
        { id: 'analysis', label: { en: 'Local Analysis', ar: 'التحليل المحلي' }, detail: { en: '14-day baseline', ar: 'خط أساس لمدة 14 يومًا' } },
        { id: 'database', label: { en: 'SQLite', ar: 'SQLite' }, detail: { en: 'Local storage', ar: 'تخزين محلي' } },
      ],
      branch: { id: 'reports', from: 'analysis', label: { en: 'Reports / Output', ar: 'التقارير والمخرجات' }, detail: { en: 'Terminal reports', ar: 'تقارير الطرفية' } },
    },
    en: {
      name: 'Exampulse', punchline: 'A closer look at exam readiness.',
      summary: 'A Python command-line tool connecting wearable recovery metrics with exam schedules for personal, time-aware analysis.',
      role: 'Personal software project · Python integration, data modeling, CLI experience, and test-focused analysis.',
      status: 'Working local CLI · No hosted dashboard',
      problem: 'Wearable data and exam schedules sit in different places, making it hard to inspect personal recovery and stress patterns around demanding days.',
      solution: 'A Python CLI syncs WHOOP data via OAuth/API or imports official exports, stores records locally in SQLite, and generates readiness reports relative to a personal 14-day baseline.',
      decisions: [
        'Excluded the target exam night from its own baseline to avoid contaminating comparisons.',
        'Implemented resilient ingestion and missing-data handling without inventing unavailable measurements.',
        'Designed local-first storage, idempotent import behavior, and privacy-conscious diagnostics.',
        'Added focused tests across API integration, time handling, analysis, reports, and error cases.',
      ],
      boundaries: 'Readiness scores are personal exploratory indicators, not a validated medical or academic performance model. Some WHOOP streams may be unavailable; fine-grained heart-rate analysis requires separately supplied data. No public deployment or package-registry release was verified.',
    },
    ar: {
      name: 'Exampulse', punchline: 'قراءة أعمق للاستعداد للاختبارات.',
      summary: 'أداة Python تعمل من سطر الأوامر لربط مؤشرات الاستشفاء والنوم بمواعيد الاختبارات وتحليلها عبر الزمن.',
      role: 'مشروع برمجي شخصي يركز على تكامل APIs ونمذجة البيانات وأدوات CLI والاختبارات.',
      status: 'أداة محلية تعمل · لا توجد لوحة ويب منشورة',
      problem: 'بيانات الأجهزة القابلة للارتداء ومواعيد الاختبارات منفصلة، وهذا يصعّب فهم تغير النوم والاستشفاء قرب أيام الاختبارات.',
      solution: 'تربط الأداة بيانات WHOOP عبر OAuth/API أو ملفات التصدير، وتخزن النتائج محليًا في SQLite وتصدر تقارير مقارنة بخط أساس شخصي لـ14 يومًا.',
      decisions: [
        'استبعاد ليلة الاختبار من متوسط المقارنة الخاص بها لتجنب انحياز النتيجة.',
        'التعامل مع مصادر البيانات الناقصة أو غير المتاحة بدون اختراع قيم.',
        'تصميم تخزين محلي واستيراد لا يكرر السجلات ورسائل أخطاء تراعي الخصوصية.',
        'اختبارات تغطي التكاملات والتوقيت والتحليل وعرض التقارير وحالات الفشل.',
      ],
      boundaries: 'المؤشر للاستخدام التحليلي الشخصي، وليس نموذجًا طبيًا أو تنبؤًا أكاديميًا معتمدًا. بعض واجهات WHOOP قد تكون غير متاحة. لم يوثق نشر مباشر أو إصدار على متجر حزم.',
    },
  },
];

export const copyOf = (project: Project, locale: Locale) => project[locale];
export const projectUrl = (slug: string, locale: Locale) => `${locale === 'ar' ? '/ar' : ''}/work/${slug}`;
