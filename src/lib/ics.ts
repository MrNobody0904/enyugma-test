import type { ScheduleSlot } from '../content/schedule';

function formatIcsDate(iso: string): string {
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, '0');
  return (
    d.getFullYear().toString() +
    pad(d.getMonth() + 1) +
    pad(d.getDate()) +
    'T' +
    pad(d.getHours()) +
    pad(d.getMinutes()) +
    pad(d.getSeconds())
  );
}

function escapeIcsText(value: string): string {
  return value.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
}

export function downloadScheduleIcs(slot: ScheduleSlot): void {
  const uid = `${slot.id}@enyugma.example.com`;
  const stamp = formatIcsDate(new Date().toISOString());
  const start = formatIcsDate(slot.startIsoSample);
  const end = formatIcsDate(slot.endIsoSample);

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//ENYUGMA//Fest Schedule//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${stamp}`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:${escapeIcsText(`ENYUGMA: ${slot.title} (SAMPLE DATE)`)}`,
    `DESCRIPTION:${escapeIcsText(`${slot.note} Category: ${slot.category}`)}`,
    `LOCATION:${escapeIcsText(slot.venue)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `enyugma-${slot.id}.ics`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
