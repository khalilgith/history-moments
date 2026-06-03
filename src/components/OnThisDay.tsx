'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import BackgroundImage from './BackgroundImage';
import { sectionBackgrounds } from '@/lib/images';

interface HistoryEvent {
  slug: string;
  title: string;
  year: number;
  year_display: string;
  category: string;
  description: string;
}

const historicalDates: Record<string, { event: string; year: string; slug: string }[]> = {
  '1-1': [{ event: 'Julius Caesar crosses the Rubicon', year: '49 BCE', slug: 'the-life-of-julius-caesar' }],
  '7-20': [{ event: 'Apollo 11 lands on the Moon', year: '1969 CE', slug: 'the-space-race' }],
  '6-6': [{ event: 'D-Day landings in Normandy', year: '1944 CE', slug: 'world-war-ii-begins' }],
  '10-12': [{ event: 'Columbus reaches the Americas', year: '1492 CE', slug: 'columbus-reaches-the-americas' }],
  '7-14': [{ event: 'Storming of the Bastille', year: '1789 CE', slug: 'french-revolution' }],
  '12-25': [{ event: 'Charlemagne crowned Emperor', year: '800 CE', slug: 'charlemagne-crowned-emperor' }],
  '10-31': [{ event: 'Martin Luther posts the 95 Theses', year: '1517 CE', slug: 'protestant-reformation-begins' }],
  '9-11': [{ event: 'September 11 attacks', year: '2001 CE', slug: '9-11-attacks' }],
  '3-15': [{ event: 'The Ides of March — Julius Caesar assassinated', year: '44 BCE', slug: 'the-life-of-julius-caesar' }],
  '8-6': [{ event: 'Atomic bomb dropped on Hiroshima', year: '1945 CE', slug: 'atomic-bomb-and-end-of-wwii' }],
  '10-14': [{ event: 'Battle of Hastings', year: '1066 CE', slug: 'norman-conquest-of-england' }],
  '12-16': [{ event: 'Boston Tea Party', year: '1773 CE', slug: 'american-revolution-begins' }],
  '4-12': [{ event: 'Yuri Gagarin becomes first human in space', year: '1961 CE', slug: 'the-space-race' }],
  '11-9': [{ event: 'Fall of the Berlin Wall', year: '1989 CE', slug: 'fall-of-the-berlin-wall' }],
};

export default function OnThisDay() {
  const [events, setEvents] = useState<{ event: string; year: string; slug: string }[]>([]);
  const [todayStr, setTodayStr] = useState('1-1');
  useEffect(() => {
    const d = new Date();
    const key = `${d.getMonth() + 1}-${d.getDate()}`;
    setTodayStr(key);
    setEvents(historicalDates[key] || []);
  }, []);

  const displayEvents = events.length > 0
    ? events
    : [{ event: 'The Library of Alexandria is founded', year: 'c. 283 BCE', slug: 'unification-of-egypt' }];

  return (
    <section className="section-padding relative overflow-hidden">
      <BackgroundImage src={sectionBackgrounds.onthisday.url} containerClassName="opacity-[0.07]" />
      <div className="absolute inset-0 bg-gradient-to-b from-bg-primary via-bg-primary/95 to-bg-primary pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_50%_at_50%_50%,rgba(212,168,67,0.03)_0%,transparent_60%)]" />

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent-gold/20 bg-accent-gold/5 backdrop-blur-sm text-accent-gold-light text-xs font-medium uppercase tracking-[0.2em] mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-gold animate-breathe" />
            On This Day
          </div>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-text-primary mb-4">
            Today in <span className="gold-gradient-text">History</span>
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Discover what happened on this date throughout the centuries.
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={todayStr}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="relative"
          >
            {displayEvents.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="relative bg-gradient-to-br from-bg-card/80 to-bg-elevated/80 backdrop-blur-sm border border-accent-gold/20 rounded-2xl p-8 md:p-12 text-center gold-glow overflow-hidden"
              >
                <div
                  className="absolute inset-0 opacity-[0.04]"
                  style={{
                    backgroundImage: `url(${sectionBackgrounds.onthisday.url})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                  }}
                />
                <div className="absolute -top-20 -right-20 w-40 h-40 bg-accent-gold/5 rounded-full blur-3xl" />
                <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-accent-warm/5 rounded-full blur-3xl" />

                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.4, type: 'spring', stiffness: 100 }}
                  className="inline-block mb-6"
                >
                  <span className="font-alt text-7xl md:text-8xl font-bold gold-gradient-text drop-shadow-lg">
                    {item.year.match(/\d+/)?.[0] ?? item.year}
                  </span>
                  <span className="block text-accent-gold text-sm uppercase tracking-[0.3em] mt-1">
                    {item.year.includes('BCE') ? 'BCE' : 'CE'}
                  </span>
                </motion.div>

                <p className="font-serif text-xl md:text-3xl text-text-primary font-semibold mb-6 leading-relaxed">
                  &ldquo;{item.event}&rdquo;
                </p>

                <div className="flex items-center justify-center gap-2 mb-6">
                  <span className="w-2 h-2 rounded-full bg-accent-gold animate-breathe" />
                  <span className="text-text-muted text-sm uppercase tracking-wider">
                    {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}
                  </span>
                </div>

                {item.slug && (
                  <Link
                    href={`/event/${item.slug}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full gold-gradient-bg text-bg-deepest text-sm font-semibold hover:opacity-90 transition-all shadow-lg shadow-accent-gold/20 hover:shadow-accent-gold/40"
                  >
                    Read the full story →
                  </Link>
                )}
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
