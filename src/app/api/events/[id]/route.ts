import { NextRequest } from 'next/server';
import { getEventById, updateEvent, deleteEvent } from '@/lib/db';

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const event = getEventById(parseInt(id));
  if (!event) return Response.json({ error: 'Not found' }, { status: 404 });
  return Response.json(event);
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json();
  const event = updateEvent(parseInt(id), body);
  if (!event) return Response.json({ error: 'Not found' }, { status: 404 });
  return Response.json(event);
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const deleted = deleteEvent(parseInt(id));
  if (!deleted) return Response.json({ error: 'Not found' }, { status: 404 });
  return Response.json({ success: true });
}
