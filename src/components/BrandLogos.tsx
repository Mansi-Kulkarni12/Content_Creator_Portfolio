import { BrandId } from '../data/portfolioData';

interface BrandLogoProps {
  brandId: BrandId;
  className?: string;
}

export function BrandLogo({ brandId, className = 'h-7 w-auto' }: BrandLogoProps) {
  switch (brandId) {
    case 'aqualogica':
      return (
        <img
          src="/src/assets/brands/aqualogica.svg"
          alt="Aqualogica verified brand logo"
          referrerPolicy="no-referrer"
          className={`${className} object-contain`}
        />
      );

    case 'plum':
      return (
        <img
          src="/src/assets/brands/plum.svg"
          alt="Plum verified brand logo"
          referrerPolicy="no-referrer"
          className={`${className} object-contain`}
        />
      );

    case 'lotus-herbals':
      return (
        <div className="flex items-center gap-1.5">
          <img
            src="/src/assets/brands/lotus-herbals.png"
            alt="Lotus Herbals verified brand logo"
            referrerPolicy="no-referrer"
            className="h-5 w-auto object-contain brightness-0"
          />
          <span className="text-[10px] font-bold tracking-widest text-[#2b161b]">
            HERBALS
          </span>
        </div>
      );

    case 'soulflower':
      return (
        <img
          src="/src/assets/brands/soulflower.png"
          alt="Soulflower verified brand logo"
          referrerPolicy="no-referrer"
          className={`${className} object-contain brightness-0`}
        />
      );

    case 'quench-botanics':
      return (
        <img
          src="/src/assets/brands/quench-botanics.gif"
          alt="Quench Botanics verified brand logo"
          referrerPolicy="no-referrer"
          className={`${className} object-contain`}
        />
      );

    case 'sugar-cosmetics':
      return (
        <img
          src="/src/assets/brands/sugar-cosmetics.png"
          alt="SUGAR Cosmetics verified brand logo"
          referrerPolicy="no-referrer"
          className={`${className} object-contain brightness-0`}
        />
      );

    case 'first-club':
      return (
        <div className="flex items-center gap-1.5">
          <img
            src="/src/assets/brands/first-club.png"
            alt="First Club verified brand logo"
            referrerPolicy="no-referrer"
            className="h-6 w-6 rounded-md object-contain"
          />
          <span className="font-display text-sm font-bold tracking-tight text-[#1a3c22]">
            FirstClub
          </span>
        </div>
      );

    case 'missdrama':
    default:
      return (
        <span className="font-display text-sm font-bold tracking-tight text-[#d94680]">
          @_.missdrama
        </span>
      );
  }
}
