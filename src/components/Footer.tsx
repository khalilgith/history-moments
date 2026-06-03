'use client';

import Link from 'next/link';

const footerLinks = [
  {
    title: 'Explore',
    links: [
      { label: 'Timeline', href: '/#timeline' },
      { label: 'Wars', href: '/wars' },
      { label: 'Search', href: '/search' },
      { label: 'Random Event', href: '/api/events/random' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'About', href: '#' },
      { label: 'Documentaries', href: '#' },
      { label: 'Historical Maps', href: '#' },
      { label: 'Bibliography', href: '#' },
    ],
  },
  {
    title: 'Connect',
    links: [
      { label: 'Twitter / X', href: '#' },
      { label: 'GitHub', href: '#' },
      { label: 'Newsletter', href: '#newsletter' },
      { label: 'Contact', href: '#' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-border/50 bg-bg-deepest">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_1px_at_50%_0%,rgba(212,168,67,0.08)_0%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-16 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <span className="w-9 h-9 rounded-full gold-gradient-bg flex items-center justify-center text-bg-deepest font-bold font-serif">
                H
              </span>
              <span className="text-text-primary font-serif text-lg">
                History <span className="gold-gradient-text font-semibold">Moments</span>
              </span>
            </Link>
            <p className="text-text-muted text-sm leading-relaxed mb-6">
              Exploring the events that shaped humanity — from the Big Bang to the present day.
              A journey through time, culture, and civilization.
            </p>
            <div className="flex gap-3">
              {['X', '✧', '◆', '○'].map((icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-full border border-border hover:border-accent-gold/50 flex items-center justify-center text-text-muted hover:text-accent-gold transition-all duration-300 hover:bg-accent-gold/5"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {footerLinks.map((section) => (
            <div key={section.title}>
              <h4 className="text-text-primary font-serif text-sm font-semibold uppercase tracking-widest mb-4">
                {section.title}
              </h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-text-muted hover:text-accent-gold text-sm transition-colors duration-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div id="newsletter" className="border-t border-border/50 pt-8 mb-8">
          <div className="max-w-md mx-auto text-center">
            <h3 className="text-text-primary font-serif text-lg mb-2">The Chronicle</h3>
            <p className="text-text-muted text-sm mb-4">
              Receive a weekly dispatch of historical wonders, curated events, and exclusive content.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex gap-2"
            >
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2.5 bg-bg-card border border-border rounded-lg text-sm text-text-primary placeholder:text-text-muted/50 focus:outline-none focus:border-accent-gold/50 transition-colors"
              />
              <button
                type="submit"
                className="px-5 py-2.5 gold-gradient-bg rounded-lg text-bg-deepest text-sm font-semibold hover:opacity-90 transition-opacity whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-border/50 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-text-muted text-xs">
            &copy; {new Date().getFullYear()} History Moments — exploring the events that shaped humanity
          </p>
          <div className="flex gap-6 text-xs text-text-muted">
            <a href="#" className="hover:text-accent-gold transition-colors">Privacy</a>
            <a href="#" className="hover:text-accent-gold transition-colors">Terms</a>
            <a href="#" className="hover:text-accent-gold transition-colors">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
