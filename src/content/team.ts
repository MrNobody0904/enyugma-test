// TODO: Replace TBA member names, portraits, and contact links with confirmed organizing committee data.

export type TeamGroup = 'Faculty Coordinators' | 'Core Committee' | 'Department Heads';

export interface TeamMember {
  id: string;
  group: TeamGroup;
  name: string;
  role: string;
  roleHi: string;
  department: string;
  quote: string;
  contactPlaceholder: string;
  photoSpec: string;
}

export const TEAM_GROUPS: TeamGroup[] = [
  'Faculty Coordinators',
  'Core Committee',
  'Department Heads',
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'tm-1',
    group: 'Faculty Coordinators',
    name: 'FACULTY ADVISOR 01 · TBA',
    role: 'Dean / Faculty Patron',
    roleHi: 'संकायाध्यक्ष संरक्षक',
    department: 'Student Affairs (TBA)',
    quote: 'Guiding student craft, campus safety, and academic synergy.',
    contactPlaceholder: 'faculty-coord-tba@enyugma.example.com',
    photoSpec: '400x480px WebP/AVIF portrait (duotone applied)',
  },
  {
    id: 'tm-2',
    group: 'Faculty Coordinators',
    name: 'FACULTY ADVISOR 02 · TBA',
    role: 'Cultural & Tech Convener',
    roleHi: 'संयोजक',
    department: 'Cultural Council (TBA)',
    quote: 'Overseeing inter-college hospitality and stage standards.',
    contactPlaceholder: 'convener-tba@enyugma.example.com',
    photoSpec: '400x480px WebP/AVIF portrait (duotone applied)',
  },
  {
    id: 'tm-3',
    group: 'Core Committee',
    name: 'FEST CONVENER · TBA',
    role: 'Overall Fest Convener',
    roleHi: 'उत्सव प्रमुख',
    department: 'Core Secretariat',
    quote: 'Keeping the press rolling and every stage cue on the dot.',
    contactPlaceholder: 'convener@enyugma.example.com',
    photoSpec: '400x480px WebP/AVIF portrait (duotone applied)',
  },
  {
    id: 'tm-4',
    group: 'Core Committee',
    name: 'GENERAL SECRETARY · TBA',
    role: 'Operations & Logistics Lead',
    roleHi: 'संचालन सचिव',
    department: 'Core Secretariat',
    quote: 'From venue rigging to outstation pass desks.',
    contactPlaceholder: 'ops@enyugma.example.com',
    photoSpec: '400x480px WebP/AVIF portrait (duotone applied)',
  },
  {
    id: 'tm-5',
    group: 'Core Committee',
    name: 'TREASURER · TBA',
    role: 'Finance & Sponsorship Lead',
    roleHi: 'कोषाध्यक्ष',
    department: 'Finance Cell',
    quote: 'Transparent budgets, prize disbursements, and partner deliverables.',
    contactPlaceholder: 'finance@enyugma.example.com',
    photoSpec: '400x480px WebP/AVIF portrait (duotone applied)',
  },
  {
    id: 'tm-6',
    group: 'Department Heads',
    name: 'TECH HEAD · TBA',
    role: 'Technical Events Head',
    roleHi: 'तकनीकी प्रमुख',
    department: 'Hackathons, Coding & Robotics',
    quote: 'Zero lag, clean judging pipelines, fierce brackets.',
    contactPlaceholder: 'tech@enyugma.example.com',
    photoSpec: '400x480px WebP/AVIF portrait (duotone applied)',
  },
  {
    id: 'tm-7',
    group: 'Department Heads',
    name: 'CULTURAL HEAD · TBA',
    role: 'Cultural & Pro-Show Head',
    roleHi: 'सांस्कृतिक प्रमुख',
    department: 'Dance, Music, Drama & Nights',
    quote: 'Curating three unforgettable evenings under the hoarding lights.',
    contactPlaceholder: 'cultural@enyugma.example.com',
    photoSpec: '400x480px WebP/AVIF portrait (duotone applied)',
  },
  {
    id: 'tm-8',
    group: 'Department Heads',
    name: 'DESIGN & PRESS HEAD · TBA',
    role: 'Creative & Branding Head',
    roleHi: 'डिज़ाइन प्रमुख',
    department: 'Visual Identity & Print',
    quote: 'Every pixel hand-inked in vermilion, mustard, and cream.',
    contactPlaceholder: 'design@enyugma.example.com',
    photoSpec: '400x480px WebP/AVIF portrait (duotone applied)',
  },
];
