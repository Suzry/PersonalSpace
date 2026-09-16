export type Locale = 'en' | 'ar';

export interface Link {
  label: string;
  href: string;
}

export interface Experience {
  title: string;
  organization: string;
  period: string;
  description: string;
  highlights?: string[];
}

export interface Project {
  title: string;
  description: string;
  technologies?: string[];
  links?: Link[];
}

export interface Writing {
  title: string;
  href: string;
  /** ISO date, e.g. YYYY-MM-DD. */
  date: string;
  publication?: string;
}

export interface Portfolio {
  /** Keep true until all content is real and ready to publish. */
  draft: boolean;
  locale: Locale;
  name: string;
  initials?: string;
  focus: string;
  location?: string;
  introduction: string[];
  links: Link[];
  resume?: Link;
  portrait?: { src: string; alt: string };
  githubUsername?: string;
  experience: Experience[];
  education: Experience[];
  projects: Project[];
  writing: Writing[];
  contact?: { text: string; links: Link[] };
}

/** Fail early on unfinished publication content and unsafe or empty links. */
export function validatePortfolio(portfolio: Portfolio): void {
  const links = [
    ...portfolio.links,
    ...(portfolio.resume ? [portfolio.resume] : []),
    ...portfolio.projects.flatMap((project) => project.links ?? []),
    ...portfolio.writing.map((entry) => ({ label: entry.title, href: entry.href })),
    ...(portfolio.contact?.links ?? []),
  ];

  for (const link of links) {
    const href = link.href.trim();
    const localFile = /^\/(?!\/)[^\s\\?#]+(?:[?#][^\s\\]*)?$/.test(href);
    let external = false;
    try {
      const url = new URL(href);
      external = ['https:', 'http:'].includes(url.protocol) ||
        (url.protocol === 'mailto:' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(url.pathname));
    } catch { /* A local asset does not need to be an absolute URL. */ }
    if (!link.label.trim() || (!localFile && !external)) {
      throw new Error(`Provide a descriptive label and a real URL for link: ${link.label || '(unnamed)'}`);
    }
  }

  for (const entry of portfolio.writing) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(entry.date) ||
      Number.isNaN(Date.parse(entry.date)) ||
      new Date(entry.date).toISOString().slice(0, 10) !== entry.date) {
      throw new Error(`Use a valid YYYY-MM-DD date for writing: ${entry.title}`);
    }
  }

  if (!portfolio.draft) {
    if (!portfolio.name.trim() || !portfolio.focus.trim() ||
      !portfolio.introduction.some((paragraph) => paragraph.trim())) {
      throw new Error('Before publishing, provide your name, professional focus, and introduction.');
    }
    if (!portfolio.links.length && !portfolio.contact?.links.length &&
      !portfolio.projects.some((project) => project.links?.length)) {
      throw new Error('Before publishing, provide at least one contact or work link.');
    }
  }
}
