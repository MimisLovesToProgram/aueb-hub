import type { APIRoute, GetStaticPaths } from 'astro';
import type { CollectionEntry } from 'astro:content';
import { calendar } from '../../lib/calendar';
import { upcoming } from '../../lib/data';

export const getStaticPaths = (() => upcoming.map((event) => ({ params: { id: event.id }, props: { event } }))) satisfies GetStaticPaths;
export const GET: APIRoute<{ event: CollectionEntry<'events'> }> = ({ props, site }) => calendar([props.event], site!);
