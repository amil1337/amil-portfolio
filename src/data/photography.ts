export interface PhotoFrame {
  id: string
  src: string
  previewSrc?: string
  aspectRatio?: number
  title: string
  location: string
  caption: string
  alt: string
}

export const PHOTO_UI = {
  gallery: 'Photographs',
  loading: 'Loading photos…',
  error: 'This photo couldn’t load.',
  show: (number: number, total: number, title: string) => `Show photo ${number} of ${total}, ${title}`,
  enlarge: (title: string) => `Enlarge ${title}`,
}

export const PHOTOGRAPHY_FRAMES: PhotoFrame[] = [
  {
    id: 'frame-01',
    src: '/media/photography/photo_1_2026-12-11_05-13-38.jpg',
    previewSrc: '/media/photography/previews/photo_1_2026-12-11_05-13-38.webp',
    aspectRatio: 0.75,
    title: 'Inside El Camino',
    location: 'El Camino',
    caption: 'The plants got the best light in the room.',
    alt: 'Potted plants line a warmly lit shelf above small wooden tables in a café.',
  },
  {
    id: 'frame-02',
    src: '/media/photography/photo_2_2026-12-11_05-13-38.jpg',
    previewSrc: '/media/photography/previews/photo_2_2026-12-11_05-13-38.webp',
    aspectRatio: 0.75,
    title: 'City lights',
    location: 'Kentpark, Ankara',
    caption: 'A thin strip of pink between the city and the blue.',
    alt: 'Traffic moves along a city road at dusk, with two towers against a pink and blue sky.',
  },
  {
    id: 'frame-03',
    src: '/media/photography/photo_3_2026-12-11_05-13-38.jpg',
    previewSrc: '/media/photography/previews/photo_3_2026-12-11_05-13-38.webp',
    aspectRatio: 0.75,
    title: 'From the crowd',
    location: 'METU, Ankara',
    caption: 'Madrigal performs “Seni Dert Etmeler” live at METU.',
    alt: 'Musicians stand in red stage light and haze above the silhouettes of the audience.',
  },
  {
    id: 'frame-04',
    src: '/media/photography/photo_4_2026-12-11_05-13-38.jpg',
    previewSrc: '/media/photography/previews/photo_4_2026-12-11_05-13-38.webp',
    aspectRatio: 0.75,
    title: '04:38',
    location: 'Student Centre, Bilkent',
    caption: 'Pool table at Bilkent.',
    alt: 'A striped ball fills the foreground of a blue pool table, with a red ball in focus farther down.',
  },
  {
    id: 'frame-05',
    src: '/media/photography/photo_5_2026-12-11_05-13-38.jpg',
    previewSrc: '/media/photography/previews/photo_5_2026-12-11_05-13-38.webp',
    aspectRatio: 0.75,
    title: 'Before the midterm',
    location: 'Building A, Bilkent',
    caption: 'I read the prayer my mother sent me before my PHYS101 exam.',
    alt: 'Students cross a sunlit courtyard in front of a white campus building framed by trees.',
  },
  {
    id: 'frame-06',
    src: '/media/photography/photo_6_2026-12-11_05-13-38.jpg',
    previewSrc: '/media/photography/previews/photo_6_2026-12-11_05-13-38.webp',
    aspectRatio: 0.75,
    title: 'A short stop',
    location: 'Lerik, Azerbaijan',
    caption: 'The wings are easier to see than the legs.',
    alt: 'A slender green insect with transparent wings rests on a rusty rail over water.',
  },
  {
    id: 'frame-08',
    src: '/media/photography/photo_8_2026-12-11_05-13-38.jpg',
    previewSrc: '/media/photography/previews/photo_8_2026-12-11_05-13-38.webp',
    aspectRatio: 0.75,
    title: 'The last few flowers',
    location: 'Merkez Lojmanlar, Bilkent',
    caption: 'Mid-spring at Bilkent.',
    alt: 'A leaning tree with reddish blossoms stands beside parked cars and a pale residential building.',
  },
  {
    id: 'frame-09',
    src: '/media/photography/photo_9_2026-12-11_05-13-38.jpg',
    previewSrc: '/media/photography/previews/photo_9_2026-12-11_05-13-38.webp',
    aspectRatio: 1.3333333333333333,
    title: 'First week',
    location: 'GE100, Bilkent',
    caption: 'A shaded break with friends during my first week at Bilkent.',
    alt: 'Students sit in the shade on a lawn facing rows of colourful flags and activity stands.',
  },
  {
    id: 'frame-10',
    src: '/media/photography/photo_10_2026-12-11_05-13-38.jpg',
    previewSrc: '/media/photography/previews/photo_10_2026-12-11_05-13-38.webp',
    aspectRatio: 1.3333333333333333,
    title: 'Up in the back',
    location: 'Odeon, Bilkent',
    caption: 'From here you can see the whole orchestra and almost everyone who came to listen.',
    alt: 'An orchestra performs on a brightly lit stage below curved rows of seating in a dark amphitheatre.',
  },
]
