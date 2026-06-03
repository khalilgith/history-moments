'use client';

import { useEffect, useState, use } from 'react';

interface WarTimelineEvent {
  year: string;
  title: string;
  description: string;
}

interface WarFigure {
  name: string;
  role: string;
  description: string;
}

interface WarData {
  slug: string;
  name: string;
  subtitle: string;
  dateRange: string;
  eraName: string;
  eraAccent: string;
  coverQuery: string;
  overview: string;
  keyFacts: {
    dates: string;
    location: string;
    parties: string;
    casualties: string;
  };
  timeline: WarTimelineEvent[];
  notableFigures: WarFigure[];
  legacy: string;
  relatedWars: string[];
}

export default function WarDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const [war, setWar] = useState<WarData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/wars/${slug}`)
      .then(r => r.json())
      .then(data => {
        setWar(data.error ? null : data);
        setLoading(false);
      });
  }, [slug]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-8 h-8 border-2 border-accent-gold/30 border-t-accent-gold rounded-full animate-spin" />
      </div>
    );
  }

  if (!war) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-text-primary mb-4">War Not Found</h1>
        <p className="text-text-secondary mb-8">This conflict could not be found in our archives.</p>
        <a href="/wars" className="text-accent-gold hover:underline">← Back to war history</a>
      </div>
    );
  }

  return (
    <article className="animate-fade-in">
      {/* Cinematic Cover */}
      <section
        className="relative h-[50vh] md:h-[70vh] flex items-end overflow-hidden"
        style={{ background: `linear-gradient(135deg, ${war.eraAccent} 0%, #000 100%)` }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(255,255,255,0.03)_0%,_transparent_70%)]" />
        <div className="relative max-w-5xl mx-auto px-4 md:px-8 pb-12 md:pb-16 w-full">
          <p className="text-xs uppercase tracking-[0.2em] text-accent-gold/80 mb-2 font-mono">
            {war.eraName}
          </p>
          <h1
            className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-3 leading-tight"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {war.name}
          </h1>
          <p className="text-sm md:text-base text-white/60 tracking-wide font-mono">{war.dateRange}</p>
          <p className="text-lg md:text-xl text-white/80 mt-4 max-w-2xl font-light italic">
            {war.subtitle}
          </p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 md:px-8 py-10">
        {/* Overview */}
        <section className="mb-12">
          <h2 className="text-sm uppercase tracking-[0.2em] text-accent-gold mb-4 font-mono">Overview</h2>
          <p className="text-text-primary text-lg leading-relaxed">{war.overview}</p>
        </section>

        {/* Key Facts Sidebar */}
        <section className="mb-12">
          <h2 className="text-sm uppercase tracking-[0.2em] text-accent-gold mb-4 font-mono">Key Facts</h2>
          <div
            className="grid grid-cols-2 md:grid-cols-4 gap-px rounded-xl overflow-hidden border border-border-color"
          >
            {[
              { label: 'Dates', value: war.keyFacts.dates },
              { label: 'Location', value: war.keyFacts.location },
              { label: 'Parties', value: war.keyFacts.parties },
              { label: 'Casualties', value: war.keyFacts.casualties },
            ].map(fact => (
              <div key={fact.label} className="bg-bg-card p-4">
                <p className="text-text-muted text-xs mb-1">{fact.label}</p>
                <p className="text-text-primary text-sm leading-relaxed">{fact.value}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Timeline */}
        <section className="mb-12">
          <h2 className="text-sm uppercase tracking-[0.2em] text-accent-gold mb-6 font-mono">Timeline</h2>
          <div className="relative">
            <div className="absolute left-[11px] md:left-[15px] top-0 bottom-0 w-0.5" style={{ background: war.eraAccent }} />
            <div className="flex flex-col gap-6">
              {war.timeline.map((event, i) => (
                <div key={i} className="flex gap-4 md:gap-6">
                  <div className="relative flex-shrink-0">
                    <div className="w-6 h-6 md:w-8 md:h-8 rounded-full flex items-center justify-center border-2 border-bg-primary" style={{ background: war.eraAccent, borderColor: 'var(--bg-primary)' }}>
                      <span className="text-white text-[10px] md:text-xs font-bold">{i + 1}</span>
                    </div>
                  </div>
                  <div className="flex-1 bg-bg-card rounded-lg border border-border-color p-3 md:p-4">
                    <p className="text-accent-gold text-xs font-mono mb-1">{event.year}</p>
                    <h4 className="text-text-primary font-semibold text-sm mb-1">{event.title}</h4>
                    <p className="text-text-secondary text-xs leading-relaxed">{event.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Notable Figures */}
        <section className="mb-12">
          <h2 className="text-sm uppercase tracking-[0.2em] text-accent-gold mb-6 font-mono">Notable Figures</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {war.notableFigures.map((figure, i) => (
              <div key={i} className="bg-bg-card rounded-xl border border-border-color p-5">
                <div className="w-12 h-12 rounded-full flex items-center justify-center mb-3 text-white font-bold text-lg" style={{ background: war.eraAccent }}>
                  {figure.name.charAt(0)}
                </div>
                <h4 className="text-text-primary font-semibold text-sm">{figure.name}</h4>
                <p className="text-accent-gold text-xs mb-2">{figure.role}</p>
                <p className="text-text-secondary text-xs leading-relaxed">{figure.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Legacy & Impact */}
        <section className="mb-12">
          <h2 className="text-sm uppercase tracking-[0.2em] text-accent-gold mb-4 font-mono">Legacy & Impact</h2>
          <div className="bg-bg-card rounded-xl border border-border-color p-5 md:p-6">
            <p className="text-text-primary leading-relaxed">{war.legacy}</p>
          </div>
        </section>

        {/* Related Wars */}
        {war.relatedWars.length > 0 && (
          <section className="mb-12">
            <h2 className="text-sm uppercase tracking-[0.2em] text-accent-gold mb-4 font-mono">Explore Next</h2>
            <div className="flex flex-wrap gap-3">
              {war.relatedWars.map(rw => (
                <a
                  key={rw}
                  href={`/wars/${rw}`}
                  className="text-sm px-4 py-2 rounded-lg border border-border-color text-text-secondary hover:text-accent-gold hover:border-accent-gold/40 transition-all"
                >
                  {rw.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                </a>
              ))}
            </div>
          </section>
        )}

        <div className="border-t border-border-color pt-8">
          <a href="/wars" className="text-text-muted hover:text-accent-gold text-sm transition-colors">← Back to War History</a>
        </div>
      </div>
    </article>
  );
}
