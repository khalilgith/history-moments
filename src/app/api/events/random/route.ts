import { getRandomEvent, seedEvents } from '@/lib/db';

export async function GET() {
  seedEvents();
  const event = getRandomEvent();
  if (!event) return Response.json({ error: 'No events found' }, { status: 404 });
  return Response.json(event);
}
