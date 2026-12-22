export interface MemoryItem {
  id: number;
  label: string;
  src: string;
  fallbackSrc: string;
  caption?: string;
  date?: string;
}

/**
 * Centralized configuration for all 11 memory photographs (picture0 -> picture10).
 * Primary paths match the exact filenames currently present in public/memories/,
 * with fallbackSrc supporting standard .jpg naming if files are renamed later.
 * Optional caption and date fields are left empty to avoid inventing personal details.
 */
export const MEMORIES: readonly MemoryItem[] = [
  {
    id: 0,
    label: 'Picture 00',
    src: '/memories/picture0.jpg.jpeg',
    fallbackSrc: '/memories/picture0.jpg',
    caption: '',
    date: '',
  },
  {
    id: 1,
    label: 'Picture 01',
    src: '/memories/picture1.jpg.jpeg',
    fallbackSrc: '/memories/picture1.jpg',
    caption: '',
    date: '',
  },
  {
    id: 2,
    label: 'Picture 02',
    src: '/memories/picture2.jpg.jpeg',
    fallbackSrc: '/memories/picture2.jpg',
    caption: '',
    date: '',
  },
  {
    id: 3,
    label: 'Picture 03',
    src: '/memories/picture3.jpg.jpeg',
    fallbackSrc: '/memories/picture3.jpg',
    caption: '',
    date: '',
  },
  {
    id: 4,
    label: 'Picture 04',
    src: '/memories/picture4.jpg.jpeg',
    fallbackSrc: '/memories/picture4.jpg',
    caption: '',
    date: '',
  },
  {
    id: 5,
    label: 'Picture 05',
    src: '/memories/picture5.jpg.jpeg',
    fallbackSrc: '/memories/picture5.jpg',
    caption: '',
    date: '',
  },
  {
    id: 6,
    label: 'Picture 06',
    src: '/memories/picture6.jpg.jpeg',
    fallbackSrc: '/memories/picture6.jpg',
    caption: '',
    date: '',
  },
  {
    id: 7,
    label: 'Picture 07',
    src: '/memories/picture7.jpg.jpeg',
    fallbackSrc: '/memories/picture7.jpg',
    caption: '',
    date: '',
  },
  {
    id: 8,
    label: 'Picture 08',
    src: '/memories/picture8.jpg.jpeg',
    fallbackSrc: '/memories/picture8.jpg',
    caption: '',
    date: '',
  },
  {
    id: 9,
    label: 'Picture 09',
    src: '/memories/picture9.jpg.jpeg',
    fallbackSrc: '/memories/picture9.jpg',
    caption: '',
    date: '',
  },
  {
    id: 10,
    label: 'Picture 10',
    src: '/memories/picture10.jpg',
    fallbackSrc: '/memories/picture10.jpg.jpeg',
    caption: '',
    date: '',
  },
] as const;
