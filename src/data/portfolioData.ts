export type BrandId =
  | 'aqualogica'
  | 'plum'
  | 'lotus-herbals'
  | 'soulflower'
  | 'quench-botanics'
  | 'sugar-cosmetics'
  | 'first-club'
  | 'missdrama';

export type ReelCategory = 'brand' | 'gaming-fun';

export interface ReelItem {
  id: string;
  title: string;
  brandId: BrandId;
  brandLabel: string;
  category: ReelCategory;
  roleLabel: string;
  instagramUrl: string;
  thumbnail: string;
  featured?: boolean;
  spotlightBadge?: string;
  reachLabel?: string;
  customVideoUrl?: string;
}

export interface BrandPartner {
  id: BrandId;
  name: string;
  niche: string;
  reelCount: number;
}

export interface RatePackage {
  id: string;
  name: string;
  summaryMix: string;
  turnaround: string;
  negotiableLabel: string;
  deliverables: string[];
  accent: 'pink' | 'purple' | 'blue';
}

export const CREATOR_PROFILE = {
  fullName: 'Mansi Kulkarni',
  alias: 'missdrama',
  instagramHandle: '@_.missdrama',
  instagramUrl: 'https://www.instagram.com/_.missdrama',
  email: 'mansiikulkarnii@gmail.com',
  communityNote: '2K+ close-knit community',
  heroCutout: '/src/assets/photos/mansi_hero_v2.png',
  aboutPhoto: '/assets/aistudio/IMG_20261104_155654_fdc762e9.jpg',
  collabPhoto: '/src/assets/photos/mansi_last.jpg',
  bgHearts: '/assets/aistudio/image_61f9f8fb.png',
};

export const BRAND_PARTNERS: BrandPartner[] = [
  { id: 'aqualogica', name: 'Aqualogica', niche: 'Hydrating Skincare', reelCount: 1 },
  { id: 'plum', name: 'Plum', niche: 'Clean Beauty & Serums', reelCount: 1 },
  { id: 'lotus-herbals', name: 'Lotus Herbals', niche: 'Herbal Glow Care', reelCount: 2 },
  { id: 'soulflower', name: 'Soulflower', niche: 'Botanical Oils', reelCount: 1 },
  { id: 'quench-botanics', name: 'Quench Botanics', niche: 'K-Beauty Skincare', reelCount: 1 },
  { id: 'sugar-cosmetics', name: 'SUGAR Cosmetics', niche: 'Bold Lip & Glam', reelCount: 1 },
  { id: 'first-club', name: 'First Club', niche: 'Curated Food App', reelCount: 1 },
];

export const INITIAL_REELS: ReelItem[] = [
  // Gaming & Fun Spotlight Reels (#3 & #5 prioritized as main focus)
  {
    id: 'fun-3',
    title: 'Texts can wait! (Gaming)',
    brandId: 'missdrama',
    brandLabel: 'missdrama',
    category: 'gaming-fun',
    roleLabel: 'Gaming & relatable storytelling',
    instagramUrl: 'https://www.instagram.com/share/L3sVVyGu5',
    thumbnail: '/src/assets/reels/fun-3.jpg',
    featured: true,
    spotlightBadge: 'Top Viewed Focus',
    reachLabel: '573 likes · 34 comments',
  },
  {
    id: 'fun-5',
    title: 'No job, just mischief',
    brandId: 'missdrama',
    brandLabel: 'missdrama',
    category: 'gaming-fun',
    roleLabel: 'Breakout gaming comedy reel',
    instagramUrl: 'https://www.instagram.com/share/EMi7_XBzE',
    thumbnail: '/src/assets/reels/fun-5.jpg',
    featured: true,
    spotlightBadge: 'Most Viewed Spotlight',
    reachLabel: '2,456 likes · 164 comments',
  },
  // 8 Brand Collaboration Reels with REAL Instagram Thumbnails & Official Brand Logos
  {
    id: 'brand-1',
    title: 'Aqualogica Glow+ Sunscreen',
    brandId: 'aqualogica',
    brandLabel: 'Aqualogica',
    category: 'brand',
    roleLabel: 'Product demo + filming & editing',
    instagramUrl: 'https://www.instagram.com/share/KZzxpyGlG',
    thumbnail: '/src/assets/reels/brand-1.jpg',
  },
  {
    id: 'brand-2',
    title: 'Plum Goodness Review',
    brandId: 'plum',
    brandLabel: 'Plum',
    category: 'brand',
    roleLabel: 'Skincare review + filming & editing',
    instagramUrl: 'https://www.instagram.com/share/GG_syl4Lw',
    thumbnail: '/src/assets/reels/brand-2.jpg',
  },
  {
    id: 'brand-3',
    title: 'Lotus Herbals Glow Story',
    brandId: 'lotus-herbals',
    brandLabel: 'Lotus Herbals',
    category: 'brand',
    roleLabel: 'On-screen talent + filming',
    instagramUrl: 'https://www.instagram.com/share/GeJUqIHrn',
    thumbnail: '/src/assets/reels/brand-3.jpg',
  },
  {
    id: 'brand-4',
    title: 'Soulflower Botanical Care',
    brandId: 'soulflower',
    brandLabel: 'Soulflower',
    category: 'brand',
    roleLabel: 'Product demo + filming & editing',
    instagramUrl: 'https://www.instagram.com/share/GB16gVyOK',
    thumbnail: '/src/assets/reels/brand-4.jpg',
  },
  {
    id: 'brand-5',
    title: 'Lotus Herbals Daily Care',
    brandId: 'lotus-herbals',
    brandLabel: 'Lotus Herbals',
    category: 'brand',
    roleLabel: 'Skincare routine + filming & editing',
    instagramUrl: 'https://www.instagram.com/share/Jgzx0S0ZK',
    thumbnail: '/src/assets/reels/brand-5.jpg',
  },
  {
    id: 'brand-6',
    title: 'Quench Botanics Hydration',
    brandId: 'quench-botanics',
    brandLabel: 'Quench Botanics',
    category: 'brand',
    roleLabel: 'Texture demo + filming & editing',
    instagramUrl: 'https://www.instagram.com/share/Fj6mTRl3D',
    thumbnail: '/src/assets/reels/brand-6.jpg',
  },
  {
    id: 'brand-7',
    title: 'SUGAR Cosmetics Lip Glam',
    brandId: 'sugar-cosmetics',
    brandLabel: 'SUGAR Cosmetics',
    category: 'brand',
    roleLabel: 'On-screen glam + filming & editing',
    instagramUrl: 'https://www.instagram.com/share/E8DV28zGH',
    thumbnail: '/src/assets/reels/brand-7.jpg',
  },
  {
    id: 'brand-8',
    title: 'First Club Food App',
    brandId: 'first-club',
    brandLabel: 'First Club',
    category: 'brand',
    roleLabel: 'Unboxing + discount promo reel',
    instagramUrl: 'https://www.instagram.com/share/IX_HsZ9lY',
    thumbnail: '/src/assets/reels/brand-8.jpg',
  },
  // Remaining Gaming & Fun Reels (1, 2, 4)
  {
    id: 'fun-1',
    title: 'The match can wait!',
    brandId: 'missdrama',
    brandLabel: 'missdrama',
    category: 'gaming-fun',
    roleLabel: 'Gaming humor + editing',
    instagramUrl: 'https://www.instagram.com/share/GKGRcjtAW',
    thumbnail: '/src/assets/reels/fun-1.jpg',
    reachLabel: '98 likes · 4 comments',
  },
  {
    id: 'fun-2',
    title: 'KD in negatives!',
    brandId: 'missdrama',
    brandLabel: 'missdrama',
    category: 'gaming-fun',
    roleLabel: 'Relatable gaming skit',
    instagramUrl: 'https://www.instagram.com/share/GCZkeAbuE',
    thumbnail: '/src/assets/reels/fun-2.jpg',
    reachLabel: '137 likes · 8 comments',
  },
  {
    id: 'fun-4',
    title: 'Strategy: Go in & panic',
    brandId: 'missdrama',
    brandLabel: 'missdrama',
    category: 'gaming-fun',
    roleLabel: 'On-screen comedy + gaming',
    instagramUrl: 'https://www.instagram.com/share/EQ6VF87Hr',
    thumbnail: '/src/assets/reels/fun-4.jpg',
    reachLabel: '144 likes · 6 comments',
  },
];

export const INITIAL_RATES: RatePackage[] = [
  {
    id: 'starter-pack',
    name: 'Essential Spotlight Pack',
    summaryMix: '1 Reel · 1 Post · 2 Stories',
    turnaround: 'Collab Package 01',
    negotiableLabel: 'Rates & ad rights negotiable',
    deliverables: [
      '1 vertical 9:16 Reel with authentic hook & pacing',
      '1 curated feed Post featuring product storytelling',
      '2 Story frames with brand tags & link sticker',
      'Optional paid Ad Usage Rights available to add',
    ],
    accent: 'pink',
  },
  {
    id: 'creator-bundle',
    name: 'Creator Growth Bundle',
    summaryMix: '2 Reels · 1 Carousel · 5 Stories',
    turnaround: 'Collab Package 02',
    negotiableLabel: 'Rates & ad rights negotiable',
    deliverables: [
      '2 vertical 9:16 Reels with varied opening hooks',
      '1 multi-slide Carousel (routine or review breakdown)',
      '5 Story frames spanning unboxing, demo & CTA',
      'Paid Ad Usage Rights & whitelisting customizable',
    ],
    accent: 'purple',
  },
  {
    id: 'campaign-suite',
    name: 'Full Campaign Suite',
    summaryMix: '4 Reels · 2 Posts · 1 Carousel · 8 Stories',
    turnaround: 'Collab Package 03',
    negotiableLabel: 'Rates & ad rights negotiable',
    deliverables: [
      '4 vertical 9:16 Reels testing hooks & relatable angles',
      '2 styled Feed Posts + 1 storytelling Carousel',
      '8 Story frames across teaser, launch & follow-up',
      'Brand Ad Usage Rights & raw ad-ready cuts included',
    ],
    accent: 'blue',
  },
];
