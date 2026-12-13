// TODO: Confirm official festival rules, ID guidelines, refund terms, and accommodation policy.

export interface FaqItem {
  id: string;
  category: 'General' | 'Rules & Code of Conduct' | 'ID & Entry' | 'Refund Policy' | 'Accommodation';
  question: string;
  answer: string;
}

export const SAMPLE_FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'General',
    question: 'SAMPLE FAQ: Who can participate in ENYUGMA?',
    answer:
      'Students from any recognized college or university with a valid institutional photo ID card can register for passes, competitions, and workshops. Specific event eligibility is listed on each event page.',
  },
  {
    id: 'faq-2',
    category: 'ID & Entry',
    question: 'SAMPLE FAQ: What ID documents are mandatory at the campus gate?',
    answer:
      'Carry your original physical college ID card along with a government-issued photo ID (Aadhaar, Driving Licence, or Passport) and your downloaded ENYUGMA QR pass. Screenshots without QR verification may be delayed.',
  },
  {
    id: 'faq-3',
    category: 'Rules & Code of Conduct',
    question: 'SAMPLE FAQ: What is the campus Code of Conduct during fest hours?',
    answer:
      'ENYUGMA maintains a strict zero-tolerance policy toward harassment, substance possession, property damage, or unsportsmanlike conduct. Security and student marshals reserve the right to revoke passes without refund for violations.',
  },
  {
    id: 'faq-4',
    category: 'Refund Policy',
    question: 'SAMPLE FAQ: Are festival passes or team registration fees refundable?',
    answer:
      'Once issued, fest passes and competition slots are generally non-refundable and non-transferable unless an event is cancelled by the organizing committee. Final refund terms will be published alongside confirmed pricing (TBA).',
  },
  {
    id: 'faq-5',
    category: 'Accommodation',
    question: 'SAMPLE FAQ: Is hostel or guest-house accommodation available for outstation teams?',
    answer:
      'Yes, limited campus hostel slots and partner stays are arranged for outstation contingents opting for the Workshop + Stay Combo or requesting stay in advance. Check-in rules and curfew timings will be shared upon confirmation (TBA).',
  },
  {
    id: 'faq-6',
    category: 'Rules & Code of Conduct',
    question: 'SAMPLE FAQ: Can one person register for multiple events on the same day?',
    answer:
      'Yes, provided event schedules do not clash. Use the 3-Day Schedule page and download .ics reminders to verify slot timings before locking in multiple competitions.',
  },
];

export const POLICY_SUMMARIES = [
  {
    title: 'CODE OF CONDUCT (SAMPLE)',
    points: [
      'Respect fellow participants, volunteers, judges, and campus property.',
      'Bags are subject to routine gate screening; prohibited items will be confiscated.',
      'Decision of event judges and fest marshals is final.',
    ],
  },
  {
    title: 'ID & WRISTBAND POLICY (SAMPLE)',
    points: [
      'Physical College ID + Govt ID + QR Pass required for wristband issuance.',
      'Tampered or torn wristbands become invalid for re-entry.',
      'Pro-Show arena gates close 30 minutes after headline act start (TBA).',
    ],
  },
  {
    title: 'REFUND & CANCELLATION (SAMPLE)',
    points: [
      'Passes are non-refundable except in case of full fest cancellation.',
      'Duplicate payment disputes resolved within 7–10 working days (TBA).',
    ],
  },
] as const;
