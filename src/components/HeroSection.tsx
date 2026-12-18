import { useState } from 'react';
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

  return (
    <section
      id="top"
      className="relative flex min-h-[96dvh] flex-col items-center justify-between overflow-hidden pt-12 sm:pt-10"
    >
      {/* Top Arched Typography Header — Unified Display Font + Bigger Mansi Kulkarni */}
      <div className="relative z-10 mx-auto mt-1 flex w-full max-w-5xl flex-col items-center px-4 text-center">
        <p className="font-display text-sm font-extrabold tracking-tight text-[#2b161b] drop-shadow-[0_2px_0_rgba(255,255,255,0.65)] sm:text-2xl">
          Skincare, Glow &amp; Pure Drama by
        </p>

        {/* Larger Arched Curved SVG Display Headline */}
        <div className="-mt-2 w-full max-w-[980px]">
          <svg viewBox="0 0 980 245" className="w-full overflow-visible" role="heading" aria-level={1}>
            <defs>
              <path id="heroArch" d="M 20,218 Q 490,34 960,218" />
            </defs>
            <text
              dx="6"
              dy="9"
              textAnchor="middle"
              className="font-display fill-[#fde047] text-[104px] font-extrabold sm:text-[124px]"
              style={{ letterSpacing: '-0.025em', fontFamily: "'Bricolage Grotesque', sans-serif" }}
            >
              <textPath href="#heroArch" startOffset="50%">
                Mansi Kulkarni
              </textPath>
            </text>
            <text
              textAnchor="middle"
              className="font-display fill-[#ff2e7e] text-[104px] font-extrabold sm:text-[124px]"
              style={{ letterSpacing: '-0.025em', fontFamily: "'Bricolage Grotesque', sans-serif" }}
            >
              <textPath href="#heroArch" startOffset="50%">
                Mansi Kulkarni
              </textPath>
            </text>
          </svg>
        </div>
      </div>

      {/* Surrounding Smooth 3D Moving Pinterest Cutouts */}
      <Stickers3D />

      {/* Center Cutout of Mansi (Sharpened Image 2) + Speech Bubble + Bottom Pill Dock */}
      <div className="relative z-20 mt-auto flex w-full max-w-5xl flex-col items-center px-4">
        <div className="relative flex justify-center">
          {/* Interactive Speech Bubble beside Mansi */}
          <button
            type="button"
            onClick={() => {
              soundFx.playBoop();
              setLineIdx((prev) => (prev + 1) % SPEECH_LINES.length);
            }}
            className="font-display absolute right-1 -top-5 z-30 cursor-pointer rounded-2xl border-[1.5px] border-[#b45309] bg-gradient-to-b from-[#fef08a] to-[#fde047] px-3.5 py-1.5 text-xs font-bold text-[#2b161b] shadow-md transition-transform hover:scale-105 sm:-right-20 sm:top-6 sm:px-4 sm:py-2 sm:text-sm"
          >
            {SPEECH_LINES[lineIdx]}
            <span
              aria-hidden="true"
              className="absolute -bottom-1.5 left-4 h-3 w-3 rotate-45 border-b-[1.5px] border-r-[1.5px] border-[#b45309] bg-[#fde047]"
            />
          </button>

          {/* Crisp Sharpened Cutout Portrait */}
          <img
            src={heroCutout}
            alt="Mansi Kulkarni, @_.missdrama UGC creator portrait cutout"
            referrerPolicy="no-referrer"
            className="cutout-shadow relative z-10 h-auto w-[min(74vw,300px)] object-contain object-bottom sm:w-[490px] md:w-[560px]"
          />
        </div>

        {/* Bottom Center Pink Pill Nav Dock — Unified font-display typography */}
        <nav
          aria-label="Hero quick navigation"
          className="relative z-30 -mt-5 mb-6 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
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
