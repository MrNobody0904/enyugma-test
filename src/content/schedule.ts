import type { EventCategory } from './events';

// TODO: Replace 3-day SAMPLE schedule with confirmed dates, timestamps, and venues.
export interface ScheduleSlot {
  id: string;
  day: 'Day 1' | 'Day 2' | 'Day 3';
  time: string;
  startIsoSample: string; // Sample ISO for .ics generation (TODO: Update year/date)
  endIsoSample: string;
  title: string;
  titleHi: string;
  category: EventCategory | 'Pro-Show';
  venue: string;
  eventSlug?: string;
  note: string;
}

export const SCHEDULE_DAYS: Array<{ key: 'Day 1' | 'Day 2' | 'Day 3'; label: string; dateNote: string }> = [
  { key: 'Day 1', label: 'DAY 01 · OPENING', dateNote: 'Date TBA (Sample)' },
  { key: 'Day 2', label: 'DAY 02 · CRESCENDO', dateNote: 'Date TBA (Sample)' },
  { key: 'Day 3', label: 'DAY 03 · FINALE', dateNote: 'Date TBA (Sample)' },
];

export const SCHEDULE_VENUES = [
  'All Venues',
  'Main Kala Manch · TBA',
  'Auditorium Lab · TBA',
  'Central Akhara Arena · TBA',
  'Esports Pit · TBA',
  'Open Chowk · TBA',
] as const;

export const SAMPLE_SCHEDULE: ScheduleSlot[] = [
  {
    id: 'sch-1',
    day: 'Day 1',
    time: '09:30 AM – 10:30 AM',
    startIsoSample: '2026-11-14T09:30:00',
    endIsoSample: '2026-11-14T10:30:00',
    title: 'INAUGURAL LAMP & POSTER UNVEILING',
    titleHi: 'उद्घाटन समारोह',
    category: 'Pro-Show',
    venue: 'Main Kala Manch · TBA',
    note: 'SAMPLE SLOT · Ribbon ceremony & fest briefing.',
  },
  {
    id: 'sch-2',
    day: 'Day 1',
    time: '10:00 AM – 01:30 PM',
    startIsoSample: '2026-11-14T10:00:00',
    endIsoSample: '2026-11-14T13:30:00',
    title: 'CODE MANDALA',
    titleHi: 'कोड मंडला',
    category: 'Technical',
    venue: 'Auditorium Lab · TBA',
    eventSlug: 'code-mandala',
    note: 'SAMPLE SLOT · Competitive coding prelims & finale.',
  },
  {
    id: 'sch-3',
    day: 'Day 1',
    time: '11:00 AM – 02:00 PM',
    startIsoSample: '2026-11-14T11:00:00',
    endIsoSample: '2026-11-14T14:00:00',
    title: 'TYPE & SCREEN-PRINT LAB',
    titleHi: 'मुद्रण कार्यशाला',
    category: 'Workshops',
    venue: 'Auditorium Lab · TBA',
    eventSlug: 'poster-print-workshop',
    note: 'SAMPLE SLOT · Hands-on workshop (30 seats).',
  },
  {
    id: 'sch-4',
    day: 'Day 1',
    time: '05:30 PM – 08:30 PM',
    startIsoSample: '2026-11-14T17:30:00',
    endIsoSample: '2026-11-14T20:30:00',
    title: 'NRITYA UTSAV & PRO-SHOW NIGHT 1',
    titleHi: 'नृत्य उत्सव एवं प्रथम रात्रि',
    category: 'Cultural',
    venue: 'Main Kala Manch · TBA',
    eventSlug: 'nritya-utsav',
    note: 'SAMPLE SLOT · Dance finals followed by Headliner TBA.',
  },
  {
    id: 'sch-5',
    day: 'Day 2',
    time: '10:30 AM – 02:30 PM',
    startIsoSample: '2026-11-15T10:30:00',
    endIsoSample: '2026-11-15T14:30:00',
    title: 'CYBER CHAKRAVYUH (CTF)',
    titleHi: 'साइबर चक्रव्यूह',
    category: 'Technical',
    venue: 'Auditorium Lab · TBA',
    eventSlug: 'cyber-chakravyuh',
    note: 'SAMPLE SLOT · 4-hour security challenge.',
  },
  {
    id: 'sch-6',
    day: 'Day 2',
    time: '11:30 AM – 03:00 PM',
    startIsoSample: '2026-11-15T11:30:00',
    endIsoSample: '2026-11-15T15:00:00',
    title: 'SHASTRA VAAD DEBATE',
    titleHi: 'शास्त्र वाद',
    category: 'Literary',
    venue: 'Open Chowk · TBA',
    eventSlug: 'shastra-vaad',
    note: 'SAMPLE SLOT · Bilingual parliamentary finals.',
  },
  {
    id: 'sch-7',
    day: 'Day 2',
    time: '02:00 PM – 06:00 PM',
    startIsoSample: '2026-11-15T14:00:00',
    endIsoSample: '2026-11-15T18:00:00',
    title: 'ROBO DANGAL',
    titleHi: 'रोबो दंगल',
    category: 'Technical',
    venue: 'Central Akhara Arena · TBA',
    eventSlug: 'robo-dangal',
    note: 'SAMPLE SLOT · Combat bot knockouts.',
  },
  {
    id: 'sch-8',
    day: 'Day 2',
    time: '07:30 PM – 10:00 PM',
    startIsoSample: '2026-11-15T19:30:00',
    endIsoSample: '2026-11-15T22:00:00',
    title: 'HEADLINER CONCERT NIGHT 2 (TBA)',
    titleHi: 'संगीत संध्या (TBA)',
    category: 'Pro-Show',
    venue: 'Main Kala Manch · TBA',
    note: 'SAMPLE SLOT · Artist lineup TBA.',
  },
  {
    id: 'sch-9',
    day: 'Day 3',
    time: '10:00 AM – 01:00 PM',
    startIsoSample: '2026-11-16T10:00:00',
    endIsoSample: '2026-11-16T13:00:00',
    title: 'CHAKRA TREASURE HUNT',
    titleHi: 'चक्र खोज',
    category: 'Fun and Informal',
    venue: 'Open Chowk · TBA',
    eventSlug: 'gully-treasure-hunt',
    note: 'SAMPLE SLOT · Campus-wide riddle race.',
  },
  {
    id: 'sch-10',
    day: 'Day 3',
    time: '11:00 AM – 02:00 PM',
    startIsoSample: '2026-11-16T11:00:00',
    endIsoSample: '2026-11-16T14:00:00',
    title: 'RANGMANCH NUKKAD',
    titleHi: 'रंगमंच नुक्कड़',
    category: 'Cultural',
    venue: 'Open Chowk · TBA',
    eventSlug: 'rangmanch-nukkad',
    note: 'SAMPLE SLOT · Street theatre showcase.',
  },
  {
    id: 'sch-11',
    day: 'Day 3',
    time: '01:00 PM – 04:30 PM',
    startIsoSample: '2026-11-16T13:00:00',
    endIsoSample: '2026-11-16T16:30:00',
    title: 'ARCADE GAUNTLET',
    titleHi: 'आर्केड संग्राम',
    category: 'Gaming and Esports',
    venue: 'Esports Pit · TBA',
    eventSlug: 'retro-arcade-gauntlet',
    note: 'SAMPLE SLOT · Console 1v1 brackets.',
  },
  {
    id: 'sch-12',
    day: 'Day 3',
    time: '07:00 PM – 10:30 PM',
    startIsoSample: '2026-11-16T19:00:00',
    endIsoSample: '2026-11-16T22:30:00',
    title: 'GRAND FINALE & VALEDICTORY (TBA)',
    titleHi: 'महासमापन एवं पुरस्कार वितरण',
    category: 'Pro-Show',
    venue: 'Main Kala Manch · TBA',
    note: 'SAMPLE SLOT · Closing night headliner TBA.',
  },
];
