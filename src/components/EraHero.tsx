'use client';

import { motion } from 'framer-motion';
import { getEraImage } from '@/lib/images';

interface EraHeroProps {
  eraId: string;
  title: string;
  subtitle: string;
  overlay?: boolean;
  height?: 'full' | 'half';
  children?: React.ReactNode;
}

export default function EraHero({
  eraId,
  title,
  subtitle,
  overlay = true,
  height = 'half',
  children,
}: EraHeroProps) {
  const img = getEraImage(eraId);

  return (
    <section
      className={`relative ${height === 'full' ? 'min-h-screen' : 'min-h-[50vh] md:min-h-[60vh]'} flex items-center justify-center overflow-hidden`}
    >
      <motion.div
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.5 }}
        className="absolute inset-0"
      >
        <img
          src={img.url}
          alt={img.alt}
          className="w-full h-full object-cover"
          loading="eager"
        />
      </motion.div>

      {overlay && (
        <div className="absolute inset-0 bg-gradient-to-b from-bg-deepest/80 via-bg-deepest/50 to-bg-deepest" />
      )}

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(212,168,67,0.08)_0%,transparent_60%)]" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          {children}
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold text-text-primary mb-4 drop-shadow-lg">
            {title}
          </h1>
          <p className="text-text-secondary text-lg md:text-xl max-w-2xl mx-auto drop-shadow-md">
            {subtitle}
          </p>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-bg-primary to-transparent" />
    </section>
  );
}
