import type { Portfolio } from '../lib/portfolio';

// Profile and project details are grounded in the connected GitHub account.
// See CONTENT.md for sources and details still to fill in.
export const portfolio: Portfolio = {
  draft: true,
  locale: 'en',
  name: 'Suzry',
  githubUsername: 'Suzry',
  focus: 'Software Engineer | Full-Stack Development',
  introduction: [
    'I build projects that turn practical problems into software, from hotel operations to tools for exploring personal data.',
    'My work includes Roomify, a hotel management platform; Exampulse, a command-line tool for exploring sleep and recovery around exams; and Huroof, an Arabic letter-board game.',
  ],
  links: [
    { label: 'GitHub', href: 'https://github.com/Suzry' },
  ],
  experience: [],
  education: [],
  projects: [
    {
      title: 'Roomify',
      description:
        'A hotel management platform that brings reservations, guest services, billing, and staff operations together. It pairs a React interface with a Spring Boot backend and a Python service for forecasting and pricing analysis, with Arabic and English support.',
      technologies: ['Java', 'Spring Boot', 'React', 'PostgreSQL', 'Python', 'FastAPI'],
      links: [
        { label: 'View source', href: 'https://github.com/yqwz1/roomify-hotel-management' },
      ],
    },
    {
      title: 'Exampulse',
      description:
        'A command-line tool for comparing sleep and recovery around exams against a personal baseline. It brings WHOOP data or Apple Health exports together with an exam schedule in a local SQLite database and produces terminal reports.',
      technologies: ['Python', 'SQLite', 'WHOOP API'],
      links: [
        { label: 'View source', href: 'https://github.com/Suzry/exampulse' },
      ],
    },
    {
      title: 'Huroof',
      description:
        'An Arabic letter-board game built around a hexagonal grid. Two teams claim cells to connect opposite sides of the board, with automatic detection of a winning path and a layout that adapts to different screen sizes.',
      technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
      links: [
        { label: 'View source', href: 'https://github.com/Suzry/huroof' },
      ],
    },
  ],
  writing: [],
  contact: {
    text: 'Explore more of my work on GitHub.',
    links: [
      { label: 'GitHub', href: 'https://github.com/Suzry' },
    ],
  },
};
