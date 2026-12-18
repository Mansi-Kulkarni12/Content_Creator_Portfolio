import { useState } from 'react';
import {
  CREATOR_PROFILE,
  INITIAL_RATES,
  INITIAL_REELS,
  ReelItem,
} from './data/portfolioData';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { BrandsAndReelsSection } from './components/BrandsAndReelsSection';
import { RatesAndCollabSection } from './components/RatesAndCollabSection';
import { ReelModal } from './components/ReelModal';

export default function App() {
  const [activeReel, setActiveReel] = useState<ReelItem | null>(null);
  const [selectedPackageId, setSelectedPackageId] = useState<string>(INITIAL_RATES[1].id);

  return (
    <div className="relative min-h-[100dvh] text-[#2b161b]">
      {/* Continuous Unified Glowing Pink Hearts + Pastel Gradient Background Across ALL Sections */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 -top-20 -bottom-20 -z-20 bg-cover bg-center opacity-80"
        style={{ backgroundImage: `url(${CREATOR_PROFILE.bgHearts})` }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 -top-20 -bottom-20 -z-10 bg-gradient-to-b from-[#d8b4fe]/55 via-[#f9a8d4]/30 to-[#fde68a]/45"
      />

      <main>
        <HeroSection heroCutout={CREATOR_PROFILE.heroCutout} />

        <AboutSection
          aboutPhoto={CREATOR_PROFILE.aboutPhoto}
          communityNote={CREATOR_PROFILE.communityNote}
        />

        <BrandsAndReelsSection reels={INITIAL_REELS} onOpenReel={setActiveReel} />

        <RatesAndCollabSection
          rates={INITIAL_RATES}
          selectedPackageId={selectedPackageId}
          onSelectPackage={setSelectedPackageId}
          email={CREATOR_PROFILE.email}
          instagramUrl={CREATOR_PROFILE.instagramUrl}
          instagramHandle={CREATOR_PROFILE.instagramHandle}
          collabPhoto={CREATOR_PROFILE.collabPhoto}
        />
      </main>

      <ReelModal reel={activeReel} onClose={() => setActiveReel(null)} />
    </div>
  );
}
