'use client';

import { useEffect, useState } from 'react';

interface HistoryEvent {
  id: number;
  slug: string;
  title: string;
  year: number;
  year_display: string;
  category: string;
  region: string;
  description: string;
}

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

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [region, setRegion] = useState('');
  const [century, setCentury] = useState('');
  const [events, setEvents] = useState<HistoryEvent[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [regions, setRegions] = useState<string[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    fetch('/api/events?limit=1').then(r => r.json()).then(data => {
      if (data.categories) setCategories(data.categories);
      if (data.regions) setRegions(data.regions);
    });
  }, []);

  function doSearch(page = 1) {
    setLoading(true);
    setSearched(true);
    const params = new URLSearchParams({ page: page.toString(), limit: '20' });
    if (query) params.set('search', query);
    if (category) params.set('category', category);
    if (region) params.set('region', region);
    if (century) params.set('century', century);

    fetch(`/api/events?${params}`)
      .then(r => r.json())
      .then(data => {
        setEvents(data.data);
        setTotal(data.total);
        setLoading(false);
      });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    doSearch();
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-12 animate-fade-in">
      <h1 className="text-3xl md:text-4xl font-bold mb-2">
        <span className="bg-gold-gradient bg-clip-text text-transparent">Search</span> History
      </h1>
      <p className="text-text-secondary mb-8">Discover the moments that matter across time, place, and theme.</p>

      <form onSubmit={handleSubmit} className="space-y-4 mb-10">
        <div className="flex gap-2">
          <input
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search events, people, places..."
            className="flex-1 bg-bg-card border border-border-color rounded-lg px-4 py-3 text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-gold/60 transition-colors"
          />
          <button
            type="submit"
            className="px-6 py-3 rounded-lg bg-accent-gold text-bg-primary font-medium hover:brightness-110 transition-all"
          >
            Search
          </button>
        </div>
        <div className="flex flex-wrap gap-3">
          <select
            value={category}
            onChange={e => setCategory(e.target.value)}
            className="bg-bg-card border border-border-color rounded-lg px-3 py-2 text-sm text-text-secondary focus:outline-none focus:border-accent-gold/60"
          >
            <option value="">All categories</option>
            {categories.map(c => (
              <option key={c} value={c}>{categoryLabels[c] || c}</option>
            ))}
          </select>
          <select
            value={region}
            onChange={e => setRegion(e.target.value)}
            className="bg-bg-card border border-border-color rounded-lg px-3 py-2 text-sm text-text-secondary focus:outline-none focus:border-accent-gold/60"
          >
            <option value="">All regions</option>
            {regions.map(r => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
          <select
            value={century}
            onChange={e => setCentury(e.target.value)}
            className="bg-bg-card border border-border-color rounded-lg px-3 py-2 text-sm text-text-secondary focus:outline-none focus:border-accent-gold/60"
          >
            <option value="">All centuries</option>
            <option value="-34">34th century BCE</option>
            <option value="-31">31st century BCE</option>
            <option value="-18">18th century BCE</option>
            <option value="-6">6th century BCE</option>
            <option value="-4">4th century BCE</option>
            <option value="-3">3rd century BCE</option>
            <option value="-1">1st century BCE</option>
            <option value="5">5th century</option>
            <option value="7">7th century</option>
            <option value="11">11th century</option>
            <option value="13">13th century</option>
            <option value="14">14th century</option>
            <option value="15">15th century</option>
            <option value="16">16th century</option>
            <option value="17">17th century</option>
            <option value="18">18th century</option>
            <option value="19">19th century</option>
            <option value="20">20th century</option>
            <option value="21">21st century</option>
          </select>
        </div>
      </form>

      {loading ? (
        <div className="flex justify-center py-16">
          <div className="w-8 h-8 border-2 border-accent-gold/30 border-t-accent-gold rounded-full animate-spin" />
        </div>
      ) : searched ? (
        <>
          <p className="text-text-muted text-sm mb-6">{total} event{total !== 1 ? 's' : ''} found</p>
          {events.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-text-muted text-lg">No events match your criteria</p>
              <p className="text-text-muted text-sm mt-2">Try different search terms or filters</p>
            </div>
          ) : (
            <div className="grid gap-4">
              {events.map(event => (
                <a
                  key={event.id}
                  href={`/event/${event.slug}`}
                  className="bg-bg-card rounded-lg border border-border-color p-5 hover:border-accent-gold/40 transition-all duration-300 hover:shadow-card hover:-translate-y-0.5 group"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-text-primary font-semibold group-hover:text-accent-gold transition-colors">{event.title}</h3>
                    <span className="text-accent-gold font-mono text-sm">{event.year_display}</span>
                  </div>
                  <p className="text-text-secondary text-sm">{event.description}</p>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="text-text-muted text-xs">{event.region}</span>
                  </div>
                </a>
              ))}
            </div>
          )}
        </>
      ) : (
        <div className="text-center py-16 text-text-muted">
          <p className="text-lg">Use the search bar or filters above to explore history</p>
        </div>
      )}
    </div>
  );
}
