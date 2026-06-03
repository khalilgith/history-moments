'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import BackgroundImage from './BackgroundImage';
import { sectionBackgrounds } from '@/lib/images';

interface HistoryEvent {
  slug: string;
  title: string;
  year_display: string;
  location: string;
  category: string;
  region: string;
}

type Region = {
  id: string;
  label: string;
  x: number;
  y: number;
  events: HistoryEvent[];
};

export default function WorldHistoryMap() {
  const [regions, setRegions] = useState<Region[]>([]);
  const [activeRegion, setActiveRegion] = useState<string | null>(null);
  const [events, setEvents] = useState<HistoryEvent[]>([]);

  useEffect(() => {
    fetch('/api/events?limit=500')
      .then((r) => r.json())
      .then((data) => {
        const allEvents: HistoryEvent[] = data.data || [];
        setEvents(allEvents);

        const regionConfig = [
          { id: 'europe', label: 'Europe', x: 55, y: 30 },
          { id: 'asia', label: 'Asia', x: 72, y: 35 },
          { id: 'africa', label: 'Africa', x: 52, y: 54 },
          { id: 'americas', label: 'Americas', x: 25, y: 40 },
          { id: 'middle-east', label: 'Middle East', x: 60, y: 38 },
          { id: 'global', label: 'Global', x: 50, y: 18 },
          { id: 'various', label: 'Various', x: 50, y: 62 },
        ];

        const matchesRegion = (e: HistoryEvent, id: string) => {
          const r = e.region?.toLowerCase() || '';
          switch (id) {
            case 'europe': return r === 'europe';
            case 'asia': return r === 'asia';
            case 'africa': return r === 'africa';
            case 'americas': return r === 'americas';
            case 'middle-east': return r === 'middle east';
            case 'global': return r === 'global';
            case 'various': return r === 'various';
            default: return false;
          }
        };

        setRegions(
          regionConfig.map((rc) => ({
            ...rc,
            events: allEvents.filter((e) => matchesRegion(e, rc.id)),
          }))
        );
      })
      .catch(() => {});
  }, []);

  return (
    <section className="section-padding relative overflow-hidden">
      <BackgroundImage src={sectionBackgrounds.map.url} containerClassName="opacity-[0.05]" />
      <div className="absolute inset-0 bg-gradient-to-b from-bg-primary via-bg-primary/95 to-bg-primary pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10"
        >
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-text-primary mb-4">
            World <span className="gold-gradient-text">Map</span> of History
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl">
            Explore events by region. Each area holds stories that shaped its civilization.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="relative aspect-[2/1] bg-bg-card/50 backdrop-blur-sm rounded-2xl border border-border/50 overflow-hidden gold-glow">
              <div className="absolute inset-0 opacity-[0.08]">
                <svg viewBox="0 0 100 50" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
                  <path d="M15,18 L18,15 L22,18 L25,14 L30,17 L35,13 L40,16 L45,12 L50,15 L55,11 L60,14 L65,10 L70,13 L75,9 L78,12 L82,8 L85,11" fill="none" stroke="#d4a843" strokeWidth="0.2" opacity="0.4" />
                  <path d="M12,24 L16,21 L20,24 L24,20 L28,23 L32,19 L36,22 L40,18 L44,21 L48,17 L52,20 L56,16 L60,19 L64,15 L68,18 L72,14 L76,17 L80,13 L84,16" fill="none" stroke="#d4a843" strokeWidth="0.2" opacity="0.3" />
                  <path d="M10,30 L14,27 L18,30 L22,26 L26,29 L30,25 L34,28 L38,24 L42,27 L46,23 L50,26 L54,22 L58,25 L62,21 L66,24 L70,20 L74,23 L78,19 L82,22 L86,18 L88,21" fill="none" stroke="#d4a843" strokeWidth="0.2" opacity="0.2" />
                  <ellipse cx="55" cy="30" rx="12" ry="8" fill="none" stroke="#d4a843" strokeWidth="0.15" opacity="0.15" />
                  <ellipse cx="25" cy="40" rx="10" ry="7" fill="none" stroke="#d4a843" strokeWidth="0.15" opacity="0.15" />
                  <ellipse cx="52" cy="54" rx="8" ry="6" fill="none" stroke="#d4a843" strokeWidth="0.15" opacity="0.15" />
                </svg>
              </div>

              <div className="absolute inset-0 p-4">
                {regions.map((region) => (
                  <motion.button
                    key={region.id}
                    onMouseEnter={() => setActiveRegion(region.id)}
                    onMouseLeave={() => setActiveRegion(null)}
                    whileHover={{ scale: 1.15 }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ${
                      activeRegion === region.id || !activeRegion ? 'opacity-100' : 'opacity-25'
                    }`}
                    style={{ left: `${region.x}%`, top: `${region.y}%` }}
                  >
                    <div className={`w-5 h-5 rounded-full border-2 transition-all duration-300 ${
                      activeRegion === region.id
                        ? 'bg-accent-gold border-accent-gold-light shadow-lg shadow-accent-gold/50 scale-150'
                        : 'bg-accent-gold/40 border-accent-gold/60'
                    }`} />
                    <span className={`absolute top-full left-1/2 -translate-x-1/2 mt-1.5 text-[9px] uppercase tracking-wider whitespace-nowrap px-2 py-0.5 rounded-full backdrop-blur-sm ${
                      activeRegion === region.id
                        ? 'bg-accent-gold/20 text-accent-gold font-semibold border border-accent-gold/30'
                        : 'text-text-muted'
                    } transition-all`}>
                      {region.label}
                    </span>
                    <span className={`absolute -top-full left-1/2 -translate-x-1/2 -mt-2 text-[10px] text-accent-gold font-semibold ${
                      activeRegion === region.id ? 'opacity-100' : 'opacity-0'
                    } transition-opacity bg-bg-deepest/60 px-2 py-0.5 rounded-full backdrop-blur-sm`}>
                      {region.events.length} events
                    </span>
                  </motion.button>
                ))}
              </div>

              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 text-[10px] text-text-muted uppercase tracking-wider bg-bg-deepest/40 px-3 py-1 rounded-full backdrop-blur-sm">
                Hover over a region to explore
              </div>
            </div>
          </div>

          <div className="space-y-3 max-h-[420px] overflow-y-auto pr-2 scroll-smooth">
            {regions
              .filter((r) => !activeRegion || r.id === activeRegion)
              .filter((r) => r.events.length > 0)
              .map((region) => (
                <div key={region.id} className="bg-bg-card/30 backdrop-blur-sm rounded-xl p-3 border border-border/30">
                  <div className="flex items-center justify-between mb-2 px-1">
                    <h3 className="font-serif text-text-primary font-semibold text-sm">{region.label}</h3>
                    <span className="text-xs text-text-muted">{region.events.length} events</span>
                  </div>
                  <div className="space-y-1">
                    {region.events.slice(0, 5).map((ev) => (
                      <Link
                        key={ev.slug}
                        href={`/event/${ev.slug}`}
                        className="flex items-center gap-2 p-2 rounded-lg bg-bg-card/50 border border-border/20 hover:border-accent-gold/30 hover:bg-bg-hover/50 transition-all text-sm group"
                      >
                        <span className="text-accent-gold text-xs font-mono w-16 shrink-0">{ev.year_display}</span>
                        <span className="text-text-secondary group-hover:text-accent-gold transition-colors truncate">
                          {ev.title}
                        </span>
                      </Link>
                    ))}
                    {region.events.length > 5 && (
                      <p className="text-[10px] text-text-muted text-center pt-1">
                        +{region.events.length - 5} more events
                      </p>
                    )}
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </section>
  );
}
