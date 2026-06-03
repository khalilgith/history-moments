import { getWarBySlug } from '@/lib/wars-data';
import { NextRequest } from 'next/server';

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const war = getWarBySlug(slug);
  if (!war) return Response.json({ error: 'War not found' }, { status: 404 });
  return Response.json(war);
}
