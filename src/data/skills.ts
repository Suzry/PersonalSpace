// Tools from portfolio projects, supplied CVs, and requested skill additions.
export const skills = [
  {
    category: { en: 'Frontend development', ar: 'تطوير الواجهات' },
    tools: ['React', 'TypeScript', 'Astro', 'HTML', 'CSS'],
  },
  {
    category: { en: 'Backend & APIs', ar: 'تطوير الأنظمة وواجهات API' },
    tools: ['Java', 'Spring Boot', 'Python', 'FastAPI', 'NestJS', 'Laravel', 'Oracle APEX', 'REST APIs'],
  },
  {
    category: { en: 'AI & machine learning', ar: 'الذكاء الاصطناعي وتعلّم الآلة' },
    tools: [
      'Python', 'scikit-learn', 'pandas', 'Hugging Face',
      'Random Forest Regression', 'Model Evaluation',
      'Chronological Holdout', 'Baseline Comparison', 'Rolling-Origin Validation',
      'MAE', 'RMSE', 'R²',
    ],
  },
  {
    category: { en: 'Databases & data', ar: 'قواعد البيانات والبيانات' },
    tools: ['PostgreSQL', 'Oracle Database', 'PL/SQL', 'Prisma', 'SQLite', 'SQLModel'],
  },
  {
    category: { en: 'Software testing', ar: 'اختبارات البرمجيات' },
    tools: [
      'PHPUnit', 'Pest', 'Mockery',
      'JUnit', 'Mockito', 'Spring Boot Test', 'MockMvc',
      'pytest', 'Vitest', 'Postman', 'API integration testing',
    ],
  },
  {
    category: { en: 'Development workflow', ar: 'أدوات العمل والتطوير' },
    tools: ['Git', 'GitHub', 'Docker'],
  },
] as const;
