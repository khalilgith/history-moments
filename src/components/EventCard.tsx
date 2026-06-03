'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

interface EventCardProps {
  slug: string;
  title: string;
  year_display: string;
  category: string;
  description: string;
  image_url: string | null;
  significance: number;
  region: string;
  index?: number;
}

const categoryColors: Record<string, string> = {
  warfare: 'bg-accent-red/20 text-accent-red border-accent-red/30',
  science: 'bg-accent-blue/20 text-accent-blue border-accent-blue/30',
  culture: 'bg-accent-purple/20 text-accent-purple border-accent-purple/30',
  philosophy: 'bg-accent-gold/20 text-accent-gold border-accent-gold/30',
  society: 'bg-accent-warm/20 text-accent-warm border-accent-warm/30',
  disaster: 'bg-red-900/30 text-red-400 border-red-800/30',
  exploration: 'bg-emerald-900/30 text-emerald-400 border-emerald-800/30',
  technology: 'bg-accent-blue/20 text-accent-blue border-accent-blue/30',
  architecture: 'bg-amber-900/30 text-amber-400 border-amber-800/30',
  religion: 'bg-yellow-900/30 text-yellow-400 border-yellow-800/30',
};

export default function EventCard({
  slug,
  title,
  year_display,
  category,
  description,
  image_url,
  significance,
  region,
  index = 0,
}: EventCardProps) {
  const catColor = categoryColors[category] || 'bg-bg-hover text-text-secondary border-border';

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
    >
      <Link
        href={`/event/${slug}`}
        className="group block card-hover"
      >
        <div className="bg-bg-card border border-border rounded-xl overflow-hidden gold-glow">
          {image_url && (
            <div className="relative h-40 md:h-48 overflow-hidden">
              <img
                src={image_url}
                alt={title}
                className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg-card via-transparent to-transparent" />
              <div className="absolute top-3 left-3 flex gap-2">
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider border ${catColor}`}>
                  {category}
                </span>
              </div>
              <div className="absolute top-3 right-3">
                <span className="px-2 py-0.5 rounded-full bg-bg-deepest/80 backdrop-blur-sm text-accent-gold text-xs font-semibold border border-accent-gold/30">
                  {year_display}
                </span>
              </div>
            </div>
          )}
          <div className="p-5">
            {!image_url && (
              <div className="flex items-center gap-2 mb-3">
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider border ${catColor}`}>
                  {category}
                </span>
                <span className="px-2 py-0.5 rounded-full bg-bg-deepest/80 text-accent-gold text-xs font-semibold border border-accent-gold/30">
                  {year_display}
                </span>
              </div>
            )}
            <h3 className="font-serif text-lg font-semibold text-text-primary mb-1.5 group-hover:text-accent-gold transition-colors duration-300 line-clamp-2">
              {title}
            </h3>
            <p className="text-text-muted text-sm leading-relaxed line-clamp-2 mb-3">
              {description}
            </p>
            <div className="flex items-center justify-between">
              <span className="text-xs text-text-muted">{region}</span>
              <div className="flex items-center gap-1.5">
                <div className="flex gap-0.5">
                  {Array.from({ length: 10 }).map((_, i) => (
                    <div
                      key={i}
                      className={`w-1.5 h-1.5 rounded-full ${
                        i < significance ? 'bg-accent-gold' : 'bg-border'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-[10px] text-text-muted ml-1">impact</span>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
