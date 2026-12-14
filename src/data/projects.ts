export interface ProjectItem {
  id: string
  title: string
  tagline: string
  summary: string
  engineeringNotes: string[]
  role: string
  category: 'Automation' | 'Web app' | 'Java' | 'Desktop app' | 'Client site'
  tech: string[]
  image: string
  logo?: string
  imageAlt: string
  website?: string
  github: string
  cv?: {
    tech: string[]
    summary: string
  }
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'whence',
    title: 'Whence',
    category: 'Automation',
    role: 'Personal project · Backend',
    tagline: 'Internship alerts from company careers pages.',
    summary: 'Give Whence a list of companies. It checks their careers pages and sends you a message when a new internship appears.',
    engineeringNotes: [
      'Playwright opens the careers pages, including ones that load their listings with JavaScript.',
      'Whence compares the listings it finds with the ones it’s already seen. An opening that’s still there tomorrow shouldn’t count as new.',
      'New listings go to Telegram or your email inbox, so you can go straight to the application.',
    ],
    tech: ['Python', 'FastAPI', 'Playwright', 'Turso', 'Gemini'],
    imageAlt: 'Whence homepage with a preview of internship alerts on a phone.',
    image: '/images/whence-preview.png',
    logo: '/images/whence-logo.png',
    website: 'https://whence.vercel.app',
    github: 'https://github.com/amil1337/whence',
    cv: {
      tech: ['Python', 'FastAPI', 'Playwright', 'Turso'],
      summary: 'Built a service that checks company careers pages for internships and sends new listings by email or Telegram.',
    },
  },
  {
    id: 'davamly',
    title: 'Davamly',
    category: 'Web app',
    role: 'Personal project · Full stack',
    tagline: 'A weekly view of everyday habits.',
    summary: 'Did I go to the gym twice this week or was that last week? Davamly keeps a weekly record of check-ins so I can look it up.',
    engineeringNotes: [
      'Add a habit and mark the days you do it.',
      'A JavaScript interface sends check-ins to a Spring Boot API. PostgreSQL keeps the history for each habit.',
      'The weekly view puts the days side by side. You can see the gaps as easily as the streaks.',
    ],
    tech: ['Java', 'Spring Boot', 'PostgreSQL', 'JavaScript'],
    imageAlt: 'Davamly homepage showing a fitness habit and a weekly progress chart.',
    image: '/images/davamly-preview.png',
    logo: '/images/davamly-logo.png',
    website: 'https://davamly.vercel.app',
    github: 'https://github.com/amil1337/davamly',
    cv: {
      tech: ['Java', 'Spring Boot', 'PostgreSQL', 'JavaScript'],
      summary: 'Built a web app that records daily check-ins and shows weekly progress for each habit.',
    },
  },
  {
    id: 'bank-management',
    title: 'Bank Management App',
    category: 'Java',
    role: 'Backend developer',
    tagline: 'A command-line banking simulation in Java.',
    summary: 'A small banking app where you can open an account, move money and check the transaction history. I used it to work out where the rules for a transfer belong.',
    engineeringNotes: [
      'The command line collects the account details and amount. The banking service decides whether the transfer can go ahead.',
      'A transfer between two accounts is one request at the prompt, but it affects two balances and a transaction record.',
      'Separate repositories handle users, accounts and transactions. The service calls those interfaces without writing SQL itself.',
    ],
    tech: ['Java', 'Maven', 'PostgreSQL', 'Supabase'],
    imageAlt: 'Architecture diagram linking the command line to the banking service, repositories and database.',
    image: '/images/bank-architecture.png',
    github: 'https://github.com/amil1337/bank-management-app',
    cv: {
      tech: ['Java', 'Maven', 'PostgreSQL', 'JDBC'],
      summary: 'Separated account and transfer logic from database access in a command-line banking application.',
    },
  },
  {
    id: 'examcore',
    title: 'ExamCore',
    category: 'Desktop app',
    role: 'CS102 team project · Bilkent University',
    tagline: 'Timed quizzes for teachers and students.',
    summary: 'Our CS102 team built a desktop app for running exams. Teachers set up a class and assign a quiz. Students take it against the clock.',
    engineeringNotes: [
      'A teacher creates a classroom and sets up an exam for the students in it.',
      'Students open the exam in JavaFX and see how much time they have left as they work.',
      'SQLite stores the records locally so the class can review results after the exam.',
    ],
    tech: ['Java', 'JavaFX', 'Maven', 'SQLite'],
    imageAlt: 'ExamCore wordmark beside a blue puzzle-piece logo.',
    image: '/images/examcore-preview.png',
    github: 'https://github.com/NamazovMete/ExamCore',
    cv: {
      tech: ['Java', 'JavaFX', 'Maven', 'SQLite'],
      summary: 'Worked on a CS102 team to build a desktop application for classroom management and timed exams.',
    },
  },
  {
    id: 'mirvana-furniture',
    title: 'Mirvana Furniture',
    category: 'Client site',
    role: 'Frontend developer',
    tagline: 'A furniture catalogue organised by room.',
    summary: 'A customer might know they need a sofa long before they know the name of a collection. I built the storefront around the rooms people are furnishing.',
    engineeringNotes: [
      'The homepage shows the furniture in a finished room, giving visitors a sense of scale.',
      'The header groups furniture by room and product type.',
      'The search overlay suggests matching products as you type.',
    ],
    tech: ['HTML', 'CSS', 'JavaScript'],
    imageAlt: 'Mirvana Furniture storefront with a furnished living room and room categories across the header.',
    image: '/images/mirvana-furniture.png',
    github: 'https://github.com/amil1337/furnitureShop',
  },
  {
    id: 'mirvana-group',
    title: 'Mirvana Group',
    category: 'Client site',
    role: 'Frontend developer',
    tagline: 'A portfolio for a custom furniture studio.',
    summary: 'Mirvana Group takes custom orders. I built a site where people can look through previous work and get in touch about a piece of their own.',
    engineeringNotes: [
      'The opening screen pairs a custom furniture introduction with a link to the contact page.',
      'Visitors can browse finished projects or read about the services the studio offers.',
      'The phone number stays in the header, one step away from the project photos.',
    ],
    tech: ['HTML', 'CSS', 'JavaScript'],
    imageAlt: 'Mirvana Group homepage preview with a blue armchair and a yellow lamp against a pale wall.',
    image: '/images/mirvana-group.png',
    github: 'https://github.com/amil1337/MirvanaGroup',
  },
]
