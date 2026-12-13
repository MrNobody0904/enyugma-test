// TODO: Replace all TBA and SAMPLE values with confirmed ENYUGMA edition details before launch.

export const SITE_META = {
  name: 'ENYUGMA',
  tagline: 'WHERE CULTURE MEETS CELEBRATION',
  presenterTag: 'IIIT BHAGALPUR · ANNUAL TECHNO-CULTURAL FEST',
  edition: 'EDITION TBA', // TODO: Set edition year/number
  datesDisplay: 'DATES TBA (3 DAYS)', // TODO: Set confirmed fest dates, e.g., "14–16 NOV 2026"
  // TODO: Set ISO target date for countdown when confirmed; null shows sample/TBA mode or sample future target
  countdownTargetIso: null as string | null,
  venueDisplay: 'IIIT BHAGALPUR CAMPUS',
  cityDisplay: 'BHAGALPUR, BIHAR',
  tickerItems: [
    'IIIT BHAGALPUR PRESENTS ENYUGMA — DATES TBA · SAMPLE PASSES OPEN',
    '12 SAMPLE EVENTS LISTED ACROSS TECH, CULTURAL, GAMING & ARTS',
    'PRO-SHOW HEADLINERS TO BE ANNOUNCED SOON · STAY TUNED',
    'CAMPUS AMBASSADOR APPLICATIONS OPEN · SAMPLE PORTAL LIVE',
  ],
  heroCtas: {
    primary: 'Register Now',
    secondary: 'Explore Events',
  },
  marqueeEvents: [
    { en: 'CODE MANDALA', hi: 'कोड मंडला' },
    { en: 'NRITYA UTSAV', hi: 'नृत्य उत्सव' },
    { en: 'ROBO DANGAL', hi: 'रोबो दंगल' },
    { en: 'CYBER CHAKRAVYUH', hi: 'साइबर चक्रव्यूह' },
    { en: 'RANGMANCH', hi: 'रंगमंच' },
    { en: 'SHASTRA VAAD', hi: 'शास्त्र वाद' },
    { en: 'KALAKRITI', hi: 'कलाकृति' },
    { en: 'SUR SANGAM', hi: 'सुर संगम' },
  ],
} as const;

export const NAV_LINKS = [
  { label: 'Events', to: '/events' },
  { label: 'Schedule', to: '/schedule' },
  { label: 'Sponsors', to: '/sponsors' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Team', to: '/team' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Contact', to: '/contact' },
] as const;

export const MOBILE_BAR_LINKS = [
  { label: 'Events', to: '/events' },
  { label: 'Schedule', to: '/schedule' },
  { label: 'Register', to: '/register' },
] as const;

export const ABOUT_COPY = {
  eyebrow: 'MANIFESTO · परिचय',
  title: 'ABOUT ENYUGMA',
  subtitleHi: 'कला, तकनीक और उत्सव का संगम',
  manifesto:
    'Printed in bold ink and built for three electric nights at IIIT Bhagalpur, ENYUGMA brings together engineers, artists, debaters, gamers, and performers under one festive awning. No sterile halls, no quiet corridors — just raw craft, fierce competition, and shared celebration.',
  etymologyLabel: 'MEANING OF ENYUGMA (PLACEHOLDER)',
  // TODO: Replace with the official linguistic breakdown / origin story of ENYUGMA
  etymologyText:
    'A confluence of "Enigma" and "Yugma" (युग्म — pair/union): the meeting of analytical code and expressive culture in one timeless Indian carnival.',
  stats: [
    { label: 'Expected Footfall', value: 5000, suffix: '+', note: 'SAMPLE ESTIMATE' },
    { label: 'Flagship Events', value: 12, suffix: '+', note: 'SAMPLE COUNT' },
    { label: 'Invited Colleges', value: 40, suffix: '+', note: 'SAMPLE ESTIMATE' },
    { label: 'Prize Pool', value: 0, displayOverride: 'TBA', note: 'PRIZE POOL TBA' },
  ],
} as const;

export const WORKSHOPS_SPOTLIGHT = {
  eyebrow: 'HANDS-ON LABS · कार्यशाला',
  title: 'WORKSHOPS & HACKATHON',
  subtitleHi: 'सीखो, बनाओ और मंच पर लाओ',
  badge: 'SAMPLE SPOTLIGHT · TODO: CONFIRM SPEAKERS',
  hackathon: {
    title: '24-HR DESIGN & CODE HACKATHON',
    tag: 'SAMPLE FLAGSHIP',
    duration: '24 HOURS (TBA)',
    seats: '40 TEAMS MAX (SAMPLE)',
    venue: 'TECH ARENA · TBA',
    summary:
      'Build working prototypes around civic tech, generative craft, and low-bandwidth Indian web tools. Mentors and problem statements announced at kickoff.',
    speakerSlot: 'MENTOR PANEL · TBA',
    ctaLabel: 'Register Team',
    ctaTo: '/register',
  },
  workshops: [
    {
      id: 'ws-1',
      title: 'TYPE & SCREEN-PRINT POSTER LAB',
      duration: '3 HRS · DAY 1',
      seats: '30 SEATS (SAMPLE)',
      speaker: 'GUEST PRINTMAKER · TBA',
      description: 'Hand-carved halftones, Devanagari lettering grids, and two-ink poster pulls.',
    },
    {
      id: 'ws-2',
      title: 'EMBEDDED AI & EDGE ROBOTICS',
      duration: '4 HRS · DAY 2',
      seats: '35 SEATS (SAMPLE)',
      speaker: 'INDUSTRY SPEAKER · TBA',
      description: 'From sensor fusion to real-time autonomous navigation on constrained hardware.',
    },
  ],
} as const;

export const AMBASSADOR_COPY = {
  eyebrow: 'CAMPUS NETWORK · दूत अभियान',
  title: 'BECOME A CAMPUS AMBASSADOR OR VOLUNTEER',
  subtitleHi: 'अपने कॉलेज में ENYUGMA का चेहरा बनें',
  description:
    'Lead contingents from your campus, unlock pass perks, and help run backstage ops, hospitality, and stage production during fest week.',
  perks: [
    'Official Certificate & Letter of Appreciation (TBA)',
    'Contingent Registration Perks & Merch Slot (TBA)',
    'Priority Backstage & Crew Briefing Access',
  ],
  ambassadorCta: 'Apply as Ambassador',
  volunteerCta: 'Join Core Volunteer Crew',
  ctaTo: '/contact?topic=ambassador',
} as const;

export const FOOTER_COPY = {
  description:
    'ENYUGMA — The Annual Techno-Cultural Festival of IIIT Bhagalpur. Vintage ink spirit, modern engineering craft.',
  quickLinksTitle: 'POSTER INDEX',
  legalNote: 'All dates, prize pools, sponsors & guest lineups marked TBA are placeholders.',
  replayIntroLabel: 'Replay intro',
  privacyLabel: 'Privacy & Code of Conduct',
  termsLabel: 'Rules & Refund Policy',
  copyright: '© ENYUGMA · IIIT BHAGALPUR ORGANIZING COMMITTEE',
  floatingHelpLabel: 'Need Help?',
  whatsappPlaceholderUrl: '#contact-whatsapp-tba', // TODO: Replace with official WhatsApp community invite link
  backToTopLabel: 'TOP',
} as const;

export const SECTION_TITLES = {
  proshows: {
    eyebrow: 'STAR NIGHTS · प्रमुख रात्रि',
    title: 'PRO-SHOWS & HEADLINERS',
    subtitleHi: 'सितारों से सजी तीन शामें',
  },
  events: {
    eyebrow: 'COMPETITIONS · प्रतियोगिताएं',
    title: 'EVENTS DIRECTORY',
    subtitleHi: 'बारह प्रमुख मुकाबले (SAMPLE)',
  },
  schedule: {
    eyebrow: 'TIMETABLE · कार्यक्रम सारिणी',
    title: '3-DAY SCHEDULE',
    subtitleHi: 'तीन दिनों का पूरा क्रम (SAMPLE)',
  },
  passes: {
    eyebrow: 'ENTRY TICKETS · प्रवेश पास',
    title: 'PASSES & REGISTRATION',
    subtitleHi: 'अपना उत्सव पास बुक करें',
  },
  sponsors: {
    eyebrow: 'PATRONS · प्रायोजक',
    title: 'SPONSORS & PARTNERS',
    subtitleHi: 'हमारे सहयोगी (TBA)',
  },
  gallery: {
    eyebrow: 'ARCHIVES · स्मृति पटल',
    title: 'PAST EDITIONS GALLERY',
    subtitleHi: 'पिछले उत्सवों की झलकियाँ',
  },
  team: {
    eyebrow: 'CREW · आयोजक मंडल',
    title: 'ORGANIZING TEAM',
    subtitleHi: 'मंच के पीछे की शक्ति (TBA)',
  },
  faq: {
    eyebrow: 'INFO DESK · अक्सर पूछे जाने वाले प्रश्न',
    title: 'FAQ & GUIDELINES',
    subtitleHi: 'नियम, पहचान पत्र और सहायता',
  },
  reach: {
    eyebrow: 'TRAVEL & STAY · यात्रा एवं आवास',
    title: 'HOW TO REACH & STAY',
    subtitleHi: 'कैंपस मार्ग, स्टेशन और ठहरने की व्यवस्था',
  },
  contact: {
    eyebrow: 'DISPATCH · संपर्क सूत्र',
    title: 'CONTACT & COMMUNITY',
    subtitleHi: 'हमसे सीधे जुड़ें (TBA)',
  },
  notFound: {
    eyebrow: 'LOST PRINT · पृष्ठ अनुपलब्ध',
    title: '404 — POSTER NOT FOUND',
    subtitleHi: 'यह पन्ना छपाई में नहीं मिला',
    message:
      'The ticket stub or page you asked for is missing from the press. Return to the main hoarding or browse all events.',
  },
} as const;

export const INTRO_COPY = {
  loaderLabel: 'PREPARING SCREEN-PRINT STAGE',
  skipLabel: 'SKIP',
  enterLabel: 'ENTER',
  replayAria: 'Replay ENYUGMA opening sequence',
  tagline: 'WHERE CULTURE MEETS CELEBRATION',
  presenter: 'IIIT BHAGALPUR PRESENTS',
} as const;

export const RETRO_SIGNAGE = {
  truckCrownTopLeft: 'उत्सव हमारा',
  truckCrownTopRight: 'रंग मंच तैयार',
  truckHornLine: 'ENYUGMA · OK · FEST',
  truckPermitLine: 'IIIT BHAGALPUR CARRIER PERMIT · EDITION TBA',
  heroWatermarkHi: 'उत्सव · ENYUGMA · संगम',
  proshowsCheekyStamp: 'डोंट बी शाय — STEP ON STAGE!',
  proshowsWatermarkHi: 'सुर · ताल · धमाका',
  eventsWatermarkHi: 'मुकाबला · कलाकृति',
  passesCheekyStamp: 'एक पास नहीं, ज़रूरत है!',
  aboutWatermarkHi: 'कला · तकनीक · युग्म',
} as const;
