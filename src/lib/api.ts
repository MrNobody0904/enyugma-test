import { SAMPLE_EVENTS, type FestEvent } from '../content/events';
import { SAMPLE_SCHEDULE, type ScheduleSlot } from '../content/schedule';
import { PASSES, type FestPass } from '../content/passes';

// API boundary: replace mocked Promise bodies below with real fetch() calls when backend is ready.
// Components only import types and functions from this module.

export interface RegistrationPayload {
  fullName: string;
  email: string;
  phone: string;
  college: string;
  city: string;
  passId: string;
  selectedEvents: string[];
  teamName?: string;
  teamMembers: Array<{ name: string; email: string }>;
  accommodationNeeded: boolean;
}

export interface RegistrationReceipt {
  ticketId: string;
  issuedAtIso: string;
  passName: string;
  attendeeName: string;
  college: string;
  selectedEvents: string[];
  qrPayload: string;
  status: 'CONFIRMED_SAMPLE';
}

export interface ContactPayload {
  name: string;
  email: string;
  topic: 'general' | 'sponsor' | 'ambassador' | 'volunteer' | 'hospitality';
  organization?: string;
  message: string;
}

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchEvents(): Promise<FestEvent[]> {
  await delay(120);
  return SAMPLE_EVENTS;
}

export async function fetchEventBySlug(slug: string): Promise<FestEvent | undefined> {
  await delay(100);
  return SAMPLE_EVENTS.find((evt) => evt.slug === slug);
}

export async function fetchSchedule(): Promise<ScheduleSlot[]> {
  await delay(100);
  return SAMPLE_SCHEDULE;
}

export async function fetchPasses(): Promise<FestPass[]> {
  await delay(80);
  return PASSES;
}

export async function submitRegistration(
  payload: RegistrationPayload,
): Promise<RegistrationReceipt> {
  await delay(450);
  const pass = PASSES.find((p) => p.id === payload.passId) ?? PASSES[0];
  const randomDigits = Math.floor(100000 + Math.random() * 900000);
  const ticketId = `ENY-SAMPLE-${randomDigits}`;
  const qrPayload = JSON.stringify({
    fest: 'ENYUGMA',
    ticketId,
    name: payload.fullName,
    pass: pass.code,
    events: payload.selectedEvents,
    sample: true,
  });

  return {
    ticketId,
    issuedAtIso: new Date().toISOString(),
    passName: pass.name,
    attendeeName: payload.fullName,
    college: payload.college,
    selectedEvents: payload.selectedEvents,
    qrPayload,
    status: 'CONFIRMED_SAMPLE',
  };
}

export async function submitContactMessage(
  payload: ContactPayload,
): Promise<{ referenceId: string; receivedAt: string }> {
  void payload;
  await delay(350);
  return {
    referenceId: `MSG-${Math.floor(1000 + Math.random() * 9000)}`,
    receivedAt: new Date().toISOString(),
  };
}

export async function subscribeNewsletter(
  email: string,
): Promise<{ ok: boolean; email: string }> {
  await delay(250);
  return { ok: true, email };
}
