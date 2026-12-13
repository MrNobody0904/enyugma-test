// TODO: Replace TBA artist names, genres, dates, and placeholder poster dimensions with confirmed lineup.

export interface ProShowSlot {
  id: string;
  nightLabel: string;
  artistName: string;
  genre: string;
  titleHi: string;
  dateTime: string;
  stage: string;
  posterSpec: string;
  teaserCopy: string;
}

export const PRO_SHOWS: ProShowSlot[] = [
  {
    id: 'pro-1',
    nightLabel: 'NIGHT 01 · OPENING',
    artistName: 'HEADLINER ACT · TBA',
    genre: 'INDIE / FUSION LIVE (TBA)',
    titleHi: 'प्रथम संध्या — कलाकार अघोषित',
    dateTime: 'DAY 1 · 07:30 PM (TBA)',
    stage: 'MAIN KALA MANCH',
    posterSpec: '600x800px Film-Poster Artwork',
    teaserCopy: 'Opening night live ensemble under the painted hoarding lights. Lineup reveal coming soon.',
  },
  {
    id: 'pro-2',
    nightLabel: 'NIGHT 02 · CRESCENDO',
    artistName: 'STAR ARTIST · TBA',
    genre: 'BOLLYWOOD / ELECTRO SET (TBA)',
    titleHi: 'द्वितीय संध्या — मुख्य आकर्षण',
    dateTime: 'DAY 2 · 08:00 PM (TBA)',
    stage: 'MAIN KALA MANCH',
    posterSpec: '600x800px Film-Poster Artwork',
    teaserCopy: 'High-decibel arena set blending classic melodies with synth-driven festival energy.',
  },
  {
    id: 'pro-3',
    nightLabel: 'NIGHT 03 · FINALE',
    artistName: 'CLOSING NIGHT · TBA',
    genre: 'COMEDY & BAND NIGHT (TBA)',
    titleHi: 'तृतीय संध्या — महासमापन',
    dateTime: 'DAY 3 · 07:30 PM (TBA)',
    stage: 'MAIN KALA MANCH',
    posterSpec: '600x800px Film-Poster Artwork',
    teaserCopy: 'Stand-up showcase and closing rock-folk jam to bring down the curtain.',
  },
];
