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
    subtitle: { x: 50, y: 5.5, size: 20, rotate: 0, z: 20 },
    'name-arch': { x: 50, y: 21.0, size: 1080, rotate: 0, z: 15 },
    portrait: { x: 50, y: 63.0, size: 520, rotate: 0, z: 18 },
    'speech-bubble': { x: 70.5, y: 39.0, size: 14, rotate: 0, z: 26 },
    'certified-baddie': { x: 8.5, y: 18.5, size: 164, rotate: -4, z: 22 },
    'controller-drip': { x: 10.5, y: 43.0, size: 224, rotate: -7, z: 22 },
    'yapper-bow': { x: 14.5, y: 67.5, size: 178, rotate: 3, z: 22 },
    'cat-bow': { x: 21.0, y: 86.0, size: 164, rotate: -2, z: 22 },
    'disco-ball': { x: 90.0, y: 40.5, size: 148, rotate: 3, z: 22 },
    'camera-pastel': { x: 88.5, y: 64.0, size: 204, rotate: -4, z: 22 },
    'heart-drip': { x: 80.5, y: 88.0, size: 140, rotate: 5, z: 22 },
    'main-character': { x: 84.5, y: 20.5, size: 88, rotate: 6, z: 24 },
    'star-puffy-pink': { x: 76.5, y: 11.8, size: 52, rotate: 12, z: 24 },
    'white-star': { x: 22.0, y: 15.0, size: 62, rotate: 0, z: 24 },
  },
  tablet: {
    subtitle: { x: 50, y: 8.0, size: 16, rotate: 0, z: 20 },
    'name-arch': { x: 50, y: 17.5, size: 720, rotate: 0, z: 15 },
    portrait: { x: 50, y: 66.5, size: 460, rotate: 0, z: 18 },
    'speech-bubble': { x: 74.0, y: 46.5, size: 13, rotate: 0, z: 26 },
    'certified-baddie': { x: 13.0, y: 28.5, size: 118, rotate: -4, z: 22 },
    'controller-drip': { x: 14.5, y: 45.0, size: 148, rotate: -7, z: 22 },
    'yapper-bow': { x: 16.5, y: 61.5, size: 122, rotate: 3, z: 22 },
    'cat-bow': { x: 17.5, y: 80.5, size: 116, rotate: -2, z: 22 },
    'disco-ball': { x: 87.5, y: 33.5, size: 108, rotate: 3, z: 22 },
    'camera-pastel': { x: 86.0, y: 54.0, size: 138, rotate: -4, z: 22 },
    'heart-drip': { x: 82.5, y: 78.5, size: 102, rotate: 5, z: 22 },
    'main-character': { x: 88.0, y: 18.0, size: 68, rotate: 6, z: 24 },
    'star-puffy-pink': { x: 80.5, y: 11.5, size: 40, rotate: 12, z: 24 },
    'white-star': { x: 11.5, y: 14.0, size: 46, rotate: 0, z: 24 },
  },
  mobile: {
    subtitle: { x: 50, y: 11.0, size: 13, rotate: 0, z: 20 },
    'name-arch': { x: 50, y: 24.0, size: 374, rotate: 0, z: 16 },
    portrait: { x: 50, y: 63.0, size: 384, rotate: 0, z: 18 },
    'speech-bubble': { x: 70.0, y: 55.5, size: 11, rotate: 2, z: 26, hidden: true },
    'certified-baddie': { x: 18.0, y: 39.0, size: 78, rotate: -5, z: 22 },
    'yapper-bow': { x: 50.0, y: 35.0, size: 76, rotate: 2, z: 23 },
    'cat-bow': { x: 83.0, y: 39.0, size: 68, rotate: 4, z: 22 },
    'camera-pastel': { x: 80.0, y: 33.5, size: 100, rotate: 4, z: 22, hidden: true },
    'controller-drip': { x: 19.0, y: 47.0, size: 106, rotate: -7, z: 22, hidden: true },
    'disco-ball': { x: 86.0, y: 28.0, size: 64, rotate: 3, z: 22, hidden: true },
    'heart-drip': { x: 86.0, y: 67.5, size: 64, rotate: 5, z: 22, hidden: true },
    'main-character': { x: 90.0, y: 27.0, size: 40, rotate: 6, z: 24 },
    'star-puffy-pink': { x: 84.0, y: 14.0, size: 26, rotate: 12, z: 24 },
    'white-star': { x: 9.0, y: 19.0, size: 30, rotate: 0, z: 24 },
  },
};

const STORAGE_KEY_V2 = 'mansi_hero_full_layout_v2';
const STORAGE_KEY_TABLET_V1 = 'mansi_hero_tablet_v1';
const STORAGE_KEY_MOBILE_V3 = 'mansi_hero_mobile_v3';
const STORAGE_KEY_V1 = 'mansi_hero_sticker_layout_v1';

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
  try {
    // Always preserve saved Desktop layout from v2!
    const rawV2 = window.localStorage.getItem(STORAGE_KEY_V2);
    if (rawV2) {
      const parsed = JSON.parse(rawV2) as Partial<HeroLayoutState>;
      applySavedMap(merged.desktop, parsed?.desktop);
    } else {
      // Preserve any sticker placements saved earlier in v1 for desktop
      const rawV1 = window.localStorage.getItem(STORAGE_KEY_V1);
      if (rawV1) {
        const parsed = JSON.parse(rawV1) as Record<
          string,
          Record<string, { x?: number; y?: number; width?: number; rotate?: number }>
        >;
        const desktopV1 = parsed?.desktop;
        if (desktopV1 && typeof desktopV1 === 'object') {
          for (const meta of HERO_ITEMS_META) {
            if (meta.kind !== 'image' && meta.kind !== 'white-star') continue;
            const entry = desktopV1[meta.id];
            if (
              entry &&
              typeof entry.x === 'number' &&
              typeof entry.y === 'number' &&
              typeof entry.width === 'number' &&
              typeof entry.rotate === 'number'
            ) {
              merged.desktop[meta.id] = {
                ...merged.desktop[meta.id],
                x: Math.round(entry.x * 10) / 10,
                y: Math.round(entry.y * 10) / 10,
                size: Math.round(entry.width),
                rotate: Math.round(entry.rotate),
              };
            }
          }
        }
      }
    }

    // Always restore user's saved Tablet layout from its own key
    const rawTablet = window.localStorage.getItem(STORAGE_KEY_TABLET_V1);
    if (rawTablet) {
      const parsedTablet = JSON.parse(rawTablet) as Record<string, Partial<HeroItemPlacement>>;
      applySavedMap(merged.tablet, parsedTablet);
    }

    // Always restore user's saved Mobile layout from v3 untouched!
    const rawMobileV3 = window.localStorage.getItem(STORAGE_KEY_MOBILE_V3);
    if (rawMobileV3) {
      const parsedMobile = JSON.parse(rawMobileV3) as Record<string, Partial<HeroItemPlacement>>;
      applySavedMap(merged.mobile, parsedMobile);
    }

    return merged;
  } catch {
    return merged;
  }
}

export function saveHeroLayout(layout: HeroLayoutState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY_V2, JSON.stringify({ desktop: layout.desktop }));
    window.localStorage.setItem(STORAGE_KEY_TABLET_V1, JSON.stringify(layout.tablet));
    window.localStorage.setItem(STORAGE_KEY_MOBILE_V3, JSON.stringify(layout.mobile));
  } catch {
    // ignore restricted storage modes
  }
}

export function clearSavedHeroLayout(breakpoint?: HeroBreakpoint): void {
  try {
    if (!breakpoint || breakpoint === 'desktop') {
      window.localStorage.removeItem(STORAGE_KEY_V2);
    }
    if (!breakpoint || breakpoint === 'tablet') {
      window.localStorage.removeItem(STORAGE_KEY_TABLET_V1);
    }
    if (!breakpoint || breakpoint === 'mobile') {
      window.localStorage.removeItem(STORAGE_KEY_MOBILE_V3);
    }
  } catch {
    // ignore
  }
}
