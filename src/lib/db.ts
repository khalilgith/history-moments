import type { HistoryEvent, EventFilters, PaginatedResult } from './types';
import { getSeedEvents } from './seed-data';
import eventImages from './event-images.json';
import { enhancedDescriptions } from './enhanced-descriptions';

let events: HistoryEvent[] = [];
let seeded = false;
let nextId = 1;

function toSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/['']/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 80);
}

function toCentury(year: number): number {
  if (year < 0) {
    return Math.ceil(year / 100);
  }
  return Math.floor(year / 100) + 1;
}

function deriveRegion(location: string): string {
  const l = location.toLowerCase();
  if (l.includes('europe') || l.includes('england') || l.includes('france') || l.includes('italy') || l.includes('germany') || l.includes('spain') || l.includes('poland') || l.includes('greece') || l.includes('rome') || l.includes('mediterranean') || l.includes('francia') || l.includes('holy roman') || l.includes('english channel') || l.includes('britain') || l.includes('british') || l.includes('austria') || l.includes('vienna') || l.includes('italian') || l.includes('german') || l.includes('russia') || l.includes('soviet') || l.includes('ukraine') || l.includes('byzantium') || l.includes('constantinople')) return 'Europe';
  if (l.includes('asia') || l.includes('china') || l.includes('india') || l.includes('japan') || l.includes('arabia') || l.includes('persia') || l.includes('mesopotamia') || l.includes('vietnam') || l.includes('laos') || l.includes('cambodia')) return 'Asia';
  if (l.includes('africa') || l.includes('egypt') || l.includes('nile')) return 'Africa';
  if (l.includes('america') || l.includes('states') || l.includes('united states') || l.includes('massachusetts') || l.includes('new york') || l.includes('pennsylvania') || l.includes('washington')) return 'Americas';
  if (l.includes('global') || l.includes('observable') || l.includes('solar') || l.includes('earth') || l.includes('oceans') || l.includes('moon') || l.includes('outer') || l.includes('space') || l.includes('pangaea')) return 'Global';
  if (l.includes('middle east') || l.includes('judea') || l.includes('holy land') || l.includes('israel')) return 'Middle East';
  return 'Various';
}

export function seedEvents(): void {
  if (seeded) return;
  seeded = true;
  const existing = getSeedEvents();
  for (const e of existing) {
    const slug = toSlug(e.title);
    const img = (eventImages as Record<string, string>)[slug] || null;
    events.push({
      id: nextId++,
      slug,
      title: e.title,
      year: e.year,
      year_display: e.year_display,
      century: toCentury(e.year),
      era_id: e.era_id,
      age_id: e.age_id,
      category: e.category,
      region: deriveRegion(e.location),
      description: e.summary || e.description,
      full_article: enhancedDescriptions[slug] || e.description,
      key_figures: e.key_figures || [],
      location: e.location || '',
      causes: '',
      consequences: '',
      image_url: img,
      significance: e.significance || 5,
      resources: e.resources || [],
      documentary_clip: e.documentary_clip || null,
      documentary_title: e.documentary_title || null,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    });
  }
}

export function getAllEvents(filters: EventFilters = {}): PaginatedResult<HistoryEvent> {
  seedEvents();
  let filtered = [...events];

  if (filters.category && filters.category !== 'all') {
    filtered = filtered.filter(e => e.category === filters.category);
  }
  if (filters.era_id && filters.era_id !== 'all') {
    filtered = filtered.filter(e => e.era_id === filters.era_id);
  }
  if (filters.age_id && filters.age_id !== 'all') {
    filtered = filtered.filter(e => e.age_id === filters.age_id);
  }
  if (filters.region && filters.region !== 'all') {
    filtered = filtered.filter(e => e.region === filters.region);
  }
  if (filters.century !== undefined) {
    filtered = filtered.filter(e => e.century === filters.century);
  }
  if (filters.search) {
    const q = filters.search.toLowerCase();
    filtered = filtered.filter(e =>
      e.title.toLowerCase().includes(q) ||
      e.description.toLowerCase().includes(q) ||
      e.key_figures.some(f => f.toLowerCase().includes(q)) ||
      e.location.toLowerCase().includes(q)
    );
  }

  filtered.sort((a, b) => b.year - a.year);
  const total = filtered.length;
  const page = filters.page || 1;
  const limit = filters.limit || 20;
  const offset = (page - 1) * limit;
  const data = filtered.slice(offset, offset + limit);

  return { data, total, page, limit, totalPages: Math.ceil(total / limit) };
}

export function getEventById(id: number): HistoryEvent | undefined {
  seedEvents();
  return events.find(e => e.id === id);
}

export function getEventBySlug(slug: string): HistoryEvent | undefined {
  seedEvents();
  return events.find(e => e.slug === slug);
}

export function getRandomEvent(): HistoryEvent | undefined {
  seedEvents();
  return events.length > 0 ? events[Math.floor(Math.random() * events.length)] : undefined;
}

export function createEvent(input: Omit<HistoryEvent, 'id' | 'created_at' | 'updated_at'>): HistoryEvent {
  seedEvents();
  const evt: HistoryEvent = {
    ...input,
    id: nextId++,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  events.unshift(evt);
  return evt;
}

export function updateEvent(id: number, input: Partial<Omit<HistoryEvent, 'id' | 'created_at' | 'updated_at'>>): HistoryEvent | undefined {
  seedEvents();
  const idx = events.findIndex(e => e.id === id);
  if (idx === -1) return undefined;
  events[idx] = { ...events[idx], ...input, updated_at: new Date().toISOString() };
  return events[idx];
}

export function deleteEvent(id: number): boolean {
  seedEvents();
  const idx = events.findIndex(e => e.id === id);
  if (idx === -1) return false;
  events.splice(idx, 1);
  return true;
}

export function getCategories(): string[] {
  seedEvents();
  return [...new Set(events.map(e => e.category))].sort();
}

export function getRegions(): string[] {
  seedEvents();
  return [...new Set(events.map(e => e.region))].sort();
}

export function getEras(): string[] {
  seedEvents();
  return [...new Set(events.map(e => e.era_id))].sort();
}
