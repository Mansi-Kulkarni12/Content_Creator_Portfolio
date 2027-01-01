import certifiedBaddieImg from '../assets/stickers_v2/certified_baddie.png';
import controllerDripImg from '../assets/stickers_v2/controller_drip.png';
import yapperBowImg from '../assets/stickers_v2/yapper_bow.png';
import catBowImg from '../assets/stickers_v2/cat_bow.png';
import discoBallImg from '../assets/stickers_v2/disco_ball.png';
import mainCharacterClapImg from '../assets/stickers_v2/main_character_clap.png';
import cameraPastelImg from '../assets/stickers_v2/camera_pastel.png';
import heartDripImg from '../assets/stickers_v2/heart_drip.png';
import starPuffyPinkImg from '../assets/stickers_v2/star_puffy_pink.png';

export type HeroItemId =
  | 'subtitle'
  | 'name-arch'
  | 'portrait'
  | 'speech-bubble'
  | 'certified-baddie'
  | 'controller-drip'
  | 'yapper-bow'
  | 'cat-bow'
  | 'disco-ball'
  | 'camera-pastel'
  | 'heart-drip'
  | 'main-character'
  | 'star-puffy-pink'
  | 'white-star';

export interface HeroItemPlacement {
  x: number; // center X as % of hero section width (0..100)
  y: number; // center Y as % of hero section height (0..100)
  size: number; // width in px for images/name-arch, font-size in px for text/bubble
  rotate: number; // degrees (-45..45)
  z: number; // stacking layer (10 = behind, 20 = normal, 30 = front)
  hidden?: boolean; // optional per-breakpoint visibility toggle
}

export type HeroLayoutMap = Record<HeroItemId, HeroItemPlacement>;

export type HeroBreakpoint = 'desktop' | 'tablet' | 'mobile';

export interface HeroLayoutState {
  desktop: HeroLayoutMap;
  tablet: HeroLayoutMap;
  mobile: HeroLayoutMap;
}

export interface HeroItemMeta {
  id: HeroItemId;
  kind: 'subtitle' | 'name-arch' | 'portrait' | 'speech-bubble' | 'image' | 'white-star';
  src?: string;
  alt: string;
  label: string;
  note: string;
  fx?: 'pop' | 'boop' | 'sparkle';
  floatClass?: string;
  delay?: string;
  minSize: number;
  maxSize: number;
  stepSize: number;
}

export const HERO_ITEMS_META: HeroItemMeta[] = [
  {
    id: 'name-arch',
    kind: 'name-arch',
    alt: 'Mansi Kulkarni arched headline',
    label: 'Mansi Kulkarni (Name)',
    note: '',
    minSize: 220,
    maxSize: 1500,
    stepSize: 10,
  },
  {
    id: 'subtitle',
    kind: 'subtitle',
    alt: 'Skincare, Glow & Pure Drama by',
    label: 'Top Tagline',
    note: '',
    minSize: 10,
    maxSize: 44,
    stepSize: 1,
  },
  {
    id: 'portrait',
    kind: 'portrait',
    alt: 'Mansi Kulkarni, @_.missdrama UGC creator portrait cutout',
    label: 'Your Photo',
    note: '',
    minSize: 180,
    maxSize: 920,
    stepSize: 6,
  },
  {
    id: 'speech-bubble',
    kind: 'speech-bubble',
    alt: 'Interactive speech bubble message',
    label: 'Speech Bubble',
    note: '',
    minSize: 9,
    maxSize: 28,
    stepSize: 1,
  },
  {
    id: 'certified-baddie',
    kind: 'image',
    src: certifiedBaddieImg,
    alt: 'Certified baddie sticker',
    label: 'Certified Baddie',
    note: 'Bold beauty glam & confident on-camera energy',
    fx: 'sparkle',
    floatClass: 'animate-sticker-a',
    delay: '-0.5s',
    minSize: 28,
    maxSize: 300,
    stepSize: 2,
  },
  {
    id: 'controller-drip',
    kind: 'image',
    src: controllerDripImg,
    alt: 'Colorful dripping gaming controller sticker',
    label: 'Gamer Controller',
    note: 'High-retention gaming reels & unhinged commentary',
    fx: 'pop',
    floatClass: 'animate-sticker-d',
    delay: '-1.8s',
    minSize: 28,
    maxSize: 320,
    stepSize: 2,
  },
  {
    id: 'yapper-bow',
    kind: 'image',
    src: yapperBowImg,
    alt: 'Yapper pink bow sticker',
    label: 'Yapper Sticker',
    note: 'Natural storytelling that sounds like a bestie voice note',
    fx: 'boop',
    floatClass: 'animate-sticker-c',
    delay: '-2.6s',
    minSize: 28,
    maxSize: 300,
    stepSize: 2,
  },
  {
    id: 'cat-bow',
    kind: 'image',
    src: catBowImg,
    alt: 'Cute cat with pink bow drama meme cutout',
    label: 'Cat Sticker',
    note: 'Playful relatable & gaming comedy hits (2.4K+ likes)',
    fx: 'boop',
    floatClass: 'animate-sticker-b',
    delay: '-3.4s',
    minSize: 28,
    maxSize: 300,
    stepSize: 2,
  },
  {
    id: 'disco-ball',
    kind: 'image',
    src: discoBallImg,
    alt: 'Silver mirror disco ball sticker',
    label: 'Disco Ball',
    note: 'Crisp cuts, beat-synced pacing & sparkle',
    fx: 'sparkle',
    floatClass: 'animate-sticker-e',
    delay: '-1.1s',
    minSize: 28,
    maxSize: 280,
    stepSize: 2,
  },
  {
    id: 'camera-pastel',
    kind: 'image',
    src: cameraPastelImg,
    alt: 'Pastel pink 3D camera sticker',
    label: 'Pastel Camera',
    note: 'Crisp natural lighting & product close-ups',
    fx: 'pop',
    floatClass: 'animate-sticker-a',
    delay: '-3.1s',
    minSize: 28,
    maxSize: 320,
    stepSize: 2,
  },
  {
    id: 'heart-drip',
    kind: 'image',
    src: heartDripImg,
    alt: '3D dripping metallic pink heart sticker',
    label: 'Heart Sticker',
    note: 'Expressive delivery & scroll-stopping charisma',
    fx: 'boop',
    floatClass: 'animate-sticker-d',
    delay: '-0.9s',
    minSize: 28,
    maxSize: 280,
    stepSize: 2,
  },
  {
    id: 'main-character',
    kind: 'image',
    src: mainCharacterClapImg,
    alt: 'Main Character pink clapperboard sticker',
    label: 'Main Character',
    note: 'Director-level hooks, pacing & storyboarding',
    fx: 'sparkle',
    floatClass: 'animate-sticker-b',
    delay: '-1.9s',
    minSize: 24,
    maxSize: 260,
    stepSize: 2,
  },
  {
    id: 'star-puffy-pink',
    kind: 'image',
    src: starPuffyPinkImg,
    alt: 'Glossy puffy pink 3D star sticker',
    label: 'Pink Star',
    note: 'Opening 3 seconds built to hold attention',
    fx: 'sparkle',
    floatClass: 'animate-sticker-c',
    delay: '-0.8s',
    minSize: 20,
    maxSize: 200,
    stepSize: 2,
  },
  {
    id: 'white-star',
    kind: 'white-star',
    alt: 'Sparkling white star accent',
    label: 'White Star',
    note: 'Crisp visuals & scroll-stopping sparkle',
    fx: 'sparkle',
    floatClass: 'animate-star-twinkle',
    delay: '-0.3s',
    minSize: 20,
    maxSize: 200,
    stepSize: 2,
  },
];

export const DEFAULT_HERO_LAYOUT: HeroLayoutState = {
  desktop: {
    subtitle: { x: 50.9, y: 11.7, size: 22, rotate: 0, z: 20 },
    'name-arch': { x: 50.7, y: 28.7, size: 870, rotate: 0, z: 15 },
    portrait: { x: 50.8, y: 61.3, size: 534, rotate: 0, z: 18 },
    'speech-bubble': { x: 65.4, y: 42.5, size: 13, rotate: 0, z: 24 },
    'certified-baddie': { x: 17.9, y: 18.6, size: 184, rotate: -22, z: 22 },
    'controller-drip': { x: 11.3, y: 52.9, size: 206, rotate: -13, z: 22 },
    'yapper-bow': { x: 35, y: 52, size: 140, rotate: -21, z: 22 },
    'cat-bow': { x: 23.8, y: 82.2, size: 196, rotate: -2, z: 22 },
    'disco-ball': { x: 83.1, y: 16.6, size: 148, rotate: 3, z: 22 },
    'camera-pastel': { x: 91, y: 48.4, size: 190, rotate: -26, z: 22 },
    'heart-drip': { x: 82.4, y: 85.9, size: 140, rotate: 21, z: 10 },
    'main-character': { x: 67.5, y: 65.8, size: 260, rotate: -8, z: 12 },
    'star-puffy-pink': { x: 62.1, y: 11.8, size: 32, rotate: 41, z: 10 },
    'white-star': { x: 39.7, y: 11.3, size: 36, rotate: 0, z: 18 },
  },
  tablet: {
    subtitle: { x: 50, y: 8, size: 16, rotate: 0, z: 20 },
    'name-arch': { x: 50, y: 17.5, size: 720, rotate: 0, z: 15 },
    portrait: { x: 50, y: 66.5, size: 460, rotate: 0, z: 18 },
    'speech-bubble': { x: 74, y: 46.5, size: 13, rotate: 0, z: 26 },
    'certified-baddie': { x: 13, y: 28.5, size: 118, rotate: -4, z: 22 },
    'controller-drip': { x: 14.5, y: 45, size: 148, rotate: -7, z: 22 },
    'yapper-bow': { x: 16.5, y: 61.5, size: 122, rotate: 3, z: 22 },
    'cat-bow': { x: 17.5, y: 80.5, size: 116, rotate: -2, z: 22 },
    'disco-ball': { x: 87.5, y: 33.5, size: 108, rotate: 3, z: 22 },
    'camera-pastel': { x: 86, y: 54, size: 138, rotate: -4, z: 22 },
    'heart-drip': { x: 82.5, y: 78.5, size: 102, rotate: 5, z: 22 },
    'main-character': { x: 88, y: 18, size: 68, rotate: 6, z: 24 },
    'star-puffy-pink': { x: 80.5, y: 11.5, size: 40, rotate: 12, z: 24 },
    'white-star': { x: 11.5, y: 14, size: 46, rotate: 0, z: 24 },
  },
  mobile: {
    subtitle: { x: 50.5, y: 7.4, size: 13, rotate: 0, z: 20 },
    'name-arch': { x: 49.7, y: 16.3, size: 440, rotate: 0, z: 16 },
    portrait: { x: 49.4, y: 38.1, size: 348, rotate: 0, z: 18 },
    'speech-bubble': { x: 53.6, y: 68.6, size: 11, rotate: 2, z: 26, hidden: true },
    'certified-baddie': { x: 16.5, y: 35.5, size: 98, rotate: -31, z: 10 },
    'yapper-bow': { x: 26.7, y: 23.4, size: 62, rotate: -21, z: 23 },
    'cat-bow': { x: 88.3, y: 10.9, size: 66, rotate: 19, z: 10 },
    'camera-pastel': { x: 17.5, y: 71.3, size: 66, rotate: -29, z: 22, hidden: true },
    'controller-drip': { x: 76.2, y: 71.8, size: 62, rotate: -19, z: 10, hidden: true },
    'disco-ball': { x: 86, y: 28, size: 64, rotate: 3, z: 22, hidden: true },
    'heart-drip': { x: 86, y: 67.5, size: 64, rotate: 5, z: 22, hidden: true },
    'main-character': { x: 82, y: 32, size: 134, rotate: -15, z: 10 },
    'star-puffy-pink': { x: 80.1, y: 5.5, size: 28, rotate: 12, z: 10 },
    'white-star': { x: 19.7, y: 8.1, size: 24, rotate: 0, z: 10 },
  },
};

const STORAGE_KEY_LOCKED_DEV = 'mansi_hero_locked_v5';

export function cloneLayout(layout: HeroLayoutState): HeroLayoutState {
  return {
    desktop: Object.fromEntries(
      Object.entries(layout.desktop).map(([k, v]) => [k, { ...v }]),
    ) as HeroLayoutMap,
    tablet: Object.fromEntries(
      Object.entries(layout.tablet).map(([k, v]) => [k, { ...v }]),
    ) as HeroLayoutMap,
    mobile: Object.fromEntries(
      Object.entries(layout.mobile).map(([k, v]) => [k, { ...v }]),
    ) as HeroLayoutMap,
  };
}

function applySavedMap(
  target: HeroLayoutMap,
  savedMap: Record<string, Partial<HeroItemPlacement>> | undefined,
): void {
  if (!savedMap || typeof savedMap !== 'object') return;
  for (const meta of HERO_ITEMS_META) {
    const entry = savedMap[meta.id];
    if (
      entry &&
      typeof entry.x === 'number' &&
      typeof entry.y === 'number' &&
      typeof entry.size === 'number' &&
      typeof entry.rotate === 'number'
    ) {
      target[meta.id] = {
        x: Math.round(entry.x * 10) / 10,
        y: Math.round(entry.y * 10) / 10,
        size: Math.round(entry.size),
        rotate: Math.round(entry.rotate),
        z: typeof entry.z === 'number' ? Math.round(entry.z) : target[meta.id].z,
        hidden: typeof entry.hidden === 'boolean' ? entry.hidden : target[meta.id].hidden,
      };
    }
  }
}

export function loadSavedHeroLayout(): HeroLayoutState {
  const merged = cloneLayout(DEFAULT_HERO_LAYOUT);
  // In production / Netlify builds, ALWAYS render the exact locked DEFAULT_HERO_LAYOUT
  if (!import.meta.env.DEV) {
    return merged;
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_LOCKED_DEV);
    if (!raw) return merged;
    const parsed = JSON.parse(raw) as Partial<HeroLayoutState>;
    applySavedMap(merged.desktop, parsed?.desktop);
    applySavedMap(merged.tablet, parsed?.tablet);
    applySavedMap(merged.mobile, parsed?.mobile);
    return merged;
  } catch {
    return merged;
  }
}

export function saveHeroLayout(layout: HeroLayoutState): void {
  if (!import.meta.env.DEV) return;
  try {
    window.localStorage.setItem(STORAGE_KEY_LOCKED_DEV, JSON.stringify(layout));
  } catch {
    // ignore restricted storage modes
  }
}

export function clearSavedHeroLayout(breakpoint?: HeroBreakpoint): void {
  if (!import.meta.env.DEV) return;
  try {
    if (!breakpoint) {
      window.localStorage.removeItem(STORAGE_KEY_LOCKED_DEV);
      return;
    }
    const current = loadSavedHeroLayout();
    current[breakpoint] = cloneLayout(DEFAULT_HERO_LAYOUT)[breakpoint];
    window.localStorage.setItem(STORAGE_KEY_LOCKED_DEV, JSON.stringify(current));
  } catch {
    // ignore
  }
}
