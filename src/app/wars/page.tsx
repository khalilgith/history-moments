'use client';

import { useEffect, useState } from 'react';

interface WarData {
  slug: string;
  name: string;
  subtitle: string;
  dateRange: string;
  eraName: string;
  eraAccent: string;
  overview: string;
  keyFacts: {
    dates: string;
    location: string;
    parties: string;
    casualties: string;
  };
}

const eras = [
  { name: 'Ancient World', accent: '#1a3a5c', range: '3000 BCE – 500 CE' },
  { name: 'Medieval', accent: '#1a3c2a', range: '500 – 1500 CE' },
  { name: 'Early Modern', accent: '#7a4010', range: '1500 – 1800' },
  { name: 'Modern Era', accent: '#7a2a15', range: '1800 – 1914' },
  { name: 'World Wars', accent: '#7a2a45', range: '1914 – 1945' },
  { name: 'Cold War Era', accent: '#3a2a6a', range: '1945 – 1991' },
];

function EraSection({ era, wars }: { era: typeof eras[0]; wars: WarData[] }) {
  const eraWars = wars.filter(w => w.eraName === era.name);

  return (
    <section className="mb-20">
      <div
        className="relative h-48 md:h-64 rounded-xl overflow-hidden mb-8 flex items-end"
        style={{ background: `linear-gradient(135deg, ${era.accent}dd 0%, ${era.accent}44 100%)` }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(255,255,255,0.05)_0%,_transparent_70%)]" />
        <div className="relative p-6 md:p-8">
          <p className="text-xs uppercase tracking-[0.2em] text-white/60 mb-1">{era.range}</p>
          <h2 className="text-3xl md:text-4xl font-bold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
            {era.name}
          </h2>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {eraWars.map(war => (
          <a
            key={war.slug}
            href={`/wars/${war.slug}`}
            className="group bg-bg-card rounded-xl border border-border-color overflow-hidden hover:-translate-y-1 transition-all duration-300"
            style={{ '--era-accent': era.accent } as React.CSSProperties}
          >
            <div className="h-36 relative overflow-hidden" style={{ background: `linear-gradient(135deg, ${era.accent}33, ${era.accent}11)` }}>
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,_rgba(255,255,255,0.03)_0%,_transparent_60%)]" />
              <div className="absolute bottom-3 left-4">
                <p className="text-xs text-white/50 font-mono">{war.dateRange}</p>
              </div>
            </div>
            <div className="p-4">
              <h3 className="text-text-primary font-semibold group-hover:text-accent-gold transition-colors mb-1">
                {war.name}
              </h3>
              <p className="text-text-muted text-xs leading-relaxed line-clamp-2">{war.subtitle}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

export default function WarsPage() {
  const [wars, setWars] = useState<WarData[]>([]);

  useEffect(() => {
    fetch('/api/wars')
      .then(r => r.json())
      .then(data => setWars(data.data));
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 py-12 animate-fade-in">
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
          <span className="bg-gold-gradient bg-clip-text text-transparent">War</span> History
        </h1>
        <p className="text-text-secondary text-lg max-w-2xl">
          From the ancient battlefields of Marathon to the jungles of Vietnam — explore the conflicts that shaped civilization, organized by era.
        </p>
      </div>

      {eras.map(era => (
        <EraSection key={era.name} era={era} wars={wars} />
      ))}
    </div>
  );
}
