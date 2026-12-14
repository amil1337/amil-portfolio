export const COURSES = {
  CS101: { label: 'CS101', url: 'https://catalog.bilkent.edu.tr/course/c11101.html' },
  CS102: { label: 'CS102', url: 'https://catalog.bilkent.edu.tr/course/c11102.html' },
  CS211: { label: 'CS211', url: 'https://catalog.bilkent.edu.tr/course/c11211.html' },
  CS223: { label: 'CS223', url: 'https://catalog.bilkent.edu.tr/course/c11223.html' },
  CS299: { label: 'CS299', url: 'https://catalog.bilkent.edu.tr/course/c11299.html' },
} as const

export const INTERNSHIP_COURSE_LABEL = 'CS299 summer internship course at Bilkent'

interface EducationItem {
  id: string
  institution: string
  degree: string
  period: string
  location: string
  details: string
  logo: string
  courseLinks?: (keyof typeof COURSES)[]
}

interface Scholarship {
  id: string
  title: string
  organization: string
  summary: string
  tuitionNote?: string
  logo: string
  accentBg?: string
}

interface SkillGroup {
  category: string
  items: string[]
}

interface SocialLink {
  label: string
  handle: string
  href: string
  accessibleLabel: string
}

export const SOCIALS = {
  github: {
    label: 'GitHub',
    handle: '@amil1337',
    href: 'https://github.com/amil1337',
    accessibleLabel: 'View Amil’s code on GitHub',
  },
  linkedin: {
    label: 'LinkedIn',
    handle: '/in/amilibrahimli',
    href: 'https://www.linkedin.com/in/amilibrahimli',
    accessibleLabel: 'Connect with Amil on LinkedIn',
  },
  telegram: {
    label: 'Telegram',
    handle: '@amilIbrahimli',
    href: 'https://t.me/amilIbrahimli',
    accessibleLabel: 'Message Amil on Telegram',
  },
} satisfies Record<string, SocialLink>

export const PROFILE = {
  firstName: 'Amil',
  lastName: 'Ibrahimli',
  fullName: 'Amil Ibrahimli',
  clockCity: 'Ankara',
  currentCity: 'Ankara, Türkiye',
  timezone: 'Europe/Istanbul',
  portrait: '/images/amil-profile.jpg',
  heroPortrait: '/images/profile-hero.webp',
  socials: Object.values(SOCIALS),
  hero: {
    location: 'Baku → Ankara',
    availability: 'Summer internship',
    role: 'Computer Engineering at Bilkent',
    intro: 'I’m looking for a backend internship.',
    projectIntroBeforeLink: 'I wrote a ',
    projectIntroAfterLink: ' to help me find one.',
  },
  bio: {
    paragraphs: [
      'I’m a second-year Computer Engineering student in Ankara. I moved here from Baku. I’m into cars, bikes, cats, and spending time in nature.',
      'At Bilkent, I started working in Java in CS101 and CS102. For our final project, I worked with my team to build ExamCore, a Java desktop app for classroom management and timed exams. I’m also studying data structures in CS211 and digital design in CS223.',
      'These days, I’m exploring different tools and technologies to prepare for a backend internship. For my CS299 summer internship, I hope to join a backend team, learn from code reviews, and see what other developers notice that I miss.',
    ],
  },
} as const

export const SCHOOLS = {
  bilkent: { institution: 'Bilkent University', location: PROFILE.currentCity },
  lyceum: { institution: 'Physics, Mathematics and Informatics Lyceum', location: 'Baku, Azerbaijan' },
} as const

export const EDUCATION: EducationItem[] = [
  {
    id: 'bilkent',
    ...SCHOOLS.bilkent,
    degree: 'BSc in Computer Engineering',
    period: 'In progress',
    details: 'Java programming and object-oriented design, including a team project to build a desktop exam app.',
    logo: '/images/bilkent-logo.png',
    courseLinks: ['CS101', 'CS102', 'CS211', 'CS223', 'CS299'],
  },
  {
    id: 'fritl',
    ...SCHOOLS.lyceum,
    institution: SCHOOLS.lyceum.institution + ' (FRITL)',
    degree: 'Secondary education',
    period: 'Graduated',
    details: 'I studied physics, maths and informatics in Baku before moving to Ankara for university.',
    logo: '/images/fritl-logo.png',
  },
]

export const SCHOLARSHIPS: Scholarship[] = [
  {
    id: 'state-program',
    title: 'State Program for Study Abroad',
    organization: 'Ministry of Science and Education of the Republic of Azerbaijan',
    summary: 'I received a government scholarship to study abroad.',
    logo: '/images/ministry-logo.png',
  },
  {
    id: 'div-academy',
    title: 'Frontend Development Scholarship',
    organization: 'DIV Academy',
    summary: 'The scholarship covered 60% of my frontend development course fees.',
    tuitionNote: '60% of tuition',
    logo: '/images/div-academy-logo.png',
    accentBg: '#d0e967',
  },
]

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Backend',
    items: ['Java', 'Spring Boot', 'Python', 'FastAPI'],
  },
  {
    category: 'Databases',
    items: ['SQL', 'PostgreSQL', 'MySQL', 'SQLite', 'Turso', 'Supabase'],
  },
  {
    category: 'Interfaces',
    items: ['HTML', 'CSS', 'JavaScript', 'Tailwind CSS', 'Bootstrap', 'JavaFX', 'Figma'],
  },
  {
    category: 'Development tools',
    items: ['Git', 'GitHub', 'Maven', 'Playwright', 'Gemini'],
  },
]
