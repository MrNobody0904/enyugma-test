// TODO: Replace pass prices, inclusions, and validity rules with confirmed ticketing tiers.

export interface FestPass {
  id: string;
  code: string;
  name: string;
  nameHi: string;
  priceLabel: string; // TBA + sample note
  badge: string;
  validity: string;
  perks: string[];
  recommended?: boolean;
}

export const PASSES: FestPass[] = [
  {
    id: 'early-bird',
    code: 'TICKET-01',
    name: 'EARLY BIRD PASS',
    nameHi: 'प्रारंभिक प्रवेश पत्र',
    priceLabel: 'PRICE TBA',
    badge: 'LIMITED SAMPLE TIER',
    validity: 'All 3 Days (TBA)',
    perks: [
      'Full campus entry across Day 1, 2 & 3',
      'Access to general technical & cultural events',
      'Priority queue for Pro-Show gates',
    ],
  },
  {
    id: 'day-pass',
    code: 'TICKET-02',
    name: 'SINGLE DAY PASS',
    nameHi: 'एक दिवसीय पास',
    priceLabel: 'PRICE TBA',
    badge: 'FLEXIBLE ENTRY',
    validity: 'Any 1 Chosen Day (TBA)',
    perks: [
      'Full-day campus & arena access for chosen date',
      'Participate in same-day open informal events',
      'Same-evening Pro-Show entry included (TBA)',
    ],
  },
  {
    id: 'fest-pass',
    code: 'TICKET-03',
    name: 'ALL-ACCESS FEST PASS',
    nameHi: 'संपूर्ण उत्सव पास',
    priceLabel: 'PRICE TBA',
    badge: 'MOST POPULAR',
    validity: 'All 3 Days + Pro-Shows',
    recommended: true,
    perks: [
      'All 3 days entry + all 3 Pro-Show nights',
      'Eligibility for flagship competitions (per rules)',
      'Digital QR pass & souvenir wristband at gate',
    ],
  },
  {
    id: 'combo-pass',
    code: 'TICKET-04',
    name: 'WORKSHOP + STAY COMBO',
    nameHi: 'कार्यशाला एवं आवास पैक',
    priceLabel: 'PRICE TBA',
    badge: 'OUTSTATION COMBO',
    validity: '3 Days + 1 Workshop + Stay Slot',
    perks: [
      'Includes All-Access Fest Pass benefits',
      '1 reserved Workshop seat (subject to capacity)',
      'Campus accommodation & meal voucher slot (TBA)',
    ],
  },
];
