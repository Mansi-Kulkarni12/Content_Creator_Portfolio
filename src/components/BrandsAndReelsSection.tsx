import { ArrowUpRight, Flame, Play } from 'lucide-react';
import { ReelItem } from '../data/portfolioData';
import { BrandLogo } from './BrandLogos';
import { soundFx } from '../utils/soundFx';
import heartChromePinkImg from '../assets/stickers_v2/heart_chrome_pink.png';
import chromeStarImg from '../assets/stickers_v2/sheet_4.png';
import gamingControllerImg from '../assets/stickers_v2/gaming_controller.png';
import gamingHeadphonesImg from '../assets/stickers_v2/gaming_headphones.png';

interface BrandsAndReelsSectionProps {
  reels: ReelItem[];
  onOpenReel: (reel: ReelItem) => void;
}

function ReelColumnCard({
  reel,
  showBrandCapsule = true,
  spotlight = false,
  onOpen,
}: {
  reel: ReelItem;
  showBrandCapsule?: boolean;
  spotlight?: boolean;
  onOpen: (r: ReelItem) => void;
}) {
  return (
    <div className="mx-auto flex w-full max-w-[300px] flex-col items-center transition-transform duration-200 ease-out hover:-translate-y-1 sm:max-w-none">
      {/* Verified Official Brand Logo Capsule ABOVE the Reel */}
      {showBrandCapsule ? (
        <div className="brand-logo-capsule mb-3 flex h-12 w-full max-w-[215px] items-center justify-center px-4 py-1.5">
          <BrandLogo brandId={reel.brandId} className="h-7 max-w-[160px]" />
        </div>
      ) : (
        <div className="mb-3 flex h-9 items-center justify-center gap-1.5 rounded-full border-[1.5px] border-[#2b161b] bg-[#fffdfe] px-4 font-display text-xs font-bold text-[#2b161b] shadow-[2px_3px_0_#2b161b]">
          {spotlight && <Flame className="h-3.5 w-3.5 text-[#ff3e8a]" />}
          <span>{reel.spotlightBadge || 'Gaming & Fun'}</span>
        </div>
      )}

      {/* Vertical 9:16 Reel Thumbnail Frame */}
      <button
        type="button"
        onClick={() => {
          soundFx.playShutter();
          onOpen(reel);
        }}
        onMouseEnter={() => soundFx.playSoftHover()}
        className={`group relative w-full overflow-hidden rounded-lg border-2 border-[#2b161b] bg-[#18121b] shadow-[4px_5px_0_#2b161b] focus-visible:outline-2 focus-visible:outline-[#fde047] ${
          spotlight ? 'aspect-[9/15]' : 'aspect-[9/16]'
        }`}
      >
        <img
          src={reel.thumbnail}
          alt={`${reel.brandLabel} Instagram Reel thumbnail`}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-70 transition-opacity group-hover:opacity-90" />
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#fffdfe]/95 text-[#2b161b] shadow-md transition-transform duration-200 group-hover:scale-110">
            <Play className="ml-0.5 h-5 w-5 fill-current text-[#ff3e8a]" />
          </span>
        </span>
      </button>

      {/* Clean Pink Caption Box BELOW Each Reel */}
      <div className="mt-2.5 w-full rounded-lg border border-[#2b161b]/20 bg-[#fffdfe]/92 px-3 py-3 text-center text-[#2b161b] shadow-sm">
        <p className="text-xs font-bold leading-snug">{reel.roleLabel}</p>
        {reel.reachLabel && (
          <p className="font-mono-tabular mt-1 text-[11px] font-medium text-[#5e3b43]">
            {reel.reachLabel}
          </p>
        )}
        <a
          href={reel.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => soundFx.playPop(1.15)}
          className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold italic underline decoration-[#2b161b]/70 underline-offset-2 transition-colors hover:text-[#ff3e8a]"
        >
          Watch on Instagram
          <ArrowUpRight className="h-3 w-3" />
        </a>
      </div>
    </div>
  );
}

export function BrandsAndReelsSection({ reels, onOpenReel }: BrandsAndReelsSectionProps) {
  const brandReels = reels.filter((r) => r.category === 'brand');
  const spotlightGaming = reels.filter((r) => r.category === 'gaming-fun' && r.featured);
  const otherGaming = reels.filter((r) => r.category === 'gaming-fun' && !r.featured);

  return (
    <>
      {/* SECTION 3: Brands I've worked with (Continuous Pink Hearts Backdrop + Brand Logo Pills Above Reels) */}
      <section id="brands" className="relative border-t border-[#2b161b]/10 py-16 lg:py-22">
        <div className="mx-auto max-w-6xl px-6">
          {/* Header Banner Box */}
          <div className="relative mb-12 flex justify-center">
            <img
              src={heartChromePinkImg}
              alt=""
              aria-hidden="true"
              className="animate-sticker-a sticker-shadow pointer-events-none absolute -top-10 left-[4%] hidden h-26 w-26 object-contain md:block lg:left-[8%] lg:h-32 lg:w-32"
            />
            <div className="rounded-2xl border-[1.5px] border-[#2b161b] bg-[#fffdfe]/95 px-6 py-3 shadow-[4px_5px_0_#2b161b]">
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#2b161b] sm:text-5xl">
                <span className="font-serif-editorial mr-2 inline-block bg-[#fde047] px-2.5 py-0.5 italic">
                  Brands
                </span>
                I&apos;ve worked with
              </h2>
            </div>
            <img
              src={chromeStarImg}
              alt=""
              aria-hidden="true"
              className="animate-sticker-b sticker-shadow pointer-events-none absolute -top-10 right-[4%] hidden h-26 w-26 object-contain md:block lg:right-[8%] lg:h-32 lg:w-32"
            />
          </div>

          {/* 8 Brand Reels (4 columns on desktop, official verified logo pill above each reel!) */}
          <div className="grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {brandReels.map((reel) => (
              <ReelColumnCard key={reel.id} reel={reel} showBrandCapsule onOpen={onOpenReel} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: Fun, Relatable & Gaming Reels (Same Continuous Backdrop + Aligned Gaming Stickers) */}
      <section id="gaming" className="relative overflow-x-clip border-t border-[#2b161b]/10 py-16 lg:py-22">
        <div className="relative mx-auto max-w-6xl px-6">
          {/* Symmetrically Aligned Gaming Stickers (Controller Left + Headphones Right) */}
          <div className="mb-10 flex items-center justify-center gap-4 sm:gap-8 lg:gap-12">
            <img
              src={gamingControllerImg}
              alt="Pink gaming controller sticker"
              className="animate-sticker-a sticker-shadow pointer-events-none hidden h-28 w-38 shrink-0 -rotate-12 object-contain sm:block lg:h-36 lg:w-48"
            />

            <div className="flex max-w-xl flex-col items-center text-center">
              <p className="font-display text-xs font-extrabold uppercase tracking-widest text-[#5c132c]">
                Most Viewed &amp; Relatable
              </p>
              <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-[#2b161b] sm:text-5xl">
                Gaming &amp;{' '}
                <span className="font-serif-editorial inline-block bg-[#fde047] px-2.5 py-0.5 italic shadow-[3px_3px_0_#2b161b]">
                  relatable
                </span>{' '}
                reels
              </h2>
              <p className="mt-3 text-sm font-medium text-[#3d1c26]">
                Unfiltered humor, gaming chaos, and high-replay storytelling—spotlighting my two
                highest-performing community favorites first.
              </p>
              {/* Mobile balanced sticker strip */}
              <div className="mt-4 flex items-center justify-center gap-6 sm:hidden">
                <img
                  src={gamingControllerImg}
                  alt="Pink gaming controller sticker"
                  className="animate-sticker-a sticker-shadow h-22 w-30 -rotate-12 object-contain"
                />
                <img
                  src={gamingHeadphonesImg}
                  alt="Pastel pink and lavender gaming headphones sticker"
                  className="animate-sticker-b sticker-shadow h-24 w-20 rotate-12 object-contain"
                />
              </div>
            </div>

            <img
              src={gamingHeadphonesImg}
              alt="Pastel pink and lavender gaming headphones sticker"
              className="animate-sticker-b sticker-shadow pointer-events-none hidden h-30 w-24 shrink-0 rotate-12 object-contain sm:block lg:h-40 lg:w-32"
            />
          </div>

          {/* Main Spotlight: Gaming Reels #3 and #5 */}
          <div className="mx-auto grid max-w-3xl grid-cols-1 gap-8 sm:grid-cols-2">
            {spotlightGaming.map((reel) => (
              <ReelColumnCard
                key={reel.id}
                reel={reel}
                showBrandCapsule={false}
                spotlight
                onOpen={onOpenReel}
              />
            ))}
          </div>

          {/* Additional 3 Gaming / Fun Reels */}
          <div className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-6 sm:grid-cols-3">
            {otherGaming.map((reel) => (
              <ReelColumnCard
                key={reel.id}
                reel={reel}
                showBrandCapsule={false}
                onOpen={onOpenReel}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
