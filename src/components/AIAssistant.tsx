'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const suggestions = [
  'What was the Roman Empire?',
  'Tell me about the Industrial Revolution',
  'Compare Ancient Egypt and Ancient Greece',
  'What happened in 1066?',
];

const responses: Record<string, string> = {
  'roman empire': `## The Roman Empire\n\n**Duration:** 27 BCE – 476 CE (Western) / 1453 CE (Eastern)\n\nThe Roman Empire was one of the largest and most influential empires in world history. At its peak under Emperor Trajan in 117 CE, it spanned approximately 5 million square kilometers — from Britain to Mesopotamia.\n\n### Key Contributions\n- **Law & Government:** Roman law forms the basis of many modern legal systems\n- **Engineering:** Aqueducts, roads (over 400,000 km), concrete, arches, and the Colosseum\n- **Language:** Latin evolved into the Romance languages (Italian, French, Spanish, Portuguese, Romanian)\n- **Culture:** Spread of Christianity, Greco-Roman art, philosophy, and literature\n\nThe empire's fall in 476 CE marked the beginning of the Middle Ages in Europe. The Eastern Roman (Byzantine) Empire continued until 1453.`,
  'industrial revolution': `## The Industrial Revolution\n\n**Period:** c. 1760 – 1840\n\nThe Industrial Revolution was the transition from hand production methods to machines, new chemical manufacturing and iron production processes, improved water power and steam engines, and the rise of the factory system.\n\n### Causes\n- Agricultural Revolution freed labor for industrial work\n- Abundant coal and iron ore in Britain\n- Stable political system and property rights encouraged investment\n- Colonial trade networks provided raw materials and markets\n\n### Key Inventions\n- **Steam Engine (1769):** James Watt's improved design powered factories and transport\n- **Spinning Jenny (1764):** Revolutionized textile production\n- **Bessemer Process (1856):** Enabled mass steel production\n\n### Impact\nThe Industrial Revolution fundamentally transformed society: urbanization accelerated, working conditions led to the labor movement, living standards eventually rose, and global power balances shifted toward industrialized nations.`,
};

function getResponse(input: string): string {
  const lower = input.toLowerCase();
  if (lower.includes('roman empire') || lower.includes('ancient rome')) {
    return responses['roman empire'];
  }
  if (lower.includes('industrial revolution')) {
    return responses['industrial revolution'];
  }
  if (lower.includes('1066')) {
    return `## The Year 1066\n\nThe Norman Conquest of England. William the Conqueror defeated Harold Godwinson at the Battle of Hastings on October 14, 1066, forever transforming English society, language, and governance. The Domesday Book, castles like the Tower of London, and the fusion of Norman French with Old English to create Middle English all stem from this pivotal year.`;
  }
  if (lower.includes('compare') && lower.includes('egypt') && lower.includes('greece')) {
    return `## Ancient Egypt vs Ancient Greece\n\n| Aspect | Ancient Egypt | Ancient Greece |\n|--------|--------------|----------------|\n| **Period** | 3100-332 BCE | 800-146 BCE |\n| **Government** | Theocratic monarchy | City-states (democracy, oligarchy) |\n| **Religion** | Polytheistic with emphasis on afterlife | Polytheistic with human-like gods |\n| **Architecture** | Pyramids, temples, obelisks | Temples, theaters, agoras |\n| **Writing** | Hieroglyphics | Greek alphabet |\n| **Legacy** | Medicine, astronomy, monumental architecture | Philosophy, democracy, theater, science |\n\nWhile Egypt focused on stability, continuity, and the afterlife, Greece emphasized individual achievement, rational inquiry, and civic participation.`;
  }
  if (lower.includes('hello') || lower.includes('hi ') || lower.includes('hey')) {
    return `Greetings, history explorer! I'm your AI historian. You can ask me about:\n\n- **Events:** "What was the French Revolution?"\n- **Comparisons:** "Compare Rome and Greece"\n- **Dates:** "What happened in 1492?"\n- **People:** "Tell me about Julius Caesar"\n- **Eras:** "Explain the Renaissance"\n\nWhat would you like to learn about?`;
  }
  return `That's a fascinating question! While I don't have a detailed answer prepared for "${input.slice(0, 60)}...", I can tell you that this topic is part of the rich tapestry of human history. Here are some suggestions:\n\n1. **Search our database** of 90+ curated historical events\n2. **Explore the timeline** to find related moments\n3. **Try the quiz** to test your knowledge\n4. **Browse by era** — Prehistoric, Ancient, Medieval, Early Modern, Modern, or Contemporary\n\nFeel free to ask about specific events, figures, or civilizations!`;
}

function toRoman(n: number): string {
  const vals = [1000, 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1];
  const syms = ['M', 'CM', 'D', 'CD', 'C', 'XC', 'L', 'XL', 'X', 'IX', 'V', 'IV', 'I'];
  let result = '';
  for (let i = 0; i < vals.length; i++) {
    while (n >= vals[i]) { result += syms[i]; n -= vals[i]; }
  }
  return result;
}

function renderContent(content: string) {
  return content.split('\n').map((line, li) => {
    if (line.startsWith('## ') || line.startsWith('### ')) {
      const text = line.replace(/^#{2,3}\s/, '');
      return (
        <h3 key={li} className="font-serif text-accent-gold text-sm font-semibold uppercase tracking-[0.18em] mt-4 mb-2 first:mt-0">
          {text}
        </h3>
      );
    }
    if (line.startsWith('| ')) {
      return (
        <p key={li} className="text-[11px] font-mono text-text-muted/60 mb-0.5 leading-relaxed whitespace-pre">
          {line}
        </p>
      );
    }
    if (line.startsWith('- **')) {
      const match = line.match(/^- \*\*(.*?)\*\*:?\s*(.*)/);
      if (match) {
        return (
          <p key={li} className="text-sm text-text-secondary mb-1.5 flex gap-2.5 leading-relaxed">
            <span className="text-accent-gold/40 shrink-0 mt-0.5">—</span>
            <span>
              <span className="text-text-primary font-medium">{match[1]}:</span>
              {' '}{match[2]}
            </span>
          </p>
        );
      }
    }
    if (line.startsWith('- ')) {
      return (
        <p key={li} className="text-sm text-text-secondary mb-1.5 flex gap-2.5 leading-relaxed">
          <span className="text-accent-gold/40 shrink-0 mt-0.5">—</span>
          <span>{line.slice(2)}</span>
        </p>
      );
    }
    if (line.startsWith('**') && line.endsWith('**')) {
      return (
        <p key={li} className="text-sm font-semibold text-text-primary mt-2 mb-0.5">
          {line.replace(/\*\*/g, '')}
        </p>
      );
    }
    if (/^\d\./.test(line)) {
      return (
        <p key={li} className="text-sm text-text-secondary mb-1.5 ml-3 leading-relaxed">{line}</p>
      );
    }
    if (line.trim() === '') return <div key={li} className="h-2" />;
    return (
      <p key={li} className="text-sm text-text-secondary leading-relaxed mb-1">{line}</p>
    );
  });
}

export default function AIAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: 'Welcome to the History Archive. I am your AI historian. Ask me about any event, figure, or era — or try one of the suggestions below.' },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (hasInteracted) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping, hasInteracted]);

  const handleSend = (text: string) => {
    if (!text.trim() || isTyping) return;
    setHasInteracted(true);
    setMessages((prev) => [...prev, { role: 'user', content: text }]);
    setInput('');
    setIsTyping(true);
    setTimeout(() => {
      setMessages((prev) => [...prev, { role: 'assistant', content: getResponse(text) }]);
      setIsTyping(false);
    }, 800 + Math.random() * 1200);
  };

  return (
    <section id="ai-historian" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_40%,rgba(212,168,67,0.03)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">

        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10"
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-accent-gold/20 to-accent-gold/40" />
            <span className="font-mono text-[9px] text-accent-gold/35 uppercase tracking-[0.45em]">
              ARCHIVE · CONSULTATION
            </span>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent via-accent-gold/20 to-accent-gold/40" />
          </div>

          <div className="flex items-end gap-8">
            <div className="flex-1">
              <h2 className="font-serif text-4xl md:text-[3.5rem] font-bold text-text-primary leading-[1.05] mb-3">
                Ask the<br />
                <span className="gold-gradient-text">Historian</span>
              </h2>
              <p className="text-text-muted text-sm max-w-xs leading-relaxed">
                Consult the archive on any event, figure, or civilization across human history.
              </p>
            </div>

            {/* Decorative medallion */}
            <div className="hidden md:flex shrink-0 flex-col items-center gap-1.5 mb-1">
              <div className="relative w-20 h-20 flex items-center justify-center">
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 80 80">
                  <circle cx="40" cy="40" r="37" fill="none" stroke="rgba(212,168,67,0.15)" strokeWidth="1" />
                  <circle cx="40" cy="40" r="30" fill="none" stroke="rgba(212,168,67,0.08)" strokeWidth="1" strokeDasharray="3 4" />
                </svg>
                <span className="font-serif text-3xl font-bold text-accent-gold/25 relative z-10">H</span>
              </div>
              <span className="font-mono text-[8px] text-accent-gold/25 uppercase tracking-[0.3em]">HISTORICA</span>
            </div>
          </div>
        </motion.div>

        {/* ── Codex Container ── */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          {/* Top bar */}
          <div className="flex items-center justify-between px-5 py-2.5 border border-accent-gold/12 border-b-0 bg-bg-deepest/80">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-accent-gold/50 animate-pulse" />
              <span className="font-mono text-[9px] text-accent-gold/35 uppercase tracking-[0.35em]">
                SESSION ACTIVE
              </span>
            </div>
            <span className="font-mono text-[9px] text-text-muted/20 uppercase tracking-[0.25em]">
              HISTORICA ARCHIVUM
            </span>
            <span className="font-mono text-[9px] text-text-muted/20 uppercase tracking-[0.2em]">
              {messages.length} {messages.length === 1 ? 'ENTRY' : 'ENTRIES'}
            </span>
          </div>

          {/* Transcript scroll */}
          <div className="border border-accent-gold/12 border-t border-b-0 bg-bg-deepest/50 backdrop-blur-sm h-[460px] overflow-y-auto">
            <AnimatePresence initial={false}>
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35 }}
                >
                  {/* Entry */}
                  <div className={`px-6 md:px-9 py-5 ${msg.role === 'user' ? 'bg-accent-gold/[0.025]' : ''}`}>
                    {/* Entry meta row */}
                    <div className="flex items-center gap-3 mb-3.5">
                      <span className="font-mono text-[9px] text-accent-gold/30 tracking-[0.1em] shrink-0 w-7 text-right">
                        {toRoman(i + 1)}
                      </span>
                      <div className="h-px flex-1 bg-gradient-to-r from-accent-gold/15 to-transparent" />
                      <span className={`font-mono text-[8px] uppercase tracking-[0.3em] shrink-0 ${
                        msg.role === 'assistant' ? 'text-accent-gold/45' : 'text-text-muted/30'
                      }`}>
                        {msg.role === 'assistant' ? 'The Archivist' : 'Inquiry'}
                      </span>
                    </div>

                    {/* Content */}
                    {msg.role === 'assistant' ? (
                      <div className="pl-10 border-l border-accent-gold/12">
                        {renderContent(msg.content)}
                      </div>
                    ) : (
                      <div className="pl-10">
                        <p className="font-serif text-text-primary text-base italic leading-relaxed">
                          &ldquo;{msg.content}&rdquo;
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Separator */}
                  {i < messages.length - 1 && (
                    <div className="px-6 md:px-9">
                      <div className="h-px bg-gradient-to-r from-transparent via-accent-gold/8 to-transparent" />
                    </div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Typing indicator */}
            <AnimatePresence>
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="px-6 md:px-9 py-5"
                >
                  <div className="flex items-center gap-3 mb-3.5">
                    <span className="font-mono text-[9px] text-accent-gold/30 tracking-[0.1em] shrink-0 w-7 text-right">
                      {toRoman(messages.length + 1)}
                    </span>
                    <div className="h-px flex-1 bg-gradient-to-r from-accent-gold/15 to-transparent" />
                    <span className="font-mono text-[8px] uppercase tracking-[0.3em] text-accent-gold/45 shrink-0">
                      The Archivist
                    </span>
                  </div>
                  <div className="pl-10 border-l border-accent-gold/12">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-[11px] italic text-accent-gold/30 tracking-wide">
                        Consulting the archives
                      </span>
                      <span className="flex gap-1">
                        {[0, 0.18, 0.36].map((d, idx) => (
                          <span
                            key={idx}
                            className="inline-block w-1 h-1 rounded-full bg-accent-gold/35 animate-bounce"
                            style={{ animationDelay: `${d}s` }}
                          />
                        ))}
                      </span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div ref={endRef} />
          </div>

          {/* ── Input panel ── */}
          <div className="border border-accent-gold/12 border-t-0 bg-bg-deepest/70 backdrop-blur-sm px-6 md:px-9 pt-4 pb-5">

            {/* Suggestions */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 mb-4">
              <span className="font-mono text-[8px] text-accent-gold/25 uppercase tracking-[0.25em] shrink-0">
                Common ·
              </span>
              {suggestions.map((s) => (
                <button
                  key={s}
                  onClick={() => handleSend(s)}
                  disabled={isTyping}
                  className="font-mono text-[10px] text-text-muted/40 border border-accent-gold/10 px-2.5 py-1 hover:border-accent-gold/30 hover:text-accent-gold/60 transition-all duration-200 disabled:opacity-20 tracking-wide"
                >
                  {s}
                </button>
              ))}
            </div>

            {/* Input row */}
            <form
              onSubmit={(e) => { e.preventDefault(); handleSend(input); }}
              className="flex items-center gap-4"
            >
              <span className="text-accent-gold/25 font-mono text-lg shrink-0 select-none leading-none">›</span>
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Inscribe your inquiry…"
                disabled={isTyping}
                className="flex-1 bg-transparent font-serif italic text-sm text-text-primary placeholder:text-text-muted/25 focus:outline-none disabled:opacity-30 border-b border-accent-gold/12 focus:border-accent-gold/35 pb-1 transition-colors duration-200"
              />
              <motion.button
                type="submit"
                disabled={isTyping || !input.trim()}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="shrink-0 px-5 py-2 font-mono text-[10px] uppercase tracking-[0.25em] text-accent-gold/70 border border-accent-gold/25 hover:bg-accent-gold/8 hover:text-accent-gold hover:border-accent-gold/40 disabled:opacity-20 disabled:cursor-not-allowed transition-all duration-200"
              >
                Consult →
              </motion.button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
