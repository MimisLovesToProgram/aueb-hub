import type { APIRoute } from 'astro';
import { calendar } from '../lib/calendar';
import { past, upcoming } from '../lib/data';

// Όλα μαζί: όποιος κάνει εγγραφή στο ημερολόγιο βλέπει μόνος του κάθε νέο event.
export const GET: APIRoute = ({ site }) => calendar([...upcoming, ...past].filter((e) => !e.data.example), site!);
