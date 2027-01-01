import { useCallback, useEffect, useRef, useState } from 'react';
import { Stickers3D } from './Stickers3D';
import { soundFx } from '../utils/soundFx';

interface HeroSectionProps {
  heroCutout: string;
}

const SPEECH_LINES = [
  'Skincare, beauty & pure drama! ✨',
  'aka @_.missdrama 😈',
  'Hooks brands actually love!',
];

export function HeroSection({ heroCutout }: HeroSectionProps) {
  const [lineIdx, setLineIdx] = useState(0);
  const [mobileLayout, setMobileLayout] = useState<{ navTop: number; sectionHeight: number } | null>(
    null,
  );
  const heroRef = useRef<HTMLDivElement | null>(null);
  const navRef = useRef<HTMLElement | null>(null);

  // Mobile-only: snap nav buttons directly beneath portrait bottom & trim empty bottom space
  // without changing heroRef's 100dvh coordinate canvas (so every saved item stays pixel-identical!)
  const measureMobileNav = useCallback(() => {
    if (typeof window === 'undefined' || window.innerWidth >= 640) {
      setMobileLayout(null);
      return;
    }
    const canvas = heroRef.current;
    const nav = navRef.current;
    if (!canvas || !nav) return;
    const portrait = canvas.querySelector<HTMLImageElement>('img[data-hero-portrait="true"]');
    if (!portrait) return;

    const canvasRect = canvas.getBoundingClientRect();
    const portraitRect = portrait.getBoundingClientRect();
    if (portraitRect.height === 0 || canvasRect.height === 0) return;

    const navTop = Math.round(portraitRect.bottom - canvasRect.top - 6);
    const navHeight = Math.round(nav.getBoundingClientRect().height) || 88;
    const sectionHeight = Math.max(navTop + navHeight + 8, 360);
    setMobileLayout((prev) =>
      prev && prev.navTop === navTop && prev.sectionHeight === sectionHeight
        ? prev
        : { navTop, sectionHeight },
    );
  }, []);

  useEffect(() => {
    const schedule = () => {
      window.requestAnimationFrame(measureMobileNav);
    };
    schedule();
    const t1 = window.setTimeout(schedule, 120);
    const t2 = window.setTimeout(schedule, 450);

    const canvas = heroRef.current;
    const nav = navRef.current;
    const portrait = canvas?.querySelector<HTMLImageElement>('img[data-hero-portrait="true"]');
    portrait?.addEventListener('load', schedule);

    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(schedule);
      if (canvas) observer.observe(canvas);
      if (nav) observer.observe(nav);
      if (portrait) observer.observe(portrait);
    }

    window.addEventListener('resize', schedule);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      portrait?.removeEventListener('load', schedule);
      observer?.disconnect();
      window.removeEventListener('resize', schedule);
    };
  }, [measureMobileNav]);

  return (
    <section
      id="top"
      style={mobileLayout ? { height: `${mobileLayout.sectionHeight}px` } : undefined}
      className="relative overflow-hidden sm:h-[100dvh] sm:min-h-[580px]"
    >
      {/* Keep coordinate canvas at full 100dvh so saved desktop & mobile positions never shift */}
      <div
        ref={heroRef}
        className="relative flex h-[100dvh] min-h-[580px] w-full flex-col items-center justify-end"
      >
        {/* Full editable Hero canvas (all saved positions untouched) */}
        <Stickers3D
          heroRef={heroRef}
          heroCutout={heroCutout}
          speechText={SPEECH_LINES[lineIdx]}
          onCycleSpeech={() => setLineIdx((prev) => (prev + 1) % SPEECH_LINES.length)}
          onLayoutChange={measureMobileNav}
        />

        {/* Bottom Center Pink Pill Nav Dock — hugs directly below portrait on mobile */}
        <nav
          ref={navRef}
          aria-label="Hero quick navigation"
          style={
            mobileLayout
              ? {
                  position: 'absolute',
                  top: `${mobileLayout.navTop}px`,
                  bottom: 'auto',
                  left: 0,
                  right: 0,
                }
              : undefined
          }
          className="pointer-events-auto relative z-30 mb-3 flex shrink-0 flex-wrap items-center justify-center gap-2 px-4 sm:mb-4 sm:gap-3"
        >
          <a
            href="#about"
            onClick={() => soundFx.playPop(1.0)}
            className="retro-pill-btn font-display whitespace-nowrap px-5 py-2 text-sm font-bold tracking-tight"
          >
            about me
          </a>
          <a
            href="#brands"
            onClick={() => soundFx.playPop(1.08)}
            className="retro-pill-btn font-display whitespace-nowrap px-5 py-2 text-sm font-bold tracking-tight"
          >
            brands
          </a>
          <a
            href="#gaming"
            onClick={() => soundFx.playPop(1.15)}
            className="retro-pill-btn font-display whitespace-nowrap px-5 py-2 text-sm font-bold tracking-tight"
          >
            gaming reels
          </a>
          <a
            href="#rates"
            onClick={() => soundFx.playPop(1.22)}
            className="retro-pill-btn font-display whitespace-nowrap px-5 py-2 text-sm font-bold tracking-tight"
          >
            packages
          </a>
          <a
            href="#contact"
            onClick={() => soundFx.playSparkle()}
            className="retro-pill-btn font-display whitespace-nowrap px-5 py-2 text-sm font-bold tracking-tight"
          >
            contact
          </a>
        </nav>
      </div>
    </section>
  );
}
