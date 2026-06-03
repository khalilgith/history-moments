'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import EventCard from './EventCard';

interface HistoryEvent {
  id: number;
  slug: string;
  title: string;
  year: number;
  year_display: string;
  era_id: string;
  category: string;
  region: string;
  description: string;
  image_url: string | null;
  significance: number;
}

const eraConfig: Record<string, { label: string; color: string }> = {
  prehistoric: { label: 'Prehistoric', color: '#c4754a' },
  ancient: { label: 'Ancient', color: '#d4a843' },
  medieval: { label: 'Medieval', color: '#7b5ea7' },
  'early-modern': { label: 'Early Modern', color: '#3b7fb5' },
  modern: { label: 'Modern', color: '#5a8c5c' },
  contemporary: { label: 'Contemporary', color: '#a83232' },
};

const categories = ['all', 'warfare', 'science', 'culture', 'philosophy', 'society', 'exploration', 'technology', 'architecture', 'religion', 'disaster'];

export default function InteractiveTimeline() {
  const [events, setEvents] = useState<HistoryEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [category, setCategory] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams({ page: String(page), limit: '12' });
    if (category !== 'all') params.set('category', category);

    fetch(`/api/events?${params}`)
      .then((r) => r.json())
      .then((data) => {
        setEvents(data.data);
        setTotalPages(data.totalPages);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [page, category]);

  return (
    <section id="timeline" className="section-padding relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,rgba(212,168,67,0.03)_0%,transparent_60%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-text-primary mb-4">
            The <span className="gold-gradient-text">Timeline</span> of Everything
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Scroll through 13.8 billion years of history — from cosmic dawn to the digital age.
          </p>
        </motion.div>

        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => { setCategory(cat); setPage(1); }}
              className={`px-3 py-1.5 rounded-full text-xs font-medium uppercase tracking-wider transition-all duration-300 ${
                category === cat
                  ? 'gold-gradient-bg text-bg-deepest shadow-lg shadow-accent-gold/20'
                  : 'bg-bg-card/50 text-text-muted border border-border/50 hover:border-accent-gold/30 hover:text-text-secondary'
              }`}
            >
              {cat === 'all' ? 'All Events' : cat}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2 text-sm text-text-muted">
            <span>View:</span>
            <button
              onClick={() => setViewMode('grid')}
              className={`px-2 py-1 rounded ${viewMode === 'grid' ? 'bg-accent-gold/10 text-accent-gold' : 'hover:text-text-secondary'}`}
            >
              Grid
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`px-2 py-1 rounded ${viewMode === 'list' ? 'bg-accent-gold/10 text-accent-gold' : 'hover:text-text-secondary'}`}
            >
              List
            </button>
          </div>
          <div className="flex items-center gap-1 text-sm">
            {Array.from({ length: Math.min(totalPages, 5) }).map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i + 1)}
                className={`w-8 h-8 rounded-lg text-xs font-medium transition-all ${
                  page === i + 1
                    ? 'gold-gradient-bg text-bg-deepest'
                    : 'text-text-muted hover:text-text-secondary hover:bg-bg-hover'
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-20 gap-4"
            >
              <div className="relative w-12 h-12">
                <div className="absolute inset-0 rounded-full border-2 border-accent-gold/20" />
                <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-accent-gold animate-spin" />
              </div>
              <p className="text-text-muted text-sm">Journeying through time...</p>
            </motion.div>
          ) : events.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-20"
            >
              <p className="text-text-muted text-lg">No events found</p>
            </motion.div>
          ) : viewMode === 'grid' ? (
            <motion.div
              key="grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
            >
              {events.map((event, i) => (
                <EventCard
                  key={event.id}
                  slug={event.slug}
                  title={event.title}
                  year_display={event.year_display}
                  category={event.category}
                  description={event.description}
                  image_url={event.image_url}
                  significance={event.significance}
                  region={event.region}
                  index={i}
                />
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="list"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-3"
            >
              {events.map((event, i) => (
                <motion.a
                  key={event.id}
                  href={`/event/${event.slug}`}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="group flex items-center gap-4 p-4 rounded-xl bg-bg-card/50 border border-border/50 hover:border-accent-gold/30 hover:bg-bg-hover/50 transition-all duration-300"
                >
                  <div className="hidden md:flex flex-col items-center w-16 shrink-0">
                    <span className="font-serif text-lg font-bold text-accent-gold">{event.year_display}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-serif text-text-primary font-semibold group-hover:text-accent-gold transition-colors truncate">
                      {event.title}
                    </h3>
                    <p className="text-text-muted text-sm truncate">{event.description}</p>
                  </div>
                  <div className="hidden sm:flex items-center gap-2">
                    <span className="text-[10px] uppercase tracking-wider text-text-muted bg-bg-card px-2 py-1 rounded-full border border-border/50">
                      {event.category}
                    </span>
                    <span className="text-text-muted text-xs">{event.region}</span>
                  </div>
                </motion.a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex items-center justify-center gap-3 mt-8">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page <= 1}
            className="px-4 py-2 rounded-lg border border-border/50 text-sm text-text-secondary hover:text-accent-gold hover:border-accent-gold/30 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
          >
            ← Previous
          </button>
          <span className="text-sm text-text-muted">
            Page {page} of {totalPages}
          </span>
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page >= totalPages}
            className="px-4 py-2 rounded-lg border border-border/50 text-sm text-text-secondary hover:text-accent-gold hover:border-accent-gold/30 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
          >
            Next →
          </button>
        </div>
      </div>
    </section>
  );
}
