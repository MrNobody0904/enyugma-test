// TODO: Replace all 12 SAMPLE events, fees, prize pools, dates, venues, and coordinator details with confirmed data.

export type EventCategory =
  | 'Technical'
  | 'Cultural'
  | 'Gaming and Esports'
  | 'Literary'
  | 'Fine Arts'
  | 'Fun and Informal'
  | 'Workshops';

export interface Coordinator {
  name: string;
  role: string;
  phone: string; // TODO: Confirmed phone number
  whatsapp: string; // TODO: Confirmed WhatsApp link/number
}

export interface FestEvent {
  id: string;
  slug: string;
  title: string;
  titleHi: string;
  category: EventCategory;
  isSample: boolean;
  participation: 'Solo' | 'Team';
  teamSizeLabel: string;
  feeLabel: string; // e.g., 'TBA (Sample: Free)' or 'TBA'
  isFreeSample: boolean;
  prizePool: string; // Always TBA until confirmed
  day: 'Day 1' | 'Day 2' | 'Day 3';
  dateDisplay: string;
  timeDisplay: string;
  venue: string;
  shortDesc: string;
  description: string;
  rounds: string[];
  rules: string[];
  eligibility: string;
  rulebookNote: string;
  coordinators: Coordinator[];
  imageSpec: string; // Required replacement dimensions comment/label
}

export const EVENT_CATEGORIES: EventCategory[] = [
  'Technical',
  'Cultural',
  'Gaming and Esports',
  'Literary',
  'Fine Arts',
  'Fun and Informal',
  'Workshops',
];

export const SAMPLE_EVENTS: FestEvent[] = [
  {
    id: 'evt-01',
    slug: 'code-mandala',
    title: 'CODE MANDALA',
    titleHi: 'कोड मंडला',
    category: 'Technical',
    isSample: true,
    participation: 'Team',
    teamSizeLabel: '1–3 Members (Sample)',
    feeLabel: 'TBA',
    isFreeSample: true,
    prizePool: 'TBA',
    day: 'Day 1',
    dateDisplay: 'Day 1 · Date TBA',
    timeDisplay: '10:00 AM – 01:30 PM (Sample)',
    venue: 'Auditorium Lab · TBA',
    shortDesc: 'Algorithmic problem-solving sprint inspired by geometric symmetry and precision.',
    description:
      'SAMPLE EVENT: Solve escalating data-structure and algorithmic puzzles across two timed rounds without external AI code-gen tools.',
    rounds: [
      'Round 1 (Sample): 45-minute rapid-fire debugging & logic prelims.',
      'Round 2 (Sample): 2-hour competitive coding finale on campus systems.',
    ],
    rules: [
      'Valid college photo ID required at check-in.',
      'Standard C++, Java, and Python compilers provided.',
      'Internet access restricted to the judging portal.',
    ],
    eligibility: 'Undergraduate & postgraduate students with valid college ID.',
    rulebookNote: 'SAMPLE RULEBOOK · TODO: Attach official PDF rulebook link',
    coordinators: [
      { name: 'Tech Lead (TBA)', role: 'Event Head', phone: '+91 00000 00000', whatsapp: '#' },
    ],
    imageSpec: '800x500px WebP/AVIF duotone banner',
  },
  {
    id: 'evt-02',
    slug: 'robo-dangal',
    title: 'ROBO DANGAL',
    titleHi: 'रोबो दंगल',
    category: 'Technical',
    isSample: true,
    participation: 'Team',
    teamSizeLabel: '2–5 Members (Sample)',
    feeLabel: 'TBA (Paid Pass Sample)',
    isFreeSample: false,
    prizePool: 'TBA',
    day: 'Day 2',
    dateDisplay: 'Day 2 · Date TBA',
    timeDisplay: '02:00 PM – 06:00 PM (Sample)',
    venue: 'Central Akhara Arena · TBA',
    shortDesc: 'Wired or wireless bots battle for ring dominance in a knockout arena.',
    description:
      'SAMPLE EVENT: Custom-built combat and push bots face off inside a reinforced timber-and-steel ring in 3-minute knockout bouts.',
    rounds: [
      'Bot Inspection & Weigh-in (Sample)',
      'Group Knockouts & Grand Finale (Sample)',
    ],
    rules: [
      'Weight class & voltage caps strictly enforced at inspection.',
      'No flame, fluid, or projectile weapons allowed.',
      'Teams must bring their own spare batteries and chargers.',
    ],
    eligibility: 'Inter-college engineering and diploma teams.',
    rulebookNote: 'SAMPLE RULEBOOK · TODO: Attach official PDF rulebook link',
    coordinators: [
      { name: 'Robotics Coordinator (TBA)', role: 'Arena Lead', phone: '+91 00000 00000', whatsapp: '#' },
    ],
    imageSpec: '800x500px WebP/AVIF duotone banner',
  },
  {
    id: 'evt-03',
    slug: 'cyber-chakravyuh',
    title: 'CYBER CHAKRAVYUH',
    titleHi: 'साइबर चक्रव्यूह',
    category: 'Technical',
    isSample: true,
    participation: 'Team',
    teamSizeLabel: '1–2 Members (Sample)',
    feeLabel: 'TBA',
    isFreeSample: true,
    prizePool: 'TBA',
    day: 'Day 2',
    dateDisplay: 'Day 2 · Date TBA',
    timeDisplay: '10:30 AM – 02:30 PM (Sample)',
    venue: 'Systems Block · TBA',
    shortDesc: 'Jeopardy-style Capture The Flag covering web security, crypto, and forensics.',
    description:
      'SAMPLE EVENT: Break ciphers, inspect packet dumps, and uncover sandbox vulnerabilities to breach seven concentric security layers.',
    rounds: [
      'Layer 1–4: Web, OSINT & Cryptography (Sample)',
      'Layer 5–7: Reverse Engineering & Binary Exploitation (Sample)',
    ],
    rules: [
      'Attacking the scoring infrastructure results in immediate disqualification.',
      'Only personal laptops without automated brute-force scanners permitted.',
    ],
    eligibility: 'Open to all registered fest participants.',
    rulebookNote: 'SAMPLE RULEBOOK · TODO: Attach official PDF rulebook link',
    coordinators: [
      { name: 'InfoSec Lead (TBA)', role: 'CTF Admin', phone: '+91 00000 00000', whatsapp: '#' },
    ],
    imageSpec: '800x500px WebP/AVIF duotone banner',
  },
  {
    id: 'evt-04',
    slug: 'nritya-utsav',
    title: 'NRITYA UTSAV',
    titleHi: 'नृत्य उत्सव',
    category: 'Cultural',
    isSample: true,
    participation: 'Team',
    teamSizeLabel: '6–16 Members (Sample)',
    feeLabel: 'TBA (Paid Pass Sample)',
    isFreeSample: false,
    prizePool: 'TBA',
    day: 'Day 1',
    dateDisplay: 'Day 1 · Date TBA',
    timeDisplay: '05:30 PM – 08:30 PM (Sample)',
    venue: 'Main Kala Manch · TBA',
    shortDesc: 'High-energy group choreography showcase blending folk, classical, and street.',
    description:
      'SAMPLE EVENT: Campus dance crews take the main stage with thematic choreography, costume craft, and live lighting cues.',
    rounds: [
      'Video Screening Prelims (Sample)',
      'Main Stage Live Finale · 6–8 Min Slot (Sample)',
    ],
    rules: [
      'Audio tracks must be submitted in MP3/WAV 24 hours prior.',
      'Props requiring fire, water, or sharp edges are prohibited.',
    ],
    eligibility: 'College dance societies and independent student crews.',
    rulebookNote: 'SAMPLE RULEBOOK · TODO: Attach official PDF rulebook link',
    coordinators: [
      { name: 'Cultural Sec (TBA)', role: 'Stage Lead', phone: '+91 00000 00000', whatsapp: '#' },
    ],
    imageSpec: '800x500px WebP/AVIF duotone banner',
  },
  {
    id: 'evt-05',
    slug: 'sur-sangam',
    title: 'SUR SANGAM',
    titleHi: 'सुर संगम',
    category: 'Cultural',
    isSample: true,
    participation: 'Solo',
    teamSizeLabel: 'Solo Vocal + 1 Accompanist (Sample)',
    feeLabel: 'TBA',
    isFreeSample: true,
    prizePool: 'TBA',
    day: 'Day 2',
    dateDisplay: 'Day 2 · Date TBA',
    timeDisplay: '04:00 PM – 06:30 PM (Sample)',
    venue: 'Sangeet Courtyard · TBA',
    shortDesc: 'Solo singing contest spanning semi-classical, indie, and retro cinema classics.',
    description:
      'SAMPLE EVENT: Celebrate timeless vocal phrasing with acoustic accompaniment or clean karaoke backing tracks.',
    rounds: [
      'Unplugged Audition Round · 3 Min (Sample)',
      'Evening Finale · 5 Min (Sample)',
    ],
    rules: [
      'Auto-tune or pre-recorded lead vocals strictly disallowed.',
      'Lyrics must adhere to festival decency guidelines.',
    ],
    eligibility: 'Open to all students holding a Fest Pass or Day Pass.',
    rulebookNote: 'SAMPLE RULEBOOK · TODO: Attach official PDF rulebook link',
    coordinators: [
      { name: 'Music Club Head (TBA)', role: 'Coordinator', phone: '+91 00000 00000', whatsapp: '#' },
    ],
    imageSpec: '800x500px WebP/AVIF duotone banner',
  },
  {
    id: 'evt-06',
    slug: 'rangmanch-nukkad',
    title: 'RANGMANCH NUKKAD',
    titleHi: 'रंगमंच नुक्कड़',
    category: 'Cultural',
    isSample: true,
    participation: 'Team',
    teamSizeLabel: '8–18 Members (Sample)',
    feeLabel: 'TBA (Paid Pass Sample)',
    isFreeSample: false,
    prizePool: 'TBA',
    day: 'Day 3',
    dateDisplay: 'Day 3 · Date TBA',
    timeDisplay: '11:00 AM – 02:00 PM (Sample)',
    venue: 'Open Chowk · TBA',
    shortDesc: 'Street theatre performed in the round with dholak beats and sharp satire.',
    description:
      'SAMPLE EVENT: Unamplified voices, bold formations, and socially resonant scripts delivered in an open-air courtyard.',
    rounds: ['Single Direct Stage Showcase · 15 Min Performance + 2 Min Setup (Sample)'],
    rules: [
      'No electronic microphones or pre-recorded audio permitted.',
      'Only acoustic percussion and hand-painted placards allowed.',
    ],
    eligibility: 'College dramatics teams with valid IDs.',
    rulebookNote: 'SAMPLE RULEBOOK · TODO: Attach official PDF rulebook link',
    coordinators: [
      { name: 'Dramatics Lead (TBA)', role: 'Chowk Coordinator', phone: '+91 00000 00000', whatsapp: '#' },
    ],
    imageSpec: '800x500px WebP/AVIF duotone banner',
  },
  {
    id: 'evt-07',
    slug: 'valorant-showdown',
    title: 'TACTICAL SHOWDOWN',
    titleHi: 'रणभूमि ई-स्पोर्ट्स',
    category: 'Gaming and Esports',
    isSample: true,
    participation: 'Team',
    teamSizeLabel: '5 Players + 1 Sub (Sample)',
    feeLabel: 'TBA (Paid Pass Sample)',
    isFreeSample: false,
    prizePool: 'TBA',
    day: 'Day 1',
    dateDisplay: 'Day 1 · Date TBA',
    timeDisplay: '11:00 AM – 05:00 PM (Sample)',
    venue: 'Esports Pit · TBA',
    shortDesc: '5v5 LAN bracket tournament with live shoutcasting and double-elimination finals.',
    description:
      'SAMPLE EVENT: Squads compete on standard tournament rulesets in a fast-paced LAN & hybrid bracket.',
    rounds: [
      'Best-of-1 Group Brackets (Sample)',
      'Best-of-3 LAN Semis & Grand Final (Sample)',
    ],
    rules: [
      'Players may bring personal mouse, keyboard, and IEMs.',
      'Zero tolerance for smurfing, macros, or third-party overlays.',
    ],
    eligibility: 'Registered student squads (inter-college permitted).',
    rulebookNote: 'SAMPLE RULEBOOK · TODO: Attach official PDF rulebook link',
    coordinators: [
      { name: 'Esports Marshal (TBA)', role: 'Tournament Admin', phone: '+91 00000 00000', whatsapp: '#' },
    ],
    imageSpec: '800x500px WebP/AVIF duotone banner',
  },
  {
    id: 'evt-08',
    slug: 'retro-arcade-gauntlet',
    title: 'ARCADE GAUNTLET',
    titleHi: 'आर्केड संग्राम',
    category: 'Gaming and Esports',
    isSample: true,
    participation: 'Solo',
    teamSizeLabel: 'Solo Entry (Sample)',
    feeLabel: 'TBA',
    isFreeSample: true,
    prizePool: 'TBA',
    day: 'Day 3',
    dateDisplay: 'Day 3 · Date TBA',
    timeDisplay: '01:00 PM – 04:30 PM (Sample)',
    venue: 'Esports Pit · TBA',
    shortDesc: '1v1 fighting & racing console brackets inspired by 90s neighborhood parlours.',
    description:
      'SAMPLE EVENT: Step up to the cabinet for rapid-fire 1v1 controller brackets across classic fighting and time-trial titles.',
    rounds: ['Single-Elimination Knockout Ladder (Sample)'],
    rules: [
      'Standard console controllers provided; personal fight-sticks allowed.',
      '10-minute grace window before match forfeit.',
    ],
    eligibility: 'All fest pass holders.',
    rulebookNote: 'SAMPLE RULEBOOK · TODO: Attach official PDF rulebook link',
    coordinators: [
      { name: 'Console Host (TBA)', role: 'Coordinator', phone: '+91 00000 00000', whatsapp: '#' },
    ],
    imageSpec: '800x500px WebP/AVIF duotone banner',
  },
  {
    id: 'evt-09',
    slug: 'shastra-vaad',
    title: 'SHASTRA VAAD',
    titleHi: 'शास्त्र वाद',
    category: 'Literary',
    isSample: true,
    participation: 'Team',
    teamSizeLabel: '2 Speakers (Sample)',
    feeLabel: 'TBA',
    isFreeSample: true,
    prizePool: 'TBA',
    day: 'Day 2',
    dateDisplay: 'Day 2 · Date TBA',
    timeDisplay: '11:30 AM – 03:00 PM (Sample)',
    venue: 'Sabha Hall · TBA',
    shortDesc: 'Bilingual parliamentary debate in English & Hindi on tech, ethics, and culture.',
    description:
      'SAMPLE EVENT: Sharp rebuttals, witty points of information, and structured arguments evaluated by seasoned adjudicators.',
    rounds: [
      'Motion Release & 20-Min Prep (Sample)',
      'Finals Parliamentary Debate (Sample)',
    ],
    rules: [
      'No internet devices allowed during motion preparation.',
      'Rebuttals capped at 4 minutes per speaker.',
    ],
    eligibility: 'Cross-college teams allowed.',
    rulebookNote: 'SAMPLE RULEBOOK · TODO: Attach official PDF rulebook link',
    coordinators: [
      { name: 'LitSoc Rep (TBA)', role: 'Chief Adjudicator', phone: '+91 00000 00000', whatsapp: '#' },
    ],
    imageSpec: '800x500px WebP/AVIF duotone banner',
  },
  {
    id: 'evt-10',
    slug: 'kalakriti-poster-press',
    title: 'KALAKRITI PRESS',
    titleHi: 'कलाकृति पोस्टर',
    category: 'Fine Arts',
    isSample: true,
    participation: 'Solo',
    teamSizeLabel: 'Solo Artist (Sample)',
    feeLabel: 'TBA',
    isFreeSample: true,
    prizePool: 'TBA',
    day: 'Day 1',
    dateDisplay: 'Day 1 · Date TBA',
    timeDisplay: '02:00 PM – 05:00 PM (Sample)',
    venue: 'Chitra Verandah · TBA',
    shortDesc: 'Hand-painted retro cinema & truck-art poster competition on A2 cartridge sheets.',
    description:
      'SAMPLE EVENT: Create a bold two-to-four color festival placard using poster colors, brushes, and custom Devanagari or Latin lettering.',
    rounds: ['3-Hour Live Studio Painting (Sample)'],
    rules: [
      'A2 sheets supplied at venue; bring your own brushes and paints.',
      'Theme prompt revealed at the start bell.',
    ],
    eligibility: 'Open to all registered attendees.',
    rulebookNote: 'SAMPLE RULEBOOK · TODO: Attach official PDF rulebook link',
    coordinators: [
      { name: 'Fine Arts Head (TBA)', role: 'Studio Lead', phone: '+91 00000 00000', whatsapp: '#' },
    ],
    imageSpec: '800x500px WebP/AVIF duotone banner',
  },
  {
    id: 'evt-11',
    slug: 'gully-treasure-hunt',
    title: 'CHAKRA TREASURE HUNT',
    titleHi: 'चक्र खोज',
    category: 'Fun and Informal',
    isSample: true,
    participation: 'Team',
    teamSizeLabel: '3–4 Members (Sample)',
    feeLabel: 'TBA',
    isFreeSample: true,
    prizePool: 'TBA',
    day: 'Day 3',
    dateDisplay: 'Day 3 · Date TBA',
    timeDisplay: '10:00 AM – 01:00 PM (Sample)',
    venue: 'Campus Clocktower · TBA',
    shortDesc: 'Campus-wide riddle race with printed matchbox clues and cipher checkpoints.',
    description:
      'SAMPLE EVENT: Decode vintage matchbox riddles, track hidden stamps across campus landmarks, and beat the clock to the final vault.',
    rounds: ['7-Checkpoint Campus Dash (Sample)'],
    rules: [
      'No motorized vehicles allowed inside campus tracks.',
      'All team members must check in together at each clue booth.',
    ],
    eligibility: 'All fest participants.',
    rulebookNote: 'SAMPLE RULEBOOK · TODO: Attach official PDF rulebook link',
    coordinators: [
      { name: 'Informals Lead (TBA)', role: 'Game Master', phone: '+91 00000 00000', whatsapp: '#' },
    ],
    imageSpec: '800x500px WebP/AVIF duotone banner',
  },
  {
    id: 'evt-12',
    slug: 'poster-print-workshop',
    title: 'TYPE & SCREEN-PRINT LAB',
    titleHi: 'मुद्रण कार्यशाला',
    category: 'Workshops',
    isSample: true,
    participation: 'Solo',
    teamSizeLabel: 'Solo Seat (Sample)',
    feeLabel: 'TBA (Workshop Pass)',
    isFreeSample: false,
    prizePool: 'Certificate (Sample)',
    day: 'Day 1',
    dateDisplay: 'Day 1 · Date TBA',
    timeDisplay: '11:00 AM – 02:00 PM (Sample)',
    venue: 'Design Studio · TBA',
    shortDesc: 'Hands-on typography & screen-print poster workshop using flat inks and halftones.',
    description:
      'SAMPLE WORKSHOP: Learn layout proportions, Devanagari display pairing, and two-layer ink registration in an interactive 3-hour studio session.',
    rounds: ['Guided Studio Build & Print Pull (Sample)'],
    rules: [
      'Limited to 30 seats on first-registered basis.',
      'Aprons and squeegees provided at the studio.',
    ],
    eligibility: 'Open to beginners and design enthusiasts.',
    rulebookNote: 'SAMPLE WORKSHOP GUIDE · TODO: Confirm speaker & syllabus',
    coordinators: [
      { name: 'Workshop Lead (TBA)', role: 'Studio Host', phone: '+91 00000 00000', whatsapp: '#' },
    ],
    imageSpec: '800x500px WebP/AVIF duotone banner',
  },
];
