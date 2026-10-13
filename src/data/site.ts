export type Locale = 'en' | 'ar';
export const site = {
  name: 'Mohammed Fahad',
  title: 'Software Engineer | Full-Stack Developer',
  location: 'Makkah, Saudi Arabia',
  github: 'https://github.com/Suzry',
  linkedin: 'https://www.linkedin.com/in/mohammed-al-subhi-160aa92a5',
  // Do not publish a personal email address until you choose one for public contact.
  email: '',
  description: 'Software engineer building thoughtful full-stack systems, practical backend services, and products for real people.',
} as const;

export const ui = {
  en: {
    navWork: 'Work', navAbout: 'About', navExperience: 'Experience', navActivity: 'Activity', navContact: 'Contact', navHome: 'Home',
    heroEyebrow: 'SOFTWARE ENGINEER | FULL-STACK DEVELOPMENT',
    heroA: 'Building software, end to end.', heroB: 'From idea to implementation.',
    heroDescription: 'I turn ideas into working software — from the interfaces people interact with to the APIs, data models, and systems behind them.',
    heroPrimary: 'Explore selected work', heroSecondary: 'GitHub profile',
    scroll: 'SCROLL TO EXPLORE',
    workEyebrow: '01 / SELECTED WORK', workTitle: 'A few things I’ve built.',
    workIntro: 'Different problems. One approach: deliberate architecture, usable interfaces, and code that holds up to real workflows.',
    featured: 'FEATURED PROJECT', viewCase: 'View case study', viewSource: 'View source',
    aboutEyebrow: '02 / ABOUT', aboutTitle: 'Beyond the interface.',
    aboutBody: 'My focus is end-to-end software engineering: turning product requirements into working interfaces, reliable APIs, thoughtful data models, and tested integrations. I enjoy the details that make systems dependable — authorization, transactions, failure states, and maintainability.',
    aboutSub: 'Currently gaining hands-on team experience through a full-stack development program at TechWin, alongside independent and community-focused projects.',
    toolbox: 'CAPABILITIES',
    capabilities: ['Frontend & accessible UI', 'Backend APIs', 'Data modeling & SQL', 'Testing & quality', 'System integrations'],
    experienceEyebrow: '03 / EXPERIENCE', experienceTitle: 'Learning through practice.',
    activityEyebrow: '04 / ACTIVITY', activityTitle: 'Open-source footprint.',
    activityBody: 'A live view of public GitHub activity. If the external chart is unavailable, the profile link remains accessible.',
    contactEyebrow: '05 / CONTACT', contactTitle: 'Have something worth building?',
    contactBody: 'I’m open to conversations about software engineering, backend, and full-stack opportunities.',
    contactAction: 'Explore my GitHub', contactSecondary: 'Connect on LinkedIn',
    theme: 'Toggle color theme', footer: 'Designed & developed by Mo.', back: 'Back to selected work',
    overview: 'OVERVIEW', role: 'MY ROLE', stack: 'TECH STACK', status: 'STATUS',
    problem: 'The problem', solution: 'The system', decisions: 'Engineering highlights',
    boundaries: 'Scope & transparency', architecture: 'SYSTEM MAP',
    source: 'Explore code on GitHub', next: 'NEXT CASE STUDY',
  },
  ar: {
    navWork: 'المشاريع', navAbout: 'عني', navExperience: 'الخبرة', navActivity: 'النشاط', navContact: 'تواصل', navHome: 'الرئيسية',
    heroEyebrow: 'مهندس برمجيات | تطوير برمجي متكامل',
    heroA: 'أبني أنظمة برمجية متكاملة.', heroB: 'من الفكرة إلى التنفيذ.',
    heroDescription: 'أحوّل الأفكار إلى منتجات عملية، من تجربة المستخدم وواجهات التطبيقات إلى منطق الأنظمة وقواعد البيانات والتكاملات.',
    heroPrimary: 'استكشف المشاريع', heroSecondary: 'حساب GitHub',
    scroll: 'استكشف المزيد',
    workEyebrow: '01 / أعمال مختارة', workTitle: 'مشاريع بنيتها.',
    workIntro: 'مشاكل مختلفة، لكن بنفس المنهج: معمارية مدروسة، تجربة واضحة، وتفاصيل هندسية تخدم الاستخدام الفعلي.',
    featured: 'المشروع الأبرز', viewCase: 'تفاصيل المشروع', viewSource: 'الكود المصدري',
    aboutEyebrow: '02 / عني', aboutTitle: 'أبعد من الواجهة.',
    aboutBody: 'أركز على هندسة البرمجيات من البداية للنهاية: تحويل متطلبات المنتج إلى واجهات عملية وواجهات API وقواعد بيانات وتكاملات قابلة للاختبار. أهتم بالأمان والمعاملات وحالات الفشل وقابلية الصيانة.',
    aboutSub: 'أكتسب خبرة عملية ضمن برنامج تطوير Full-Stack في TechWin، إلى جانب مشاريعي المستقلة والمجتمعية.',
    toolbox: 'القدرات',
    capabilities: ['واجهات متاحة وسهلة الاستخدام', 'واجهات Backend وAPIs', 'نمذجة البيانات وSQL', 'الاختبارات والجودة', 'تكامل الأنظمة'],
    experienceEyebrow: '03 / الخبرة', experienceTitle: 'التعلّم بالممارسة.',
    activityEyebrow: '04 / النشاط', activityTitle: 'نشاط GitHub العام.',
    activityBody: 'عرض مباشر للنشاط العام في GitHub، مع بقاء رابط الحساب متاحًا إذا تعذر تحميل المخطط الخارجي.',
    contactEyebrow: '05 / تواصل', contactTitle: 'عندك فكرة تستاهل تنبني؟',
    contactBody: 'يسعدني التواصل بخصوص فرص هندسة البرمجيات وتطوير الأنظمة والـFull-Stack.',
    contactAction: 'شوف GitHub', contactSecondary: 'تواصل عبر LinkedIn',
    theme: 'تبديل نسق الألوان', footer: 'صُمّم وتطوّر بعناية.', back: 'رجوع للمشاريع',
    overview: 'نظرة عامة', role: 'دوري', stack: 'التقنيات', status: 'الحالة',
    problem: 'المشكلة', solution: 'النظام', decisions: 'جوانب هندسية',
    boundaries: 'حدود المشروع وشفافيته', architecture: 'مخطط النظام',
    source: 'استعرض الكود على GitHub', next: 'المشروع التالي',
  },
} as const;

export const experience = [
  {
    organization: 'TechWin',
    period: { en: 'Aug 2026 — Present', ar: 'أغسطس 2026 — الآن' },
    role: { en: 'Full-Stack Development Trainee', ar: 'متدرب تطوير برمجي متكامل' },
    body: {
      en: 'Structured full-stack training spanning React and TypeScript applications, an Academy learning-platform track, database design, Laravel foundations, daily stand-ups, and sprint reviews with design, frontend, and backend peers. The work is presented as a learning path with reviewable evidence, not as production delivery.',
      ar: 'تدريب منظّم في التطوير المتكامل يشمل تطبيقات React وTypeScript، ومسار منصة Academy التعليمية، وتصميم قواعد البيانات، وأساسيات Laravel، والاجتماعات اليومية ومراجعات السبرنت مع فرق التصميم والواجهات والـBackend. يُعرض هذا العمل كمسار تعلّم موثّق، لا كتسليم إنتاجي.',
    },
  },
  {
    organization: 'Ahyiha',
    period: { en: '2026 — Oct 2026', ar: '2026 — أكتوبر 2026' },
    role: { en: 'Volunteer Software Developer', ar: 'مطوّر برمجيات متطوع' },
    body: {
      en: 'Contributed to a collaborative Arabic-first platform for a community blood-donation initiative, with work coordinated across product, design, frontend, backend, and content review. Individual module ownership is intentionally left unstated until it is documented.',
      ar: 'ساهمت ضمن فريق تعاوني في منصة عربية لمبادرة مجتمعية للتبرع بالدم، بالتنسيق بين المنتج والتصميم والواجهات والـBackend ومراجعة المحتوى. لم تُنسب ملكية وحدات بعينها إلى مساهمتي قبل توثيقها.',
    },
  },
  {
    organization: 'Health Co.',
    period: { en: 'Jun 2026 — Jul 2026', ar: 'يونيو 2026 — يوليو 2026' },
    role: { en: 'Oracle APEX Developer Intern', ar: 'متدرب تطوير Oracle APEX' },
    body: {
      en: 'On-site internship contributing to the migration and secure re-architecture of a healthcare complaints management system from Node.js/MySQL to Oracle APEX. Implemented data-access controls using PL/SQL, least-privilege database views, authorization schemes, and hospital-level data isolation. Performed gap analysis, metadata verification, and security testing to prevent sensitive data exposure. Maintained full Oracle APEX exports and Git version control for a reliable, recoverable development baseline.',
      ar: 'تدريب حضوري ساهمت خلاله في ترحيل نظام لإدارة الشكاوى الصحية من Node.js/MySQL إلى Oracle APEX وإعادة تصميم معماريته بأمان. طبّقت ضوابط الوصول إلى البيانات باستخدام PL/SQL وعروض قواعد البيانات وفق مبدأ أقل صلاحية، ومخططات التفويض، وعزل البيانات على مستوى المستشفيات. أجريت تحليل الفجوات والتحقق من البيانات الوصفية واختبارات الأمان لمنع كشف البيانات الحساسة، وحافظت على التصديرات الكاملة لتطبيق Oracle APEX وإدارة الإصدارات عبر Git لتوفير أساس تطوير موثوق وقابل للاستعادة.',
    },
  },
] as const;

export const pathFor = (locale: Locale, path = '') => `${locale === 'ar' ? '/ar' : ''}${path || '/'}`;
