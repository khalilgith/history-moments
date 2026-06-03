export interface Resource {
  title: string;
  url: string;
}

export interface HistoryEvent {
  id: number;
  slug: string;
  title: string;
  year: number;
  year_display: string;
  century: number;
  era_id: string;
  age_id: string;
  category: string;
  region: string;
  description: string;
  full_article: string;
  key_figures: string[];
  location: string;
  causes: string;
  consequences: string;
  image_url: string | null;
  significance: number;
  resources: Resource[];
  documentary_clip: string | null;
  documentary_title: string | null;
  created_at: string;
  updated_at: string;
}

export interface SeedEvent {
  title: string;
  year_display: string;
  year: number;
  era_id: string;
  age_id: string;
  category: string;
  summary: string;
  description: string;
  image_url: string | null;
  key_figures: string[];
  location: string;
  significance: number;
  resources: Resource[];
  documentary_clip: string | null;
  documentary_title: string | null;
}

export interface EventFilters {
  category?: string;
  era_id?: string;
  age_id?: string;
  region?: string;
  search?: string;
  century?: number;
  page?: number;
  limit?: number;
}

export interface PaginatedResult<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface Age {
  id: string;
  label: string;
  era_id: string;
  order: number;
}

export const eras = [
  'prehistoric',
  'ancient',
  'medieval',
  'early-modern',
  'modern',
  'contemporary',
];

export const eraLabels: Record<string, string> = {
  prehistoric: 'Prehistoric',
  ancient: 'Ancient',
  medieval: 'Medieval',
  'early-modern': 'Early Modern',
  modern: 'Modern',
  contemporary: 'Contemporary',
};

export const eraOrder: Record<string, number> = {
  prehistoric: 0,
  ancient: 1,
  medieval: 2,
  'early-modern': 3,
  modern: 4,
  contemporary: 5,
};

export const ages: Age[] = [
  { id: 'cosmic', label: 'Cosmic Origins', era_id: 'prehistoric', order: 0 },
  { id: 'paleozoic', label: 'Paleozoic Era', era_id: 'prehistoric', order: 1 },
  { id: 'mesozoic', label: 'Mesozoic Era', era_id: 'prehistoric', order: 2 },
  { id: 'stone-age', label: 'Stone Age', era_id: 'prehistoric', order: 3 },
  { id: 'bronze-age', label: 'Bronze Age', era_id: 'ancient', order: 4 },
  { id: 'iron-age', label: 'Iron Age', era_id: 'ancient', order: 5 },
  { id: 'roman-peak', label: 'Roman Era', era_id: 'ancient', order: 6 },
  { id: 'late-antiquity', label: 'Late Antiquity', era_id: 'medieval', order: 7 },
  { id: 'middle-ages', label: 'Middle Ages', era_id: 'medieval', order: 8 },
  { id: 'late-medieval', label: 'Late Medieval', era_id: 'medieval', order: 9 },
  { id: 'renaissance', label: 'Renaissance', era_id: 'early-modern', order: 10 },
  { id: 'age-of-exploration', label: 'Age of Exploration', era_id: 'early-modern', order: 11 },
  { id: 'scientific-revolution', label: 'Scientific Revolution', era_id: 'early-modern', order: 12 },
  { id: 'age-of-revolutions', label: 'Age of Revolutions', era_id: 'early-modern', order: 13 },
  { id: 'industrial-age', label: 'Industrial Age', era_id: 'modern', order: 14 },
  { id: 'imperial-age', label: 'Imperial Age', era_id: 'modern', order: 15 },
  { id: 'interwar', label: 'Interwar Period', era_id: 'modern', order: 16 },
  { id: 'cold-war', label: 'Cold War', era_id: 'contemporary', order: 17 },
  { id: 'post-cold-war', label: 'Post-Cold War', era_id: 'contemporary', order: 18 },
];

export const ageLabels: Record<string, string> = {};
for (const a of ages) {
  ageLabels[a.id] = a.label;
}

export const categoryLabels: Record<string, string> = {
  warfare: 'War & Conflict',
  science: 'Science & Discovery',
  culture: 'Culture & Art',
  philosophy: 'Philosophy & Religion',
  society: 'Society & Politics',
  disaster: 'Disaster & Disease',
  exploration: 'Exploration',
  technology: 'Technology & Invention',
  architecture: 'Architecture',
  religion: 'Religion',
};

export const categoryColors: Record<string, string> = {
  warfare: 'bg-red-900/40 text-red-300 border-red-700',
  science: 'bg-emerald-900/40 text-emerald-300 border-emerald-700',
  culture: 'bg-purple-900/40 text-purple-300 border-purple-700',
  philosophy: 'bg-indigo-900/40 text-indigo-300 border-indigo-700',
  society: 'bg-blue-900/40 text-blue-300 border-blue-700',
  disaster: 'bg-amber-900/40 text-amber-300 border-amber-700',
  exploration: 'bg-teal-900/40 text-teal-300 border-teal-700',
  technology: 'bg-cyan-900/40 text-cyan-300 border-cyan-700',
  architecture: 'bg-rose-900/40 text-rose-300 border-rose-700',
  religion: 'bg-orange-900/40 text-orange-300 border-orange-700',
};

export const eraColors: Record<string, string> = {
  prehistoric: 'bg-stone-900/40 text-stone-300 border-stone-700',
  ancient: 'bg-amber-900/40 text-amber-300 border-amber-700',
  medieval: 'bg-rose-900/40 text-rose-300 border-rose-700',
  'early-modern': 'bg-cyan-900/40 text-cyan-300 border-cyan-700',
  modern: 'bg-sky-900/40 text-sky-300 border-sky-700',
  contemporary: 'bg-violet-900/40 text-violet-300 border-violet-700',
};
