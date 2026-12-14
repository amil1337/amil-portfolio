import { SCHOOLS, SOCIALS } from './profile'

export const CV = {
  subtitle: 'Computer Engineering student · Bilkent University',
  objective: 'Second-year Computer Engineering student seeking a summer backend internship. My projects include a Python service that monitors job listings and a habit tracker built with Spring Boot and PostgreSQL.',
  contacts: [SOCIALS.linkedin, SOCIALS.github, SOCIALS.telegram],
  education: [
    {
      ...SCHOOLS.bilkent,
      details: 'BSc in Computer Engineering, Year 2 · Java programming and object-oriented design',
    },
    {
      ...SCHOOLS.lyceum,
      details: 'Secondary education · Physics, mathematics and informatics',
    },
  ],
  skills: [
    { category: 'Languages', items: ['Java', 'Python', 'SQL', 'JavaScript', 'C++'] },
    { category: 'Frameworks & libraries', items: ['Spring Boot', 'FastAPI', 'JavaFX', 'Playwright'] },
    { category: 'Databases', items: ['PostgreSQL', 'SQLite', 'MySQL'] },
    { category: 'Tools', items: ['Git', 'GitHub', 'Maven'] },
  ],
} as const
