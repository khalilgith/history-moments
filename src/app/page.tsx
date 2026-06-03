'use client';

import HeroSection from '@/components/HeroSection';
import InteractiveTimeline from '@/components/InteractiveTimeline';
import FeaturedEvents from '@/components/FeaturedEvents';
import FeaturedWars from '@/components/FeaturedWars';
import WorldHistoryMap from '@/components/WorldHistoryMap';
import OnThisDay from '@/components/OnThisDay';
import HistoricalFiguresSpotlight from '@/components/HistoricalFiguresSpotlight';
import QuizChallenge from '@/components/QuizChallenge';
import AIAssistant from '@/components/AIAssistant';

export default function HomePage() {
  return (
    <div className="relative">
      <HeroSection />
      <FeaturedEvents />
      <InteractiveTimeline />
      <FeaturedWars />
      <WorldHistoryMap />
      <OnThisDay />
      <HistoricalFiguresSpotlight />
      <QuizChallenge />
      <AIAssistant />
    </div>
  );
}
