'use client';

import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { sectionBackgrounds } from '@/lib/images';

const particles = Array.from({ length: 30 }).map((_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 2.5 + 0.5,
  speed: Math.random() * 0.4 + 0.15,
  opacity: Math.random() * 0.4 + 0.08,
  delay: Math.random() * 6,
}));

const eras = [
  { label: 'Prehistoric', years: '13.8B BCE – 3000 BCE', color: '#c4754a', id: 'prehistoric' },
  { label: 'Ancient', years: '3000 BCE – 500 CE', color: '#d4a843', id: 'ancient' },
  { label: 'Medieval', years: '500 – 1500 CE', color: '#7b5ea7', id: 'medieval' },
  { label: 'Early Modern', years: '1500 – 1800 CE', color: '#3b7fb5', id: 'early-modern' },
  { label: 'Modern', years: '1800 – 1945 CE', color: '#5a8c5c', id: 'modern' },
  { label: 'Contemporary', years: '1945 – Present', color: '#a83232', id: 'contemporary' },
];

export default function HeroSection() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [scrollY, setScrollY] = useState(0);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      });
    };
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('mousemove', handleMouse, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouse);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-bg-deepest">
        <motion.img
          ref={imgRef}
          initial={{ scale: 1.15, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.5 }}
          transition={{ duration: 2, ease: 'easeOut' }}
          src={sectionBackgrounds.hero.url}
          alt={sectionBackgrounds.hero.alt}
          className="w-full h-full object-cover"
          onError={(e) => { (e.target as HTMLImageElement).style.opacity = '0'; }}
          style={{
            transform: `translate(${mousePos.x * -10}px, ${mousePos.y * -10 - scrollY * 0.15}px) scale(1.1)`,
            transition: 'transform 0.3s ease-out',
          }}
        />
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-bg-deepest/60 via-bg-deepest/40 to-bg-deepest" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_40%,rgba(212,168,67,0.08)_0%,transparent_60%)]" />

      <div className="noise-overlay" />

      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full bg-accent-gold"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            opacity: p.opacity,
            animation: `float ${p.speed * 8 + 4}s ease-in-out ${p.delay}s infinite`,
            transform: `translate(${mousePos.x * p.speed * 25}px, ${mousePos.y * p.speed * 25}px)`,
          }}
        />
      ))}

      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center pt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent-gold/20 bg-bg-deepest/40 backdrop-blur-sm text-accent-gold-light text-xs font-medium uppercase tracking-[0.2em] mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-gold animate-breathe" />
            A Journey Through Time
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-text-primary leading-[1.1] mb-6 text-balance"
        >
          Moments That
          <br />
          <span className="gold-gradient-text">Shaped the World</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="text-text-secondary text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-light drop-shadow-sm"
        >
          Explore the defining events — from the birth of the universe to the dawn of AI.
          Discover the stories, people, and forces that shaped human civilization.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-wrap justify-center gap-3 md:gap-4"
        >
          <Link
            href="#timeline"
            className="px-6 py-3 md:px-8 md:py-3.5 gold-gradient-bg rounded-full text-bg-deepest text-sm md:text-base font-semibold hover:opacity-90 transition-all duration-300 shadow-lg shadow-accent-gold/20 hover:shadow-accent-gold/40 hover:scale-105"
          >
            Explore Timeline
          </Link>
          <Link
            href="#featured"
            className="px-6 py-3 md:px-8 md:py-3.5 rounded-full border border-border hover:border-accent-gold/50 bg-bg-deepest/30 backdrop-blur-sm text-text-secondary hover:text-accent-gold text-sm md:text-base font-medium transition-all duration-300 hover:bg-bg-hover/50"
          >
            Featured Events
          </Link>
          <Link
            href="#ai-historian"
            className="px-6 py-3 md:px-8 md:py-3.5 rounded-full border border-accent-gold/20 bg-accent-gold/5 backdrop-blur-sm text-accent-gold text-sm md:text-base font-medium hover:bg-accent-gold/10 transition-all duration-300 hover:scale-105"
          >
            Ask a Historian ⟡
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-16 md:mt-20"
        >
          <p className="text-text-muted text-xs uppercase tracking-[0.2em] mb-4">Explore by Era</p>
          <div className="flex flex-wrap justify-center gap-2 md:gap-3">
            {eras.map((era, i) => (
              <motion.a
                key={era.label}
                href={`/search?era=${era.id}`}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.9 + i * 0.08 }}
                className="group relative px-3 md:px-4 py-2 rounded-lg border border-border/50 bg-bg-deepest/30 backdrop-blur-sm hover:border-accent-gold/30 hover:bg-bg-deepest/50 transition-all duration-300"
              >
                <div className="text-xs md:text-sm font-medium text-text-secondary group-hover:text-accent-gold transition-colors">
                  {era.label}
                </div>
                <div className="text-[10px] text-text-muted opacity-0 group-hover:opacity-100 transition-opacity">
                  {era.years}
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <div className="flex flex-col items-center gap-2 text-text-muted">
          <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
          <div className="w-[1px] h-8 bg-gradient-to-b from-accent-gold/50 to-transparent animate-scroll-indicator" />
        </div>
      </motion.div>

      <style>{`
        @keyframes scroll-indicator {
          0%, 100% { transform: scaleY(0.3); opacity: 0.3; }
          50% { transform: scaleY(1); opacity: 1; }
        }
        .animate-scroll-indicator {
          animation: scroll-indicator 2s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}
