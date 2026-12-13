// TODO: Replace archive placeholder plates and video reel slot with real past-edition WebP/AVIF photos & reel URL.

export interface GalleryItem {
  id: string;
  year: string;
  title: string;
  caption: string;
  category: string;
  aspect: 'tall' | 'wide' | 'square';
  photoSpec: string;
}

export const GALLERY_YEARS = ['ALL', 'EDITION I (SAMPLE)', 'EDITION II (SAMPLE)'] as const;

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    year: 'EDITION II (SAMPLE)',
    title: 'MAIN KALA MANCH CROWD',
    caption: 'Sample Archive Plate · Opening night stage floodlights and contingent banners.',
    category: 'Pro-Show',
    aspect: 'wide',
    photoSpec: '1200x800px WebP/AVIF (duotone treatment applied)',
  },
  {
    id: 'gal-2',
    year: 'EDITION II (SAMPLE)',
    title: 'ROBO DANGAL SPARKS',
    caption: 'Sample Archive Plate · Quarter-final bout inside the timber arena.',
    category: 'Technical',
    aspect: 'tall',
    photoSpec: '800x1100px WebP/AVIF (duotone treatment applied)',
  },
  {
    id: 'gal-3',
    year: 'EDITION II (SAMPLE)',
    title: 'NRITYA UTSAV FINALE',
    caption: 'Sample Archive Plate · Folk-fusion formation on Day 1.',
    category: 'Cultural',
    aspect: 'square',
    photoSpec: '900x900px WebP/AVIF (duotone treatment applied)',
  },
  {
    id: 'gal-4',
    year: 'EDITION I (SAMPLE)',
    title: 'MIDNIGHT HACKATHON SPRINT',
    caption: 'Sample Archive Plate · 03:00 AM prototype debugging tables.',
    category: 'Technical',
    aspect: 'wide',
    photoSpec: '1200x800px WebP/AVIF (duotone treatment applied)',
  },
  {
    id: 'gal-5',
    year: 'EDITION I (SAMPLE)',
    title: 'NUKKAD NATAK CHOWK',
    caption: 'Sample Archive Plate · Unamplified street theatre surrounded by audience ring.',
    category: 'Cultural',
    aspect: 'tall',
    photoSpec: '800x1100px WebP/AVIF (duotone treatment applied)',
  },
  {
    id: 'gal-6',
    year: 'EDITION I (SAMPLE)',
    title: 'HAND-PAINTED POSTER WALL',
    caption: 'Sample Archive Plate · Kalakriti studio showcase at Chitra Verandah.',
    category: 'Fine Arts',
    aspect: 'square',
    photoSpec: '900x900px WebP/AVIF (duotone treatment applied)',
  },
];

export const VIDEO_REEL_SLOT = {
  eyebrow: 'AFTERMOVIE SLOT · चलचित्र',
  title: 'FESTIVAL VIDEO REEL (PLACEHOLDER)',
  description:
    'Drop in the official aftermovie embed or self-hosted MP4/WebM highlight reel (1920x1080) before launch.',
  specs: 'TODO: Replace with YouTube/Vimeo embed or /public/assets/aftermovie.mp4',
} as const;
