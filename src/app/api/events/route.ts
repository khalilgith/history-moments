import { NextRequest } from 'next/server';
import { getAllEvents, createEvent, getCategories, getRegions, seedEvents } from '@/lib/db';

export async function GET(request: NextRequest) {
  seedEvents();
  const { searchParams } = new URL(request.url);
  const filters = {
    category: searchParams.get('category') || undefined,
    era_id: searchParams.get('era_id') || undefined,
    age_id: searchParams.get('age_id') || undefined,
    region: searchParams.get('region') || undefined,
    search: searchParams.get('search') || undefined,
    century: searchParams.get('century') ? parseInt(searchParams.get('century')!) : undefined,
    page: searchParams.get('page') ? parseInt(searchParams.get('page')!) : 1,
    limit: searchParams.get('limit') ? parseInt(searchParams.get('limit')!) : 20,
  };

  const categories = getCategories();
  const regions = getRegions();
  const result = getAllEvents(filters);

  return Response.json({ ...result, categories, regions });
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const event = createEvent(body);
  return Response.json(event, { status: 201 });
}
