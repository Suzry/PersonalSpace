import type { Locale } from './site';

export type Project = {
  slug: string;
  number: string;
  year: string;
  category: string;
  github: string;
  sourcePrivate?: boolean;
  liveUrl?: string;
  technologies: string[];
  visual: 'roomify' | 'ahyiha' | 'exampulse' | 'chess-chatgpt';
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
  branch: ArchitectureNode & { from: string; note?: Record<Locale, string> };
  notes?: { title: Record<Locale, string>; body: Record<Locale, string> }[];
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
  story?: {
    title: string;
    paragraphs: string[];
    ratings: { label: string; value: number }[];
    ratingNote: string;
  };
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
      solution: 'A responsive React experience connects to a NestJS API. Prisma and PostgreSQL persist events, administration sessions, and revision history. A protected editor publishes validated event updates to public pages.',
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
    slug: 'chess-chatgpt', number: '03', year: '2026', category: 'PERSONAL · API ENGINEERING',
    github: 'https://github.com/Suzry/chess-chatgpt-bridge', sourcePrivate: true,
    liveUrl: 'https://api.m7chess.tech',
    technologies: ['TypeScript', 'Hono', 'Cloudflare Workers', 'chess.js', 'Zod', 'Vercel', 'GitHub API', 'Vitest'],
    visual: 'chess-chatgpt',
    media: [{
      src: '/projects/chess-chatgpt/bridge-illustration.svg', width: 1200, height: 750, demo: false,
      alt: { en: 'Chess bridge project illustration: a knight on a chessboard alongside the flow from Chess.com games to structured JSON and ChatGPT', ar: 'رسم للمشروع: حصان على رقعة الشطرنج ومسار مباريات Chess.com إلى JSON منظم ثم ChatGPT' },
      caption: { en: 'Project illustration · API flow verified against source', ar: 'رسم توضيحي للمشروع · مسار API موثق من الكود' },
    }],
    architecture: {
      main: [
        { id: 'source', label: { en: 'Chess.com PubAPI', ar: 'Chess.com PubAPI' }, detail: { en: 'Completed games · PGN', ar: 'المباريات المكتملة · PGN' } },
        { id: 'client', label: { en: 'Validated Fetch', ar: 'جلب وتحقق' }, detail: { en: 'Zod · Filters · Deduplication', ar: 'Zod · التصفية · منع التكرار' } },
        { id: 'normalize', label: { en: 'Normalize / Parse', ar: 'التوحيد والتحليل' }, detail: { en: 'chess.js · SAN · FEN', ar: 'chess.js · SAN · FEN' } },
        { id: 'consumer', label: { en: 'JSON → ChatGPT', ar: 'JSON إلى ChatGPT' }, detail: { en: 'Read-only Hono endpoints', ar: 'واجهات Hono للقراءة فقط' } },
      ],
      branch: { id: 'mirror', from: 'normalize', note: { en: 'Independent Cron path', ar: 'مسار Cron مستقل' }, label: { en: 'Scheduled GitHub Mirror', ar: 'نسخة GitHub مجدولة' }, detail: { en: 'Cron · SHA-256 · Atomic commit', ar: 'Cron · SHA-256 · تحديث ذري' } },
      notes: [
        { title: { en: '01 / On-demand reads', ar: '01 / القراءة عند الطلب' }, body: { en: 'A GET request enters Hono. The client walks monthly archives newest-first, validates upstream responses, filters by time class, and stops once it has enough unique games. The default traversal cap is 24 months.', ar: 'يستقبل Hono طلب GET، ثم يقرأ الأرشيف الشهري من الأحدث ويتحقق من البيانات ويصفي نوع الوقت ويمنع التكرار. يتوقف عند اكتمال العدد المطلوب، بحد افتراضي 24 شهرًا.' } },
        { title: { en: '02 / Preserve the evidence', ar: '02 / حفظ مصدر التحليل' }, body: { en: 'chess.js replays the PGN into SAN moves and FEN positions. Results and ratings are oriented around the configured player. The original PGN survives even when parsing fails, with an explicit parse.ok flag.', ar: 'يعيد chess.js تشغيل PGN لاستخراج نقلات SAN ووضعيات FEN، وتعرض النتيجة والتصنيفات من منظور اللاعب المحدد. يبقى PGN الأصلي محفوظًا حتى عند فشل التحليل مع إشارة parse.ok صريحة.' } },
        { title: { en: '03 / A separate scheduled path', ar: '03 / مسار مجدول مستقل' }, body: { en: 'The Cloudflare scheduler reuses the same client and normalization pipeline once per minute. It compares game IDs and stable SHA-256 fingerprints, then writes latest, recent, stats, and status JSON in one atomic Git commit only when content changes. API reads do not trigger writes.', ar: 'يعيد مجدول Cloudflare استخدام مسار الجلب والتوحيد كل دقيقة. يقارن معرفات المباريات وبصمات SHA-256 ثم يحدث ملفات latest وrecent وstats وstatus بتحديث Git ذري عند تغير المحتوى فقط. طلبات API لا تنفذ كتابة.' } },
        { title: { en: '04 / One app, two runtimes', ar: '04 / تطبيق واحد وبيئتا تشغيل' }, body: { en: 'A shared Hono app serves the Worker and a thin Vercel Node adapter. Cloudflare provides native IP rate limiting; Vercel uses a bounded in-memory limiter per instance. No database or application-level game cache is required.', ar: 'يخدم تطبيق Hono المشترك Worker ومحول Node خفيفًا لـVercel. يستخدم Cloudflare محدد طلبات أصليًا حسب IP، ويستخدم Vercel محددًا في الذاكرة لكل نسخة. لا يحتاج المشروع قاعدة بيانات أو تخزينًا مؤقتًا للمباريات داخل التطبيق.' } },
      ],
    },
    en: {
      name: 'Chess × ChatGPT', punchline: 'Built from the board. Designed for better questions.',
      summary: 'A personal bridge from Chess.com to ChatGPT: completed games become structured JSON with the original PGN, move history, and player context intact.',
      role: 'Personal project · API design, upstream integration, PGN normalization, scheduled synchronization, and shared deployment adapters.',
      status: 'Live Cloudflare API · Health endpoint verified · Private source',
      story: {
        title: 'My next move was to build a bridge.',
        paragraphs: [
          'Chess is part of my life outside software. At 1839 Rapid and 1817 Blitz, I care about what happens after a game: the decisions I missed, the openings I keep returning to, and the questions worth asking before the next one.',
          'I wanted to bring that review into a conversation with ChatGPT without repeatedly copying PGN files and rebuilding the context. My games already existed on Chess.com. The missing piece was a dependable way to make them readable.',
          'So I built a small bridge: one permanent URL, the latest completed games, and the original record preserved. A personal reason to build it became an engineering problem about validation, chess notation, reliable APIs, and keeping data in sync.',
        ],
        ratings: [{ label: 'Rapid', value: 1839 }, { label: 'Blitz', value: 1817 }],
        ratingNote: 'Chess.com',
      },
      problem: 'Reviewing one game is easy to start manually. Repeatedly retrieving the right games, preserving their complete move history, and giving ChatGPT consistent player-relative context creates friction. Monthly archives also need filtering and validation before they are useful.',
      solution: 'A TypeScript/Hono service reads the official Chess.com PubAPI for a fixed player. Zod validates upstream payloads; chess.js parses PGN into moves and positions. Read-only endpoints expose games, profile, ratings, and objective summaries. A separate Cloudflare Cron job maintains JSON snapshots in a GitHub data repository.',
      decisions: [
        'Kept the player fixed server-side and constructed only official PubAPI paths, avoiding an unrestricted proxy or any need for Chess.com login credentials.',
        'Traversed archives sequentially, newest-first, with an early stop, duplicate detection, strict query limits, an 8-second default timeout, and bounded retries for upstream HTTP 429 responses.',
        'Preserved original PGN and marked parsing failures explicitly so a malformed historical game does not discard the entire multi-game response.',
        'Made synchronization change-driven: reuse unchanged parsed games, compare stable content fingerprints, and update four JSON documents in one atomic commit without timestamp-only churn.',
        'Shared one Hono application across Workers and Vercel while keeping scheduling and GitHub write credentials confined to the Cloudflare sync path.',
        'Added mocked tests for normalization, API validation, rate limits, upstream failures, deployment adapters, and atomic mirror updates that skip unchanged content.',
      ],
      boundaries: 'This service prepares data for a separate ChatGPT conversation; it does not call an AI model, run Stockfish, assign engine evaluations, or play moves. Recent summaries are descriptive aggregates. Chess.com upstream caching can delay new games. The source and data repositories are currently private, so GitHub Raw access is not presented as a public feature. The live health check confirms service availability, not the current scheduler state or Vercel deployment.',
    },
    ar: {
      name: 'Chess × ChatGPT', punchline: 'بدأ من الشطرنج. وصار طريقًا لأسئلة أفضل.',
      summary: 'جسر شخصي من Chess.com إلى ChatGPT يحول المباريات المكتملة إلى JSON منظم مع حفظ PGN والنقلات وسياق اللاعب.',
      role: 'مشروع شخصي · تصميم API وربط المصدر وتوحيد PGN والمزامنة المجدولة ومحولات التشغيل المشتركة.',
      status: 'API يعمل على Cloudflare · تم التحقق من الصحة · الكود خاص',
      story: {
        title: 'نقلتي التالية كانت بناء جسر.',
        paragraphs: [
          'الشطرنج جزء من حياتي خارج البرمجة. بتصنيف 1839 رابيد و1817 بليتز، يهمني ما بعد المباراة: القرارات التي فاتتني والافتتاحيات التي أكررها وما أحتاج فهمه قبل المباراة التالية.',
          'أردت مراجعتها مع ChatGPT دون نسخ PGN وإعادة بناء السياق كل مرة. مبارياتي موجودة أصلًا على Chess.com، وكان ينقصني مسار موثوق يجعلها قابلة للقراءة.',
          'بنيت جسرًا صغيرًا: رابط ثابت، أحدث المباريات المكتملة، وسجل أصلي محفوظ. الدافع شخصي، لكن التنفيذ صار مسألة تحقق من البيانات وترميز الشطرنج وموثوقية API والمزامنة.',
        ],
        ratings: [{ label: 'رابيد', value: 1839 }, { label: 'بليتز', value: 1817 }],
        ratingNote: 'Chess.com',
      },
      problem: 'تتطلب المراجعة المتكررة جلب المباريات الصحيحة وحفظ النقلات كاملة وتوفير سياق ثابت من منظور اللاعب. والأرشيف الشهري يحتاج تصفية وتحققًا قبل الاستفادة منه.',
      solution: 'تقرأ خدمة TypeScript/Hono واجهة Chess.com الرسمية للاعب محدد. يتحقق Zod من البيانات ويحلل chess.js ملفات PGN إلى نقلات ووضعيات. تعرض واجهات القراءة المباريات والتصنيفات والملخصات، ويحفظ Cron مستقل نسخ JSON في مستودع GitHub.',
      decisions: [
        'تثبيت اللاعب في الخادم وبناء مسارات PubAPI الرسمية فقط، دون Proxy مفتوح أو بيانات تسجيل الدخول.',
        'قراءة الأرشيف من الأحدث بالتتابع مع توقف مبكر ومنع التكرار وحدود طلب صارمة ومهلة افتراضية 8 ثوان وإعادة محاولات محدودة لأخطاء 429.',
        'حفظ PGN الأصلي ووضع علامة فشل التحليل بدل إسقاط استجابة كاملة بسبب مباراة قديمة معطوبة.',
        'مزامنة مرتبطة بتغير المحتوى مع إعادة استخدام التحليل غير المتغير وبصمات ثابتة وتحديث ذري لأربعة ملفات دون تحديثات بسبب الوقت وحده.',
        'مشاركة تطبيق Hono بين Workers وVercel مع حصر الجدولة ومفاتيح كتابة GitHub في مسار Cloudflare.',
        'اختبارات ببيانات محاكاة تغطي التوحيد والتحقق وحدود الطلب وأخطاء المصدر والمحولات والتحديث الذري وتجاوز المحتوى غير المتغير.',
      ],
      boundaries: 'الخدمة تجهز البيانات لمحادثة منفصلة مع ChatGPT، ولا تستدعي نموذج AI أو Stockfish ولا تقيم النقلات بمحرك أو تلعب بالنيابة عن اللاعب. قد يؤخر تخزين Chess.com المؤقت ظهور مباراة جديدة. مستودعا الكود والبيانات خاصان حاليًا؛ لذلك لا نعرض GitHub Raw كميزة عامة. فحص الصحة يثبت توفر الخدمة دون إثبات حالة المجدول أو نشر Vercel.',
    },
  },
  {
    slug: 'exampulse', number: '04', year: '2026', category: 'PYTHON · DATA TOOLING',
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
