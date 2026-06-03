'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import BackgroundImage from './BackgroundImage';
import { sectionBackgrounds, getWarImage } from '@/lib/images';

interface War {
  slug: string;
  title: string;
  subtitle: string;
  eraName: string;
  coverImage?: string;
}

function WarCardImage({ src, title }: { src: string; title: string }) {
  const [errored, setErrored] = useState(false);
  if (errored) {
    return <div className="absolute inset-0 bg-gradient-to-br from-accent-red/20 via-bg-deepest to-bg-deepest" />;
  }
  return (
    <img
      src={src}
      alt={title}
      className="absolute inset-0 w-full h-full object-cover opacity-50 transition-all duration-700 group-hover:scale-105 group-hover:opacity-70"
      onError={() => setErrored(true)}
    />
  );
}

export default function FeaturedWars() {
  const [wars, setWars] = useState<War[]>([]);

  useEffect(() => {
    fetch('/api/wars')
      .then((r) => r.json())
      .then((data) => setWars((data.data || []).slice(0, 4)))
      .catch(() => {});
  }, []);

  if (wars.length === 0) return null;

  return (
    <section className="section-padding relative overflow-hidden">
      <BackgroundImage src={sectionBackgrounds.wars.url} />
      <div className="absolute inset-0 bg-gradient-to-b from-bg-primary via-bg-primary/95 to-bg-primary pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_30%_50%,rgba(168,50,50,0.04)_0%,transparent_60%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center justify-between mb-10"
        >
          <div>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-text-primary mb-4">
              History of <span className="text-accent-red">Conflict</span>
            </h2>
            <p className="text-text-secondary text-lg max-w-2xl">
              Explore the wars that redrew borders, toppled empires, and shaped the modern world.
            </p>
          </div>
          <Link
            href="/wars"
            className="hidden md:flex items-center gap-2 px-4 py-2 rounded-lg border border-border hover:border-accent-gold/50 text-text-secondary hover:text-accent-gold transition-all text-sm"
          >
            All Wars →
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          {wars.map((war, i) => {
            const warImg = war.coverImage || getWarImage(war.slug);
            return (
              <motion.div
                key={war.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link
                  href={`/wars/${war.slug}`}
                  className="group relative block h-48 md:h-56 rounded-xl overflow-hidden border border-border/50 card-hover"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-accent-red/10 to-bg-deepest" />
                  <WarCardImage src={warImg} title={war.title} />
                  <div className="absolute inset-0 bg-gradient-to-t from-bg-deepest/90 via-bg-deepest/40 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent-red animate-breathe" />
                      <span className="text-accent-red/80 text-xs uppercase tracking-wider font-medium">
                        {war.eraName}
                      </span>
                    </div>
                    <h3 className="font-serif text-xl font-bold text-text-primary group-hover:text-accent-red transition-colors">
                      {war.title}
                    </h3>
                    <p className="text-text-muted text-sm mt-1 line-clamp-1">{war.subtitle}</p>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        <div className="text-center md:hidden">
          <Link
            href="/wars"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border hover:border-accent-gold/50 text-text-secondary hover:text-accent-gold transition-all text-sm"
          >
            All Wars →
          </Link>
        </div>
      </div>
    </section>
  );
}
