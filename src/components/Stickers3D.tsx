import { useState } from 'react';
import { soundFx } from '../utils/soundFx';
import certifiedBaddieImg from '../assets/stickers_v2/certified_baddie.png';
import starPuffyPinkImg from '../assets/stickers_v2/star_puffy_pink.png';
import flowerLotusImg from '../assets/stickers_v2/flower_lotus.png';
import chromeStarImg from '../assets/stickers_v2/sheet_4.png';
import skincareSerumPinkImg from '../assets/stickers_v2/skincare_serum_pink.png';
import catBowImg from '../assets/stickers_v2/cat_bow.png';
import yapperBowImg from '../assets/stickers_v2/yapper_bow.png';
import discoBallImg from '../assets/stickers_v2/disco_ball.png';
import skincareDropperGoldImg from '../assets/stickers_v2/skincare_dropper_gold.png';
import skincarePurpleSetImg from '../assets/stickers_v2/skincare_purple_set.png';
import flowerPoppyImg from '../assets/stickers_v2/flower_poppy.png';
import skincareCreamJarImg from '../assets/stickers_v2/skincare_cream_jar.png';
import heartDripImg from '../assets/stickers_v2/heart_drip.png';

interface StickerToast {
  label: string;
  note: string;
}

interface ImageStickerConfig {
  id: string;
  src: string;
  alt: string;
  label: string;
  note: string;
  fx: 'pop' | 'boop' | 'sparkle';
  positionClass: string;
  tiltClass: string;
  sizeClass: string;
  floatClass: string;
}

// 100% ONLY user-provided Pinterest cutouts — cleanly dispersed with airy breathing room matching reference composition
const HERO_IMAGE_STICKERS: ImageStickerConfig[] = [
  // ══ LEFT ARC (Top corner -> Outer left -> Inner pockets -> Bottom left) ══
  {
    id: 'certified-baddie',
    src: certifiedBaddieImg,
    alt: 'Certified baddie sticker',
    label: 'Certified Baddie',
    note: 'Bold beauty glam & confident on-camera energy',
    fx: 'sparkle',
    positionClass: 'left-[3%] top-[2%] sm:left-[4%] sm:top-[4%] lg:left-[6%] lg:top-[5%]',
    tiltClass: '-rotate-6',
    sizeClass: 'h-16 w-16 sm:h-32 sm:w-32 lg:h-40 lg:w-40',
    floatClass: 'animate-sticker-a',
  },
  {
    id: 'star-puffy-pink',
    src: starPuffyPinkImg,
    alt: '3D puffy pink star sticker',
    label: 'Star Hooks',
    note: 'Opening 3 seconds built to hold attention',
    fx: 'sparkle',
    positionClass: 'left-[3%] top-[23%] sm:left-[2%] sm:top-[24%] lg:left-[3%] lg:top-[27%]',
    tiltClass: '-rotate-12',
    sizeClass: 'h-13 w-13 sm:h-24 sm:w-24 lg:h-28 lg:w-28',
    floatClass: 'animate-sticker-c',
  },
  {
    id: 'flower-lotus',
    src: flowerLotusImg,
    alt: 'Pink lotus botanical flower cutout',
    label: 'Botanical Skincare',
    note: 'Clean beauty & botanical glow storytelling',
    fx: 'pop',
    positionClass: 'left-[2%] top-[38%] sm:left-[2%] sm:top-[44%] lg:left-[4%] lg:top-[44%]',
    tiltClass: '-rotate-6',
    sizeClass: 'h-17 w-17 sm:h-32 sm:w-32 lg:h-40 lg:w-40',
    floatClass: 'animate-sticker-b',
  },
  {
    id: 'chrome-star',
    src: chromeStarImg,
    alt: '3D chrome silver star sticker',
    label: 'High-Trust Reach',
    note: '2K+ close-knit community engagement',
    fx: 'sparkle',
    positionClass: 'left-[23%] top-[21%] sm:left-[19%] sm:top-[34%] lg:left-[24%] lg:top-[35%]',
    tiltClass: 'rotate-6',
    sizeClass: 'h-12 w-12 sm:h-18 sm:w-18 lg:h-24 lg:w-24',
    floatClass: 'animate-sticker-a',
  },
  {
    id: 'skincare-serum-pink',
    src: skincareSerumPinkImg,
    alt: 'Pink glass serum dropper bottle cutout',
    label: 'Glow Serum Reviews',
    note: 'Close-up hydration & dew checks in natural light',
    fx: 'pop',
    positionClass: 'left-[43%] top-[23%] sm:left-[15%] sm:top-[50%] lg:left-[18%] lg:top-[50%]',
    tiltClass: '-rotate-12',
    sizeClass: 'h-20 w-13 sm:h-30 sm:w-20 lg:h-42 lg:w-28',
    floatClass: 'animate-sticker-c',
  },
  {
    id: 'cat-bow',
    src: catBowImg,
    alt: 'Cute cat with pink bow drama meme cutout',
    label: 'Drama Queen Energy',
    note: 'Playful relatable & gaming comedy hits (2.4K+ likes)',
    fx: 'boop',
    positionClass: 'left-[2%] bottom-[26%] sm:left-[4%] sm:bottom-[5%] lg:left-[5%] lg:bottom-[4%]',
    tiltClass: '-rotate-3',
    sizeClass: 'h-18 w-18 sm:h-36 sm:w-36 lg:h-44 lg:w-44',
    floatClass: 'animate-sticker-a',
  },
  {
    id: 'yapper-bow',
    src: yapperBowImg,
    alt: 'Yapper pink bow sticker',
    label: 'Certified Yapper',
    note: 'Natural storytelling that sounds like a bestie voice note',
    fx: 'boop',
    positionClass: 'left-[20%] top-[39%] sm:top-auto sm:left-[16%] sm:bottom-[5%] lg:left-[19%] lg:bottom-[5%]',
    tiltClass: 'rotate-6',
    sizeClass: 'h-13 w-20 sm:h-24 sm:w-36 lg:h-28 lg:w-44',
    floatClass: 'animate-sticker-b',
  },

  // ══ RIGHT ARC (Top disco ball -> Outer dropper -> Inner set -> Outer poppy -> Bottom corner/inner) ══
  {
    id: 'disco-ball',
    src: discoBallImg,
    alt: 'Silver mirror disco ball sticker',
    label: 'Main Character Edit',
    note: 'Crisp cuts, beat-synced pacing & sparkle',
    fx: 'sparkle',
    positionClass: 'right-[3%] top-[2%] sm:right-[4%] sm:top-[3%] lg:right-[6%] lg:top-[3%]',
    tiltClass: 'rotate-6',
    sizeClass: 'h-18 w-18 sm:h-38 sm:w-38 lg:h-46 lg:w-46',
    floatClass: 'animate-sticker-b',
  },
  {
    id: 'skincare-dropper-gold',
    src: skincareDropperGoldImg,
    alt: 'Pink and gold serum dropper skincare cutout',
    label: 'Beauty Storytelling',
    note: 'Scroll-stopping application demos & honest verdicts',
    fx: 'sparkle',
    positionClass: 'right-[3%] top-[23%] sm:right-[2%] sm:top-[33%] lg:right-[4%] lg:top-[34%]',
    tiltClass: 'rotate-12',
    sizeClass: 'h-18 w-18 sm:h-36 sm:w-36 lg:h-42 lg:w-42',
    floatClass: 'animate-sticker-c',
  },
  {
    id: 'skincare-purple-set',
    src: skincarePurpleSetImg,
    alt: 'Lavender skincare bottles and cream jar cutout',
    label: 'Skincare Product Reviews',
    note: 'Honest texture swatches, unboxings & AM/PM routines',
    fx: 'sparkle',
    positionClass: 'right-[21%] top-[23%] sm:right-[15%] sm:top-[49%] lg:right-[17%] lg:top-[48%]',
    tiltClass: '-rotate-3',
    sizeClass: 'h-18 w-18 sm:h-28 sm:w-28 lg:h-40 lg:w-40',
    floatClass: 'animate-sticker-a',
  },
  {
    id: 'flower-poppy',
    src: flowerPoppyImg,
    alt: 'Vibrant bloom cutout',
    label: 'Fresh Aesthetics',
    note: 'Colorful natural sets that pop in feed',
    fx: 'pop',
    positionClass: 'right-[2%] top-[38%] sm:right-[2%] sm:top-[61%] lg:right-[4%] lg:top-[61%]',
    tiltClass: 'rotate-12',
    sizeClass: 'h-17 w-17 sm:h-30 sm:w-30 lg:h-36 lg:w-36',
    floatClass: 'animate-sticker-b',
  },
  {
    id: 'skincare-cream-jar',
    src: skincareCreamJarImg,
    alt: 'Glass moisturizer cream jar cutout',
    label: 'Moisturizer & Barrier Care',
    note: 'Real-skin finish reviews brands actually reuse',
    fx: 'pop',
    positionClass: 'right-[18%] top-[40%] sm:top-auto sm:right-[16%] sm:bottom-[6%] lg:right-[19%] lg:bottom-[6%]',
    tiltClass: '-rotate-6',
    sizeClass: 'h-14 w-18 sm:h-22 sm:w-28 lg:h-30 lg:w-40',
    floatClass: 'animate-sticker-c',
  },
  {
    id: 'heart-drip',
    src: heartDripImg,
    alt: '3D dripping metallic pink heart sticker',
    label: 'Pure Missdrama',
    note: 'Expressive delivery & scroll-stopping charisma',
    fx: 'boop',
    positionClass: 'right-[3%] bottom-[26%] sm:right-[4%] sm:bottom-[4%] lg:right-[6%] lg:bottom-[4%]',
    tiltClass: 'rotate-6',
    sizeClass: 'h-17 w-17 sm:h-30 sm:w-30 lg:h-36 lg:w-36',
    floatClass: 'animate-sticker-a',
  },
];

export function Stickers3D() {
  const [bounced, setBounced] = useState<string | null>(null);
  const [toast, setToast] = useState<StickerToast | null>(null);

  const triggerSticker = (
    id: string,
    label: string,
    note: string,
    fx: 'pop' | 'boop' | 'sparkle' = 'pop',
  ) => {
    if (fx === 'boop') soundFx.playBoop();
    else if (fx === 'sparkle') soundFx.playSparkle();
    else soundFx.playPop(1.15);

    setBounced(id);
    setToast({ label, note });
    window.setTimeout(() => {
      setBounced((curr) => (curr === id ? null : curr));
    }, 360);
  };

  return (
    <div className="pointer-events-none absolute inset-0 z-20 overflow-visible">
      {HERO_IMAGE_STICKERS.map((sticker) => {
        const isBounced = bounced === sticker.id;
        return (
          <button
            key={sticker.id}
            type="button"
            onClick={() => triggerSticker(sticker.id, sticker.label, sticker.note, sticker.fx)}
            aria-label={sticker.alt}
            className={`pointer-events-auto ${sticker.floatClass} sticker-shadow absolute cursor-pointer transition-transform duration-200 hover:scale-110 ${sticker.positionClass}`}
          >
            <img
              src={sticker.src}
              alt={sticker.alt}
              draggable={false}
              className={`${sticker.sizeClass} ${sticker.tiltClass} object-contain select-none transition-transform duration-200 ${
                isBounced ? 'scale-115 -rotate-6' : ''
              }`}
            />
          </button>
        );
      })}

      {/* Interactive sticker toast */}
      {toast && (
        <div
          role="status"
          className="pointer-events-none fixed bottom-20 left-1/2 z-40 -translate-x-1/2 rounded-full border-[1.5px] border-[#2b161b] bg-[#fffdfe] px-4 py-1.5 font-display text-xs font-bold text-[#2b161b] shadow-[2px_3px_0_#2b161b]"
        >
          <span className="text-[#ff3e8a]">{toast.label}:</span> {toast.note}
        </div>
      )}
    </div>
  );
}
