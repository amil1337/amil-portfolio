import { PROFILE } from './profile'

export const CHAPTERS = {
  top: { id: 'top', number: '00', label: 'Home', subtitle: PROFILE.fullName },
  work: { id: 'work', number: '01', label: 'Projects', subtitle: 'Apps & websites' },
  story: { id: 'story', number: '02', label: 'About', subtitle: 'Baku to Ankara' },
  frames: { id: 'frames', number: '03', label: 'Photography', compactLabel: 'Photos', subtitle: 'Camera roll', tone: 'dark' },
  books: { id: 'books', number: '04', label: 'Books', subtitle: 'On my shelf' },
  contact: { id: 'contact', number: '05', label: 'Contact', subtitle: 'Find me online' },
} as const

export const CHAPTER_LIST = Object.values(CHAPTERS)
export const CV_BUTTON_LABEL = 'View CV for Amil Ibrahimli'

export const SECTION_COPY = {
  work: {
    heading: 'My latest projects',
    shortHeading: 'Latest projects',
  },
  story: {
    heading: 'From Baku to Bilkent',
    skillsIntro: 'I use Java for most of my coursework and Python for automation. I’ve also used tools like FastAPI and Playwright in project work, with AI supporting parts of the implementation.',
  },
  frames: {
    heading: 'Between classes',
    intro: 'Outside class, I occasionally take photos of places I visit and moments I want to remember.',
  },
  books: {
    heading: 'On my shelf',
    // Confirm the introduction with the owner before publishing the collection.
    intro: 'Some I finished in a weekend. Others have had the same bookmark for months.',
  },
  contact: {
    heading: 'Get in touch',
    intro: 'Have a question or want to say hello? You can reach me on LinkedIn or Telegram.',
  },
} as const
