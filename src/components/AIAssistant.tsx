'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import BackgroundImage from './BackgroundImage';
import { sectionBackgrounds } from '@/lib/images';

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
    const userMsg: Message = { role: 'user', content: text };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const response = getResponse(text);
      setMessages((prev) => [...prev, { role: 'assistant', content: response }]);
      setIsTyping(false);
    }, 800 + Math.random() * 1200);
  };

  return (
    <section id="ai-historian" className="section-padding relative overflow-hidden">
      <BackgroundImage src={sectionBackgrounds.ai.url} />
      <div className="absolute inset-0 bg-gradient-to-b from-bg-primary via-bg-primary/95 to-bg-primary pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_30%_50%,rgba(212,168,67,0.04)_0%,transparent_60%)]" />

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent-gold/20 bg-accent-gold/5 backdrop-blur-sm text-accent-gold-light text-xs font-medium uppercase tracking-[0.2em] mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-gold animate-breathe" />
            AI-Powered — Ask a Historian
          </div>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-text-primary mb-4">
            Ask a <span className="gold-gradient-text">Historian</span>
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Your personal AI guide to world history. Ask anything about events, figures, civilizations, or eras. Choose your difficulty level.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-bg-card/90 to-bg-elevated/90 backdrop-blur-sm border border-border/50 rounded-2xl overflow-hidden gold-glow"
        >
          <div className="p-4 border-b border-border/50 flex items-center gap-3">
            <div className="w-9 h-9 rounded-full gold-gradient-bg flex items-center justify-center text-bg-deepest text-xs font-bold">
              AI
            </div>
            <div>
              <p className="text-sm font-medium text-text-primary">The Historical Archive</p>
              <p className="text-xs text-text-muted">AI Historian — Online</p>
            </div>
            <div className="ml-auto flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-accent-green animate-breathe" />
              <span className="text-[10px] text-text-muted uppercase tracking-wider">Expert Mode</span>
            </div>
          </div>

          <div className="h-[400px] overflow-y-auto p-4 md:p-6 space-y-4 bg-bg-deepest/20">
            {messages.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 }}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] md:max-w-[75%] p-4 rounded-2xl ${
                    msg.role === 'user'
                      ? 'gold-gradient-bg text-bg-deepest rounded-br-md'
                      : 'bg-bg-hover/60 backdrop-blur-sm border border-border/50 text-text-secondary rounded-bl-md'
                  }`}
                >
                  {msg.role === 'assistant' ? (
                    <div className="prose prose-sm prose-invert max-w-none">
                      {msg.content.split('\n').map((line, li) => {
                        if (line.startsWith('## ')) {
                          return <h3 key={li} className="font-serif text-text-primary font-semibold text-base mt-2 mb-1">{line.replace('## ', '')}</h3>;
                        }
                        if (line.startsWith('| ')) {
                          return <p key={li} className="text-xs font-mono text-text-muted mb-0.5 leading-relaxed">{line}</p>;
                        }
                        if (line.startsWith('- **')) {
                          return <p key={li} className="text-sm ml-2 mb-1">{line}</p>;
                        }
                        if (line.startsWith('**')) {
                          return <p key={li} className="text-sm font-semibold text-text-primary mt-1 mb-0.5">{line.replace(/\*\*/g, '')}</p>;
                        }
                        if (/^[1-4]\./.test(line)) {
                          return <p key={li} className="text-sm ml-2 mb-1">{line}</p>;
                        }
                        if (line.trim() === '') return <br key={li} />;
                        return <p key={li} className="text-sm leading-relaxed">{line}</p>;
                      })}
                    </div>
                  ) : (
                    <p className="text-sm font-medium">{msg.content}</p>
                  )}
                </div>
              </motion.div>
            ))}

            {isTyping && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex justify-start"
              >
                <div className="bg-bg-hover/60 backdrop-blur-sm border border-border/50 rounded-2xl rounded-bl-md p-4">
                  <div className="flex gap-1.5">
                    {[0, 0.15, 0.3].map((d, i) => (
                      <span
                        key={i}
                        className="w-2 h-2 rounded-full bg-accent-gold/60 animate-bounce"
                        style={{ animationDelay: `${d}s` }}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
            <div ref={endRef} />
          </div>

          <div className="p-4 border-t border-border/50">
            <div className="flex flex-wrap gap-2 mb-3">
              {suggestions.map((s) => (
                <button
                  key={s}
                  onClick={() => handleSend(s)}
                  disabled={isTyping}
                  className="px-3 py-1 rounded-full text-xs text-text-muted border border-border/50 hover:border-accent-gold/30 hover:text-accent-gold transition-all disabled:opacity-30"
                >
                  {s}
                </button>
              ))}
            </div>
            <form
              onSubmit={(e) => { e.preventDefault(); handleSend(input); }}
              className="flex gap-2"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask a historical question..."
                disabled={isTyping}
                className="flex-1 px-4 py-3 bg-bg-deepest/50 border border-border/50 rounded-xl text-sm text-text-primary placeholder:text-text-muted/50 focus:outline-none focus:border-accent-gold/50 transition-colors disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={isTyping || !input.trim()}
                className="px-5 py-3 gold-gradient-bg rounded-xl text-bg-deepest font-semibold hover:opacity-90 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
              >
                Send
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
