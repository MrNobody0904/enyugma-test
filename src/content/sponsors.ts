// TODO: Replace all TBA sponsor plates and brochure URL with confirmed sponsor logos and PDF brochure.

export type SponsorTier = 'Title' | 'Powered By' | 'Associate' | 'Partner';

export interface SponsorPlate {
  id: string;
  tier: SponsorTier;
  subCategory?: 'Media' | 'Food' | 'Gifting';
  name: string;
  nameHi: string;
  tagline: string;
  logoSpec: string;
  websiteUrl: string;
}

export const SPONSOR_TIERS: SponsorPlate[] = [
  {
    id: 'sp-title-1',
    tier: 'Title',
    name: 'TITLE SPONSOR · TBA',
    nameHi: 'मुख्य प्रायोजक',
    tagline: 'Presenting Partner Slot Available',
    logoSpec: '400x160px Monochrome/Duotone SVG or WebP',
    websiteUrl: '/contact?topic=sponsor',
  },
  {
    id: 'sp-pow-1',
    tier: 'Powered By',
    name: 'POWERED BY · TBA',
    nameHi: 'सह-प्रायोजक',
    tagline: 'Lead Technology / Youth Brand Slot',
    logoSpec: '320x130px Monochrome SVG or WebP',
    websiteUrl: '/contact?topic=sponsor',
  },
  {
    id: 'sp-pow-2',
    tier: 'Powered By',
    name: 'CO-POWERED BY · TBA',
    nameHi: 'सह-प्रायोजक',
    tagline: 'Co-Presenting Partner Slot',
    logoSpec: '320x130px Monochrome SVG or WebP',
    websiteUrl: '/contact?topic=sponsor',
  },
  {
    id: 'sp-assoc-1',
    tier: 'Associate',
    name: 'ASSOCIATE PARTNER · TBA',
    nameHi: 'संबद्ध साझेदार',
    tagline: 'Track & Arena Sponsor Slot',
    logoSpec: '260x110px SVG or WebP',
    websiteUrl: '/contact?topic=sponsor',
  },
  {
    id: 'sp-assoc-2',
    tier: 'Associate',
    name: 'ASSOCIATE PARTNER · TBA',
    nameHi: 'संबद्ध साझेदार',
    tagline: 'Workshop & Hackathon Sponsor Slot',
    logoSpec: '260x110px SVG or WebP',
    websiteUrl: '/contact?topic=sponsor',
  },
  {
    id: 'sp-part-media',
    tier: 'Partner',
    subCategory: 'Media',
    name: 'MEDIA PARTNER · TBA',
    nameHi: 'मीडिया साझेदार',
    tagline: 'Print, Campus Radio & Digital Coverage',
    logoSpec: '220x100px SVG or WebP',
    websiteUrl: '/contact?topic=sponsor',
  },
  {
    id: 'sp-part-food',
    tier: 'Partner',
    subCategory: 'Food',
    name: 'FOOD & CHAI PARTNER · TBA',
    nameHi: 'खान-पान साझेदार',
    tagline: 'Fest Bazaar & Night Canteen Slot',
    logoSpec: '220x100px SVG or WebP',
    websiteUrl: '/contact?topic=sponsor',
  },
  {
    id: 'sp-part-gift',
    tier: 'Partner',
    subCategory: 'Gifting',
    name: 'GIFTING PARTNER · TBA',
    nameHi: 'उपहार साझेदार',
    tagline: 'Winner Hampers & Delegate Kits',
    logoSpec: '220x100px SVG or WebP',
    websiteUrl: '/contact?topic=sponsor',
  },
];

export const SPONSOR_CTA = {
  heading: 'BACK THE CARNIVAL',
  copy: 'Put your brand in front of thousands of engineering, design, and cultural talent across campus hoardings, live stages, and digital passes.',
  ctaLabel: 'Become a Sponsor',
  brochureLabel: 'Download Brochure (TBA)',
  brochureNote: 'TODO: Replace with official ENYUGMA_Sponsorship_Brochure.pdf in /public/assets/',
} as const;
