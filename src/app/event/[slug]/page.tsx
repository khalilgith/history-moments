'use client';

import { useEffect, useState, use } from 'react';

interface Resource {
  title: string;
  url: string;
}

interface HistoryEvent {
  id: number;
  slug: string;
  title: string;
  year: number;
  year_display: string;
  era_id: string;
  age_id: string;
  category: string;
  region: string;
  description: string;
  full_article: string;
  key_figures: string[];
  location: string;
  image_url: string | null;
  significance: number;
  resources: Resource[];
  documentary_clip: string | null;
  documentary_title: string | null;
}

const categoryColors: Record<string, string> = {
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

const categoryLabels: Record<string, string> = {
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

const eraLabels: Record<string, string> = {
  prehistoric: 'Prehistoric',
  ancient: 'Ancient',
  medieval: 'Medieval',
  'early-modern': 'Early Modern',
  modern: 'Modern',
  contemporary: 'Contemporary',
};

const ageLabels: Record<string, string> = {
  cosmic: 'Cosmic Origins',
  paleozoic: 'Paleozoic Era',
  mesozoic: 'Mesozoic Era',
  'stone-age': 'Stone Age',
  'bronze-age': 'Bronze Age',
  'iron-age': 'Iron Age',
  'roman-peak': 'Roman Era',
  'late-antiquity': 'Late Antiquity',
  'middle-ages': 'Middle Ages',
  'late-medieval': 'Late Medieval',
  renaissance: 'Renaissance',
  'age-of-exploration': 'Age of Exploration',
  'scientific-revolution': 'Scientific Revolution',
  'age-of-revolutions': 'Age of Revolutions',
  'industrial-age': 'Industrial Age',
  'imperial-age': 'Imperial Age',
  interwar: 'Interwar Period',
  'cold-war': 'Cold War',
  'post-cold-war': 'Post-Cold War',
};

export default function EventPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const [event, setEvent] = useState<HistoryEvent | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/events?search=${slug}&limit=1`)
      .then(r => r.json())
      .then(data => {
        const found = data.data?.find((e: HistoryEvent) => e.slug === slug);
        if (found) {
          setEvent(found);
          setLoading(false);
        } else {
          fetch(`/api/events?limit=500`)
            .then(r => r.json())
            .then(all => {
              const match = all.data?.find((e: HistoryEvent) => e.slug === slug);
              setEvent(match || null);
              setLoading(false);
            });
        }
      });
  }, [slug]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-32">
        <div className="w-8 h-8 border-2 border-accent-gold/30 border-t-accent-gold rounded-full animate-spin" />
      </div>
    );
  }

  if (!event) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-text-primary mb-4">Event Not Found</h1>
        <p className="text-text-secondary mb-8">This historical moment could not be found.</p>
        <a href="/" className="text-accent-gold hover:underline">← Back to timeline</a>
      </div>
    );
  }

  return (
    <article className="max-w-4xl mx-auto px-4 py-12 animate-fade-in">
      <a href="/" className="inline-flex items-center gap-1 text-text-muted hover:text-accent-gold text-sm mb-8 transition-colors">
        ← Back to timeline
      </a>

      <div className="flex flex-wrap items-center gap-3 mb-6">
        <span className={`text-xs px-3 py-1 rounded border ${categoryColors[event.category] || ''}`}>
          {categoryLabels[event.category] || event.category}
        </span>
        <span className="text-accent-gold font-mono font-bold">{event.year_display}</span>
        <span className="text-text-muted text-sm">• {event.region}</span>
        {event.era_id && (
          <span className="text-text-muted text-sm">• {eraLabels[event.era_id] || event.era_id}</span>
        )}
        {event.age_id && (
          <span className="text-text-muted text-sm">• {ageLabels[event.age_id] || event.age_id}</span>
        )}
        <span className="text-text-muted text-sm">• Impact: {event.significance}/10</span>
      </div>

      <h1 className="text-3xl md:text-5xl font-bold text-text-primary mb-6 leading-tight">{event.title}</h1>

      <p className="text-lg text-text-secondary leading-relaxed mb-10 italic border-l-2 border-accent-gold/40 pl-4">
        {event.description}
      </p>

      <div className="prose prose-invert max-w-none">
        <div className="bg-bg-card rounded-xl border border-border-color p-6 md:p-8 mb-10">
          <p className="text-text-primary leading-relaxed whitespace-pre-line">{event.full_article}</p>
        </div>
      </div>

      {event.image_url && (
        <div className="mb-10">
          <img src={event.image_url} alt={event.title} className="w-full rounded-xl border border-border-color" onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} />
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-6 mb-10">
        {event.location && (
          <div className="bg-bg-card rounded-xl border border-border-color p-5">
            <h3 className="text-accent-gold text-sm font-semibold uppercase tracking-wider mb-2">Location</h3>
            <p className="text-text-primary">{event.location}</p>
          </div>
        )}
        {event.key_figures && event.key_figures.length > 0 && (
          <div className="bg-bg-card rounded-xl border border-border-color p-5">
            <h3 className="text-accent-gold text-sm font-semibold uppercase tracking-wider mb-2">Key Figures</h3>
            <div className="flex flex-wrap gap-2">
              {event.key_figures.map((f, i) => (
                <span key={i} className="text-xs px-2 py-1 rounded bg-bg-primary border border-border-color text-text-secondary">
                  {f}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {event.resources && event.resources.length > 0 && (
        <div className="bg-bg-card rounded-xl border border-border-color p-5 mb-10">
          <h3 className="text-accent-gold text-sm font-semibold uppercase tracking-wider mb-3">Resources</h3>
          <div className="flex flex-col gap-2">
            {event.resources.map((r, i) => (
              <a
                key={i}
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-secondary hover:text-accent-gold text-sm transition-colors flex items-center gap-2"
              >
                <span className="text-accent-gold">→</span> {r.title}
              </a>
            ))}
          </div>
        </div>
      )}

      {event.documentary_title && (
        <div className="bg-bg-card rounded-xl border border-border-color p-5">
          <h3 className="text-accent-gold text-sm font-semibold uppercase tracking-wider mb-2">Documentary</h3>
          <p className="text-text-primary text-sm">{event.documentary_title}</p>
          {event.documentary_clip && (
            <p className="text-text-muted text-xs mt-1">{event.documentary_clip}</p>
          )}
        </div>
      )}
    </article>
  );
}
