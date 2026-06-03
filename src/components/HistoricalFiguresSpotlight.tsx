'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import BackgroundImage from './BackgroundImage';
import { sectionBackgrounds, figurePortraits } from '@/lib/images';

const figures = [
  { name: 'Julius Caesar', role: 'Roman General & Dictator', era: 'Ancient', slug: 'the-life-of-julius-caesar', color: '#a83232', imageKey: 'julius-caesar' },
  { name: 'Cleopatra VII', role: 'Last Pharaoh of Egypt', era: 'Ancient', slug: 'unification-of-egypt', color: '#d4a843', imageKey: 'cleopatra' },
  { name: 'Confucius', role: 'Chinese Philosopher', era: 'Ancient', slug: 'life-of-confucius', color: '#7b5ea7', imageKey: 'confucius' },
  { name: 'Alexander the Great', role: 'Macedonian Conqueror', era: 'Ancient', slug: 'alexander-the-great', color: '#c4754a', imageKey: 'alexander' },
  { name: 'Leonardo da Vinci', role: 'Renaissance Polymath', era: 'Early Modern', slug: 'leonardo-da-vincis-high-renaissance', color: '#3b7fb5', imageKey: 'leonardo' },
  { name: 'Isaac Newton', role: 'Physicist & Mathematician', era: 'Early Modern', slug: 'newtons-laws-of-motion', color: '#5a8c5c', imageKey: 'newton' },
  { name: 'Napoleon Bonaparte', role: 'French Emperor', era: 'Modern', slug: 'napoleonic-wars', color: '#a83232', imageKey: 'napoleon' },
  { name: 'Marie Curie', role: 'Physicist & Chemist', era: 'Modern', slug: 'theory-of-relativity', color: '#7b5ea7', imageKey: 'curie' },
  { name: 'Mahatma Gandhi', role: 'Independence Leader', era: 'Contemporary', slug: 'indian-independence-and-partition', color: '#5a8c5c', imageKey: 'gandhi' },
  { name: 'Martin Luther King Jr.', role: 'Civil Rights Leader', era: 'Contemporary', slug: 'civil-rights-movement', color: '#d4a843', imageKey: 'mlk' },
];

function FigurePortrait({ figure }: { figure: typeof figures[0] }) {
  const [errored, setErrored] = useState(false);
  const fp = figurePortraits[figure.imageKey];

  if (errored || !fp?.url) {
    return (
      <div
        className="w-full h-full flex items-center justify-center text-lg font-bold font-serif text-white"
        style={{ backgroundColor: figure.color }}
      >
        {figure.name.charAt(0)}
      </div>
    );
  }

  return (
    <img
      src={fp.url}
      alt={figure.name}
      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
      onError={() => setErrored(true)}
    />
  );
}

export default function HistoricalFiguresSpotlight() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % figures.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const active = figures[activeIndex];
  const portraitUrl = figurePortraits[active.imageKey]?.url || '';

  return (
    <section className="section-padding relative overflow-hidden">
      <BackgroundImage src={sectionBackgrounds.figures.url} containerClassName="opacity-[0.05]" />
      <div className="absolute inset-0 bg-gradient-to-b from-bg-primary via-bg-primary/95 to-bg-primary pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_50%_at_50%_50%,rgba(123,94,167,0.03)_0%,transparent_60%)]" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10"
        >
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-text-primary mb-4">
            Historical <span className="gold-gradient-text">Figures</span>
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl">
            The individuals who changed the course of history — their lives, their legacies.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 mb-10">
          {figures.map((figure, i) => (
            <motion.div
              key={figure.name}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <Link
                href={`/event/${figure.slug}`}
                className="group block p-4 rounded-xl bg-bg-card/50 border border-border/50 hover:border-accent-gold/30 card-hover text-center"
              >
                <div className="relative w-14 h-14 mx-auto mb-3 rounded-full overflow-hidden border-2 border-transparent group-hover:border-accent-gold/50 transition-all duration-300">
                  <FigurePortrait figure={figure} />
                </div>
                <h3 className="font-serif text-sm font-semibold text-text-primary group-hover:text-accent-gold transition-colors">
                  {figure.name}
                </h3>
                <p className="text-[10px] text-text-muted uppercase tracking-wider mt-1">{figure.era}</p>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          key={active.name}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative bg-gradient-to-br from-bg-card to-bg-elevated border border-border/50 rounded-2xl p-8 md:p-10 overflow-hidden"
        >
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `url(${portraitUrl})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />
          <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10 relative z-10">
            <div className="relative w-20 h-20 md:w-28 md:h-28 rounded-full overflow-hidden border-2 border-accent-gold/30 shrink-0">
              <FigurePortrait figure={active} />
            </div>
            <div className="flex-1 text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-gold/10 text-accent-gold text-xs uppercase tracking-wider mb-3 border border-accent-gold/20">
                Featured Figure — {active.era}
              </div>
              <h3 className="font-serif text-2xl md:text-3xl font-bold text-text-primary mb-2">{active.name}</h3>
              <p className="text-text-secondary text-lg font-light mb-4">{active.role}</p>
              <Link
                href={`/event/${active.slug}`}
                className="inline-flex items-center gap-2 text-accent-gold text-sm font-medium hover:gap-3 transition-all"
              >
                Explore their story →
              </Link>
            </div>
          </div>

          <div className="flex justify-center gap-1.5 mt-6 relative z-10">
            {figures.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className={`h-2 rounded-full transition-all duration-500 ${
                  i === activeIndex ? 'bg-accent-gold w-6' : 'bg-border hover:bg-text-muted w-2'
                }`}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
