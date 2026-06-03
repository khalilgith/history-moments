'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const questions = [
  {
    question: 'In which year did the French Revolution begin?',
    options: ['1776', '1789', '1799', '1804'],
    answer: 1,
    explanation: 'The French Revolution began in 1789 with the storming of the Bastille on July 14.',
  },
  {
    question: 'Which empire built the Great Wall of China?',
    options: ['Han Dynasty', 'Tang Dynasty', 'Ming Dynasty', 'Qin Dynasty'],
    answer: 3,
    explanation: 'The Qin Dynasty under Qin Shi Huang first connected existing walls around 221 BCE, with later dynasties expanding them.',
  },
  {
    question: 'What event triggered World War I?',
    options: ['Sinking of the Lusitania', 'Assassination of Archduke Franz Ferdinand', 'German invasion of Belgium', 'Treaty of Versailles'],
    answer: 1,
    explanation: 'The assassination of Archduke Franz Ferdinand of Austria-Hungary on June 28, 1914, triggered the July Crisis that led to WWI.',
  },
  {
    question: 'Who was the first Emperor of Rome?',
    options: ['Julius Caesar', 'Augustus', 'Nero', 'Constantine'],
    answer: 1,
    explanation: 'Augustus (Octavian) became the first Roman emperor in 27 BCE, ending the Roman Republic.',
  },
  {
    question: 'Which ship brought the Pilgrims to America in 1620?',
    options: ['Santa Maria', 'Mayflower', 'Victoria', 'Endeavour'],
    answer: 1,
    explanation: 'The Mayflower carried 102 passengers from England to Plymouth, Massachusetts in 1620.',
  },
  {
    question: 'What is the oldest known civilization?',
    options: ['Ancient Egypt', 'Mesopotamia (Sumer)', 'Indus Valley', 'Shang Dynasty'],
    answer: 1,
    explanation: 'Mesopotamia (Sumer) is widely considered the oldest civilization, emerging around 4000-3500 BCE.',
  },
  {
    question: 'In which year did humans first land on the Moon?',
    options: ['1967', '1968', '1969', '1970'],
    answer: 2,
    explanation: 'Apollo 11 landed on the Moon on July 20, 1969, with Neil Armstrong and Buzz Aldrin.',
  },
  {
    question: 'Who painted the Mona Lisa?',
    options: ['Michelangelo', 'Raphael', 'Leonardo da Vinci', 'Donatello'],
    answer: 2,
    explanation: 'Leonardo da Vinci painted the Mona Lisa between 1503 and 1506 during the High Renaissance.',
  },
  {
    question: 'What invention changed the world most in the 15th century?',
    options: ['The compass', 'Gunpowder', 'The printing press', 'The telescope'],
    answer: 2,
    explanation: 'Gutenberg\'s printing press (c. 1450) revolutionized knowledge sharing and enabled the Reformation and Scientific Revolution.',
  },
  {
    question: 'Which empire was ruled by Genghis Khan?',
    options: ['Ottoman Empire', 'Mongol Empire', 'Roman Empire', 'Persian Empire'],
    answer: 1,
    explanation: 'Genghis Khan founded the Mongol Empire in 1206, which became the largest contiguous empire in history.',
  },
  {
    question: 'What disease killed millions in 14th century Europe?',
    options: ['Smallpox', 'The Black Death (Bubonic Plague)', 'Spanish Flu', 'Cholera'],
    answer: 1,
    explanation: 'The Black Death (1347-1351) killed 30-60% of Europe\'s population — one of the deadliest pandemics in history.',
  },
  {
    question: 'Who developed the theory of general relativity?',
    options: ['Isaac Newton', 'Galileo Galilei', 'Albert Einstein', 'Niels Bohr'],
    answer: 2,
    explanation: 'Albert Einstein published his general theory of relativity in 1915, revolutionizing our understanding of gravity.',
  },
  {
    question: 'What ancient wonder was located in Alexandria, Egypt?',
    options: ['The Hanging Gardens', 'The Colossus', 'The Great Lighthouse', 'The Mausoleum'],
    answer: 2,
    explanation: 'The Lighthouse of Alexandria, built c. 280 BCE, was one of the Seven Wonders of the Ancient World.',
  },
  {
    question: 'Which battle ended Napoleon\'s rule in 1815?',
    options: ['Battle of Austerlitz', 'Battle of Waterloo', 'Battle of Leipzig', 'Battle of Trafalgar'],
    answer: 1,
    explanation: 'The Battle of Waterloo (June 18, 1815) ended Napoleon\'s rule and marked the end of the Napoleonic Wars.',
  },
  {
    question: 'What was the name of the first artificial satellite?',
    options: ['Apollo 11', 'Sputnik 1', 'Explorer 1', 'Vostok 1'],
    answer: 1,
    explanation: 'The Soviet Union launched Sputnik 1 on October 4, 1957, starting the Space Race.',
  },
];

export default function QuizChallenge() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [questionSet, setQuestionSet] = useState<typeof questions>([]);

  const startQuiz = useCallback(() => {
    const shuffled = [...questions].sort(() => Math.random() - 0.5).slice(0, 5);
    setQuestionSet(shuffled);
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setScore(0);
    setShowResult(false);
  }, []);

  const handleAnswer = (index: number) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(index);
    if (index === questionSet[currentQuestion].answer) {
      setScore((s) => s + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQuestion < questionSet.length - 1) {
      setCurrentQuestion((q) => q + 1);
      setSelectedAnswer(null);
    } else {
      setShowResult(true);
    }
  };

  if (questionSet.length === 0) {
    return (
      <section className="section-padding relative">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent-gold/20 bg-accent-gold/5 text-accent-gold-light text-xs font-medium uppercase tracking-[0.2em] mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-gold animate-breathe" />
              Challenge Yourself
            </div>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-text-primary mb-4">
              History <span className="gold-gradient-text">Quiz</span>
            </h2>
            <p className="text-text-secondary text-lg mb-8 max-w-xl mx-auto">
              Test your knowledge of world history. Can you answer all questions correctly?
            </p>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={startQuiz}
              className="px-8 py-3.5 gold-gradient-bg rounded-full text-bg-deepest font-semibold shadow-lg shadow-accent-gold/20 hover:shadow-accent-gold/40 transition-all"
            >
              Start Quiz
            </motion.button>
          </motion.div>
        </div>
      </section>
    );
  }

  const q = questionSet[currentQuestion];
  const isCorrect = selectedAnswer === q.answer;

  return (
    <section className="section-padding relative">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent-gold/20 bg-accent-gold/5 text-accent-gold-light text-xs font-medium uppercase tracking-[0.2em] mb-4">
            Quiz — Question {currentQuestion + 1} of {questionSet.length}
          </div>
          <div className="flex justify-center gap-1 mb-4">
            {questionSet.map((_, i) => (
              <div
                key={i}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i < currentQuestion
                    ? 'bg-accent-gold w-6'
                    : i === currentQuestion
                    ? 'bg-accent-gold-light w-8'
                    : 'bg-border w-4'
                }`}
              />
            ))}
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            className="bg-gradient-to-br from-bg-card to-bg-elevated border border-border/50 rounded-2xl p-8 md:p-10"
          >
            <p className="font-serif text-xl md:text-2xl text-text-primary font-semibold mb-6 leading-relaxed">
              {q.question}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
              {q.options.map((option, i) => {
                let classes = 'border-border/50 hover:border-accent-gold/30 hover:bg-bg-hover/50 text-text-secondary';
                if (selectedAnswer !== null) {
                  if (i === q.answer) classes = 'border-accent-green bg-accent-green/10 text-accent-green';
                  else if (i === selectedAnswer) classes = 'border-accent-red bg-accent-red/10 text-accent-red';
                  else classes = 'border-border/30 text-text-muted opacity-60';
                }
                return (
                  <button
                    key={i}
                    onClick={() => handleAnswer(i)}
                    disabled={selectedAnswer !== null}
                    className={`p-4 rounded-xl border text-left font-medium transition-all duration-300 ${classes}`}
                  >
                    <span className="text-xs uppercase tracking-wider text-text-muted block mb-1">
                      {String.fromCharCode(65 + i)}
                    </span>
                    {option}
                  </button>
                );
              })}
            </div>

            {selectedAnswer !== null && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`p-4 rounded-xl mb-6 ${
                  isCorrect
                    ? 'bg-accent-green/10 border border-accent-green/30 text-accent-green'
                    : 'bg-accent-red/10 border border-accent-red/30 text-accent-red'
                }`}
              >
                <p className="font-semibold mb-1">{isCorrect ? '✓ Correct!' : '✗ Incorrect'}</p>
                <p className="text-sm opacity-80">{q.explanation}</p>
              </motion.div>
            )}

            {selectedAnswer !== null && (
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onClick={nextQuestion}
                className="w-full py-3 gold-gradient-bg rounded-xl text-bg-deepest font-semibold hover:opacity-90 transition-all"
              >
                {currentQuestion < questionSet.length - 1 ? 'Next Question →' : 'See Results →'}
              </motion.button>
            )}
          </motion.div>
        </AnimatePresence>

        {showResult && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-8 bg-gradient-to-br from-bg-card to-bg-elevated border border-accent-gold/20 rounded-2xl p-8 text-center"
          >
            <div className="text-5xl mb-4">{score === questionSet.length ? '🏛️' : score >= 3 ? '📜' : '📖'}</div>
            <h3 className="font-serif text-2xl font-bold text-text-primary mb-2">
              {score === questionSet.length
                ? 'Perfect Score! You\'re a historian!'
                : score >= 3
                ? 'Well done! You know your history.'
                : 'Keep exploring — history is a journey!'}
            </h3>
            <p className="text-text-secondary text-lg mb-6">
              You scored {score} out of {questionSet.length}
            </p>
            <button
              onClick={startQuiz}
              className="px-6 py-2.5 gold-gradient-bg rounded-full text-bg-deepest font-semibold hover:opacity-90 transition-all"
            >
              Try Again
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
