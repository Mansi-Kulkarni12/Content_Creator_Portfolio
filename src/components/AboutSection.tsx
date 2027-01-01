import { Sparkles } from 'lucide-react';
import { soundFx } from '../utils/soundFx';
import heartNestedImg from '../assets/stickers_v2/heart_nested.png';
import flowerCosmosImg from '../assets/stickers_v2/flower_cosmos.png';
import starPuffyPinkImg from '../assets/stickers_v2/star_puffy_pink.png';

interface AboutSectionProps {
  aboutPhoto: string;
  communityNote: string;
}

export function AboutSection({ aboutPhoto, communityNote }: AboutSectionProps) {
  return (
    <section id="about" className="relative overflow-hidden border-t border-[#2b161b]/10 pt-10 pb-18 sm:py-18 lg:py-24">
      <div className="relative z-10 mx-auto max-w-6xl px-6">
        {/* Heading matching Hero & Brands font system */}
        <h2 className="font-display mb-8 text-4xl font-extrabold tracking-tight text-[#2b161b] sm:text-5xl">
          About{' '}
          <span className="font-serif-editorial inline-block bg-[#fde047] px-3 py-0.5 italic text-[#2b161b] shadow-[3px_3px_0_#2b161b]">
            me
          </span>
        </h2>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left 7 Cols: Brand-Facing Pitch Written to Earn PR Packages & Direct Briefs */}
          <div className="lg:col-span-7">
            <div className="relative rounded-3xl border-[1.5px] border-[#2b161b] bg-[#fffdf8]/95 p-7 text-[#2b161b] shadow-[6px_8px_0_#2b161b] sm:p-9">
              {/* Extracted Pink Layered Heart Accent */}
              <img
                src={heartNestedImg}
                alt=""
                aria-hidden="true"
                className="animate-sticker-a sticker-shadow pointer-events-none absolute -right-3 -top-8 h-22 w-22 object-contain sm:-right-10 sm:-top-10 sm:h-32 sm:w-32"
              />

              <p className="inline-flex items-center gap-1.5 rounded-full border border-[#2b161b]/20 bg-[#fde68a] px-3 py-1 font-display text-xs font-bold text-[#2b161b]">
                <Sparkles className="h-3.5 w-3.5 text-[#ff3e8a]" />
                Why Brands Ship Products to @_.missdrama
              </p>

              <h3 className="font-display mt-4 text-2xl font-extrabold leading-snug text-[#2b161b] sm:text-3xl">
                Real-skin honesty paired with storytelling people actually replay.
              </h3>

              <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-[#4b2d34] sm:text-[15px]">
                <p>
                  I&apos;m <strong className="font-bold text-[#2b161b]">Mansi Kulkarni</strong>—and
                  when your brand sends a product my way, it never turns into a stiff, skippable
                  script. I turn skincare launches, beauty staples, and everyday products into
                  scroll-stopping Reels built on expressive hooks, natural daylight textures, and
                  genuine first-impression reactions.
                </p>
                <p>
                  Because I nurture a{' '}
                  <strong className="font-semibold text-[#2b161b]">{communityNote}</strong>, every
                  recommendation carries real friend-group credibility—followers DM for product
                  links, ask honest questions, and trust what lands on my vanity.
                </p>
                <p>
                  Already trusted by names like{' '}
                  <strong className="font-semibold text-[#2b161b]">
                    Aqualogica, Plum, Lotus Herbals, Soulflower, Quench Botanics, SUGAR Cosmetics
                    &amp; First Club
                  </strong>
                  —plus breakout relatable comedy crossing 2,400+ likes—I bring both brand-safe
                  clarity and internet-native drama that makes your product stand out in a crowded
                  feed.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#contact"
                  onClick={() => soundFx.playSparkle()}
                  className="retro-pill-btn font-display inline-flex items-center gap-2 px-6 py-2.5 text-sm font-bold"
                >
                  Ship PR or Send a Brief ↓
                </a>
                <a
                  href="#brands"
                  onClick={() => soundFx.playPop(1.08)}
                  className="font-display text-sm font-bold text-[#2b161b] underline decoration-[#ff3e8a] decoration-2 underline-offset-4 hover:text-[#ff3e8a]"
                >
                  See brand reels
                </a>
              </div>
            </div>
          </div>

          {/* Right 5 Cols: Strictly ONE Clean Photo (Tea-Hills Candid) with ZERO Caption Text Below */}
          <div className="relative flex items-center justify-center py-2 lg:col-span-5">
            <div
              onMouseEnter={() => soundFx.playSoftHover()}
              className="group relative w-full max-w-[360px] -rotate-2 rounded-3xl border-2 border-[#2b161b] bg-[#fffdfe] p-3 shadow-[7px_9px_0_#2b161b] transition-transform duration-300 hover:rotate-0 hover:scale-[1.02]"
            >
              <img
                src={flowerCosmosImg}
                alt=""
                aria-hidden="true"
                className="animate-sticker-b sticker-shadow pointer-events-none absolute -bottom-8 -left-3 z-20 h-24 w-24 object-contain sm:-bottom-12 sm:-left-12 sm:h-36 sm:w-36"
              />
              <img
                src={starPuffyPinkImg}
                alt=""
                aria-hidden="true"
                className="animate-sticker-c sticker-shadow pointer-events-none absolute -right-3 -top-8 z-20 h-22 w-22 object-contain sm:-right-10 sm:-top-10 sm:h-32 sm:w-32"
              />
              <div className="overflow-hidden rounded-2xl bg-[#1f1318]">
                <img
                  src={aboutPhoto}
                  alt="Mansi Kulkarni portrait"
                  referrerPolicy="no-referrer"
                  className="aspect-[4/3] w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
