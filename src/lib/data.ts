import { getCollection, type CollectionEntry } from 'astro:content';

const DAY = 86_400_000;
export const OPENING_DAYS = 30;

const all = {
  members: await getCollection('members'),
  projects: await getCollection('projects'),
  openings: await getCollection('openings'),
  events: await getCollection('events'),
};

function must(ok: unknown, file: string, message: string): asserts ok {
  if (!ok) throw new Error(`${file}: ${message}`);
}

// Το Astro δεν σταματά το build σε σπασμένη αναφορά, οπότε το ελέγχουμε εδώ.
const has = (list: { id: string }[], id: string) => list.some((e) => e.id === id);
const mustMember = (id: string, file: string) =>
  must(has(all.members, id), file, `δεν υπάρχει μέλος «${id}». Χρειάζεται πρώτα το members/${id}.yml`);

for (const p of all.projects) for (const m of p.data.makers) mustMember(m.id, `projects/${p.id}`);
for (const e of all.events)
  for (const t of e.data.teams) for (const m of t.members) mustMember(m.id, `events/${e.id}`);
for (const { id, data } of all.openings) {
  const file = `openings/${id}`;
  mustMember(data.author.id, file);
  if (data.project) must(has(all.projects, data.project.id), file, `δεν υπάρχει project «${data.project.id}»`);
  if (data.event) must(has(all.events, data.event.id), file, `δεν υπάρχει event «${data.event.id}»`);
  must(data.posted.getTime() <= Date.now() + DAY, file, 'η ημερομηνία posted είναι στο μέλλον');
}

function withoutExamples<T extends { data: { example: boolean } }>(list: T[]): T[] {
  const real = list.filter((e) => !e.data.example);
  return real.length ? real : list;
}

export const isPast = (e: CollectionEntry<'events'>) =>
  (e.data.endDate ?? e.data.date).getTime() + DAY <= Date.now();

export const daysUntil = (e: CollectionEntry<'events'>) => Math.ceil((e.data.date.getTime() - Date.now()) / DAY);

export const daysLeft = (o: CollectionEntry<'openings'>) =>
  Math.ceil((o.data.posted.getTime() + OPENING_DAYS * DAY - Date.now()) / DAY);

export const members = withoutExamples(all.members).sort((a, b) => a.data.name.localeCompare(b.data.name, 'el'));
export const projects = withoutExamples(all.projects).sort(
  (a, b) => b.data.helpWanted.length - a.data.helpWanted.length || a.data.title.localeCompare(b.data.title, 'el'),
);
export const openings = withoutExamples(all.openings)
  .filter((o) => {
    if (o.data.example) return true;
    const event = all.events.find((e) => e.id === o.data.event?.id);
    return daysLeft(o) > 0 && !(event && isPast(event));
  })
  .sort((a, b) => b.data.posted.getTime() - a.data.posted.getTime());

const events = withoutExamples(all.events).sort((a, b) => a.data.date.getTime() - b.data.date.getTime());
export const upcoming = events.filter((e) => !isPast(e));
export const past = events.filter(isPast).reverse();

export const memberName = (id: string) => all.members.find((m) => m.id === id)!.data.name;
export const projectTitle = (id: string) => all.projects.find((p) => p.id === id)!.data.title;
export const eventTitle = (id: string) => all.events.find((e) => e.id === id)!.data.title;

export const formatDate = (d: Date) =>
  d.toLocaleDateString('el-GR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
