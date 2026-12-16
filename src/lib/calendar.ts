// Τα events ως ημερολόγιο (iCalendar, RFC 5545), για Apple, Google και Outlook.
import type { CollectionEntry } from 'astro:content';
import { endsAt, startsAt } from './data';

const DAY = 86_400_000;
const text = (s: string) => s.replace(/[\;,]/g, '\\$&').replace(/\r?\n/g, '\\n');
const stamp = (d: Date) => d.toISOString().replace(/[-:]|\.\d{3}/g, '');
const day = (d: Date) => stamp(d).slice(0, 8);

/** Γραμμές πάνω από 75 bytes συνεχίζουν στην επόμενη με ένα κενό, χωρίς να κόβεται γράμμα στη μέση. */
function fold(line: string) {
  let out = '';
  let size = 0;
  for (const char of line) {
    const bytes = Buffer.byteLength(char);
    if (size + bytes > 74) {
      out += '\r\n ';
      size = 1;
    }
    out += char;
    size += bytes;
  }
  return out;
}

export function calendar(events: CollectionEntry<'events'>[], site: URL) {
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//aueb hub//events//EL', 'METHOD:PUBLISH', 'X-WR-CALNAME:aueb hub'];
  for (const event of events) {
    const e = event.data;
    const page = new URL(`${import.meta.env.BASE_URL.replace(/\/$/, '')}/events/#${event.id}`, site).href;
    const start = startsAt(event);
    lines.push(
      'BEGIN:VEVENT',
      `UID:${event.id}@aueb-hub`,
      `DTSTAMP:${stamp(new Date())}`,
      // Χωρίς ώρα, ή με πολλές ημέρες, είναι ολοήμερο.
      ...(start && !e.endDate
        ? [`DTSTART:${stamp(new Date(start))}`, `DTEND:${stamp(new Date(endsAt(event)!))}`]
        : [`DTSTART;VALUE=DATE:${day(e.date)}`, `DTEND;VALUE=DATE:${day(new Date((e.endDate ?? e.date).getTime() + DAY))}`]),
      `SUMMARY:${text(e.title)}`,
      `LOCATION:${text(e.place)}`,
      `DESCRIPTION:${text([e.kind + (e.host ? `, ${e.host}` : ''), e.url, page].filter(Boolean).join('\n'))}`,
      `URL:${e.url ?? page}`,
      'END:VEVENT',
    );
  }
  lines.push('END:VCALENDAR');
  return new Response(lines.map(fold).join('\r\n') + '\r\n', { headers: { 'Content-Type': 'text/calendar; charset=utf-8' } });
}
