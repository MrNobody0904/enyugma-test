// TODO: Replace all TBA campus coordinates, railway/airport distances, parking rules, emails, phones, and social URLs.

export const REACH_DATA = {
  campusName: 'IIIT BHAGALPUR CAMPUS (SABOUR)',
  addressLine: 'Indian Institute of Information Technology Bhagalpur, Sabour, Bhagalpur, Bihar 813210',
  mapsUrl: 'https://maps.google.com/?q=IIIT+Bhagalpur',
  staticMapSpec: '960x540px Static Printed Campus Map WebP/AVIF',
  transit: [
    {
      label: 'NEAREST RAILWAY STATION',
      value: 'Bhagalpur Junction (BGP) / Sabour (SBO)',
      detail: 'Auto-rickshaws, e-rickshaws & fest shuttle desks planned at main station exits (TBA).',
    },
    {
      label: 'NEAREST AIRPORTS',
      value: 'Deoghar (DGH) · Patna (PAT) · Darbhanga (DBR)',
      detail: 'Well-connected by rail and highway into Bhagalpur; inter-city transit notes TBA.',
    },
    {
      label: 'PARKING & GATE ACCESS',
      value: 'IIIT Bhagalpur Main Gate · Visitor Parking TBA',
      detail: 'Two-wheeler & contingent bus parking near Main Gate; pass holders enter via Gate 1.',
    },
  ],
  accommodation: [
    {
      title: 'ON-CAMPUS HOSTEL BLOCKS (TBA)',
      detail: 'Shared student accommodation with bedding & basic mess access for outstation participants.',
    },
    {
      title: 'PARTNER GUEST HOUSES (TBA)',
      detail: 'Curated nearby budget stays within 3–5 km of campus for faculty & teams.',
    },
  ],
  campusMapNote: 'CAMPUS ARENA MAP SLOT · TODO: Insert printable campus wayfinding graphic (1200x800px)',
} as const;

export const CONTACT_DATA = {
  emails: [
    { label: 'General & Registrations', value: 'hello-tba@enyugma.example.com' },
    { label: 'Sponsorships & Media', value: 'sponsors-tba@enyugma.example.com' },
    { label: 'Hospitality & Outstation', value: 'stay-tba@enyugma.example.com' },
  ],
  phones: [
    { label: 'Convener Desk (TBA)', value: '+91 00000 00001' },
    { label: 'Registration Helpdesk (TBA)', value: '+91 00000 00002' },
  ],
  socials: [
    { label: 'Instagram', handle: '@enyugma.fest (TBA)', url: '#instagram-tba' },
    { label: 'YouTube', handle: 'ENYUGMA Official (TBA)', url: '#youtube-tba' },
    { label: 'LinkedIn', handle: 'ENYUGMA Fest (TBA)', url: '#linkedin-tba' },
    { label: 'X (Twitter)', handle: '@enyugma_fest (TBA)', url: '#x-tba' },
    { label: 'WhatsApp Community', handle: 'Fest Updates Group (TBA)', url: '#whatsapp-tba' },
  ],
} as const;
