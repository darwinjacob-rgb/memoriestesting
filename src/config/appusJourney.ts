import type { MemoryItem } from './memories';

/**
 * Centralized configuration for APPU'S JOURNEY photographs in
 * public/memories/appus-journey/ (journey0 through journey5).
 * Kept separate from the Phase 2 memories gallery.
 */
export const APPUS_JOURNEY_IMAGES: readonly MemoryItem[] = [
  {
    id: 0,
    label: 'Journey 00',
    src: '/memories/appus-journey/journey0.jpg.jpeg',
    fallbackSrc: '/memories/appus-journey/journey0.jpg',
  },
  {
    id: 1,
    label: 'Journey 01',
    src: '/memories/appus-journey/journey1.jpg.jpeg',
    fallbackSrc: '/memories/appus-journey/journey1.jpg',
  },
  {
    id: 2,
    label: 'Journey 02',
    src: '/memories/appus-journey/journey2.jpg.jpeg',
    fallbackSrc: '/memories/appus-journey/journey2.jpg',
  },
  {
    id: 3,
    label: 'Journey 03',
    src: '/memories/appus-journey/journey3.jpg.jpeg',
    fallbackSrc: '/memories/appus-journey/journey3.jpg',
  },
  {
    id: 4,
    label: 'Journey 04',
    src: '/memories/appus-journey/journey4.jpg.jpeg',
    fallbackSrc: '/memories/appus-journey/journey4.jpg',
  },
  {
    id: 5,
    label: 'Journey 05',
    src: '/memories/appus-journey/journey5.jpg.jpeg',
    fallbackSrc: '/memories/appus-journey/journey5.jpg',
  },
] as const;
