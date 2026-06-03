'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import BackgroundImage from './BackgroundImage';
import { sectionBackgrounds, getCategoryImage } from '@/lib/images';

interface HistoryEvent {
  id: number;
  slug: string;
  title: string;
  year_display: string;
  category: string;
  description: string;
  image_url: string | null;
  significance: number;
}

export default function FeaturedEvents() {
  const [events, setEvents] = useState<HistoryEvent[]>([]);

  useEffect(() => {
    fetch('/api/events?limit=500')
      .then((r) => r.json())
      .then((data) => {
        const sorted = (data.data || []).sort((a: HistoryEvent, b: HistoryEvent) => b.significance - a.significance);
        setEvents(sorted.slice(0, 8));
      })
      .catch(() => {});
  }, []);

  if (events.length === 0) return null;

  const main = events[0];
  const rest = events.slice(1, 7);

  return (
    <section id="featured" className="section-padding relative">
      <BackgroundImage src={sectionBackgrounds.hero.url} />
      <div className="absolute inset-0 bg-gradient-to-b from-bg-primary via-bg-primary/95 to-bg-primary pointer-events-none" />

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_20%_30%,rgba(212,168,67,0.03)_0%,transparent_60%)]" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10"
        >
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-text-primary mb-4">
            Most <span className="gold-gradient-text">Significant</span> Events
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl">
            The moments that most profoundly altered the course of human history — ranked by global impact.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-2 lg:row-span-2"
          >
            <Link
              href={`/event/${main.slug}`}
              className="group relative block h-full min-h-[320px] md:min-h-[460px] rounded-xl overflow-hidden border border-border/50 card-hover"
            >
              <div className="absolute inset-0 bg-bg-card" />
              {main.image_url ? (
                <img
                  src={main.image_url}
                  alt={main.title}
                  className="absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
                  loading="eager"
                  onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                />
              ) : (
                <img
                  src={getCategoryImage(main.category)}
                  alt=""
                  className="absolute inset-0 w-full h-full object-cover opacity-50"
                  aria-hidden
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-bg-deepest/90 via-bg-deepest/50 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-r from-bg-deepest/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                <div className="flex items-center gap-3 mb-3">
                  <span className="px-3 py-1 rounded-full bg-accent-gold/20 text-accent-gold text-xs font-semibold uppercase tracking-wider border border-accent-gold/30 backdrop-blur-sm">
                    {main.category}
                  </span>
                  <span className="text-accent-gold-light text-sm font-serif drop-shadow-md">{main.year_display}</span>
                </div>
                <h3 className="font-serif text-2xl md:text-4xl font-bold text-text-primary group-hover:text-accent-gold transition-colors mb-2 drop-shadow-lg">
                  {main.title}
                </h3>
                <p className="text-text-secondary/90 text-sm md:text-base max-w-xl line-clamp-2 drop-shadow-md">
                  {main.description}
                </p>
                <div className="mt-4 flex items-center gap-2 text-accent-gold text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  Explore this moment →
                </div>
              </div>
              <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-bg-deepest/60 backdrop-blur-sm border border-accent-gold/30 text-accent-gold text-xs font-semibold">
                Highest Impact
              </div>
            </Link>
          </motion.div>

          {rest.map((event, i) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <Link
                href={`/event/${event.slug}`}
                className="group relative block h-full min-h-[180px] rounded-xl overflow-hidden border border-border/50 card-hover"
              >
                <div className="absolute inset-0 bg-bg-card" />
                {event.image_url ? (
                  <img
                    src={event.image_url}
                    alt={event.title}
                    className="absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
                    loading="lazy"
                    onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                  />
                ) : (
                  <img
                    src={getCategoryImage(event.category)}
                    alt=""
                    className="absolute inset-0 w-full h-full object-cover opacity-40"
                    aria-hidden
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-bg-deepest/90 via-bg-deepest/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4 md:p-5">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="px-2 py-0.5 rounded-full bg-accent-gold/20 text-accent-gold text-[10px] font-semibold uppercase tracking-wider backdrop-blur-sm">
                      {event.category}
                    </span>
                    <span className="text-accent-gold/80 text-xs font-serif">{event.year_display}</span>
                  </div>
                  <h3 className="font-serif text-base md:text-lg font-semibold text-text-primary group-hover:text-accent-gold transition-colors line-clamp-2 drop-shadow-md">
                    {event.title}
                  </h3>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
