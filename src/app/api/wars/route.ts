import { getWars } from '@/lib/wars-data';
import { NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const era = searchParams.get('era');
  let wars = getWars();
  if (era) {
    wars = wars.filter(w => w.eraName.toLowerCase() === era.toLowerCase());
  }
  return Response.json({ data: wars, total: wars.length });
}
