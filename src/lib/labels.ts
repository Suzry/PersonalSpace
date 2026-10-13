import type { Locale } from './portfolio';

const labels = {
  en: {
    about: 'About', experience: 'Experience', education: 'Education',
    projects: 'Selected projects', writing: 'Writing', contact: 'Contact',
    activity: 'GitHub activity', contributionChart: 'GitHub contribution graph',
    githubProfile: 'View GitHub profile',
    publicActivity: 'Publicly visible activity',
    contributionsYear: '{count} contributions in the last year',
    contributionsYearFallback: 'Contributions in the last year',
    contributionsFuture: ', and many more to come',
    countContributions: 'Learn how we count contributions',
    contributionLevels: 'Contribution activity from less to more', less: 'Less', more: 'More',
    navigation: 'Main navigation', skip: 'Skip to content',
    theme: 'Dark theme', draft: 'Portfolio draft',
    draftTitle: 'A personal space, taking shape.',
    draftIntro: 'A place for work, experience, and ideas. The details are still being written.',
    draftNote: 'Personal details and work have not been added yet.',
    footer: 'A work in progress.',
  },
  ar: {
    about: 'نبذة', experience: 'الخبرة', education: 'التعليم',
    projects: 'مشاريع مختارة', writing: 'كتابات', contact: 'تواصل',
    activity: 'نشاط GitHub', contributionChart: 'رسم مساهمات GitHub',
    githubProfile: 'عرض الملف على GitHub',
    publicActivity: 'النشاط الظاهر للعامة',
    contributionsYear: '{count} مساهمة خلال العام الماضي',
    contributionsYearFallback: 'المساهمات خلال العام الماضي',
    contributionsFuture: '، والقادم أكثر',
    countContributions: 'تعرّف على كيفية احتساب المساهمات',
    contributionLevels: 'مستويات المساهمة من الأقل إلى الأكثر', less: 'أقل', more: 'أكثر',
    navigation: 'التنقل الرئيسي', skip: 'انتقل إلى المحتوى',
    theme: 'المظهر الداكن', draft: 'مسودة الموقع الشخصي',
    draftTitle: 'مساحة شخصية قيد التكوين.',
    draftIntro: 'مساحة للعمل والخبرات والأفكار. ما زالت التفاصيل قيد الكتابة.',
    draftNote: 'لم تُضف التفاصيل الشخصية والأعمال بعد.',
    footer: 'قيد الإعداد.',
  },
};

export function getLabels(locale: Locale) {
  return labels[locale];
}
