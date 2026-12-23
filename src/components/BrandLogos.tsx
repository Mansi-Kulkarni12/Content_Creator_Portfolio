import { BrandId } from '../data/portfolioData';
import aqualogicaLogo from '../assets/brands/aqualogica.svg';
import plumLogo from '../assets/brands/plum.svg';
import lotusLogo from '../assets/brands/lotus-herbals.png';
import soulflowerLogo from '../assets/brands/soulflower.png';
import quenchLogo from '../assets/brands/quench-botanics.gif';
import sugarLogo from '../assets/brands/sugar-cosmetics.png';
import firstClubLogo from '../assets/brands/first-club.png';
import biodermaLogo from '../assets/brands/bioderma.svg';
import lorealLogo from '../assets/brands/loreal.svg';

interface BrandLogoProps {
  brandId: BrandId;
  className?: string;
}

export function BrandLogo({ brandId, className = 'h-7 w-auto' }: BrandLogoProps) {
  switch (brandId) {
    case 'aqualogica':
      return (
        <img
          src={aqualogicaLogo}
          alt="Aqualogica verified brand logo"
          className={`${className} object-contain`}
        />
      );

    case 'plum':
      return (
        <img
          src={plumLogo}
          alt="Plum verified brand logo"
          className={`${className} scale-110 object-contain`}
        />
      );

    case 'lotus-herbals':
      return (
        <div className="flex items-center justify-center gap-1.5">
          <img
            src={lotusLogo}
            alt="Lotus Herbals verified brand logo"
            className="h-5 w-auto object-contain"
          />
          <span className="text-[10px] font-extrabold tracking-widest text-[#1c1216]">
            HERBALS
          </span>
        </div>
      );

    case 'soulflower':
      return (
        <img
          src={soulflowerLogo}
          alt="Soulflower verified brand logo"
          className={`${className} object-contain`}
        />
      );

    case 'quench-botanics':
      return (
        <img
          src={quenchLogo}
          alt="Quench Botanics verified brand logo"
          className={`${className} object-contain`}
        />
      );

    case 'sugar-cosmetics':
      return (
        <img
          src={sugarLogo}
          alt="SUGAR Cosmetics verified brand logo"
          className={`${className} object-contain`}
        />
      );

    case 'first-club':
      return (
        <div className="flex items-center justify-center gap-1.5">
          <img
            src={firstClubLogo}
            alt="First Club verified brand logo"
            className="h-6 w-6 rounded-md object-contain"
          />
          <span className="font-display text-sm font-extrabold tracking-tight text-[#1a3c22]">
            FirstClub
          </span>
        </div>
      );

    case 'bioderma':
      return (
        <img
          src={biodermaLogo}
          alt="Bioderma verified brand logo"
          className={`${className} object-contain`}
        />
      );

    case 'lorealistar':
      return (
        <div className="flex items-center justify-center gap-1.5">
          <img
            src={lorealLogo}
            alt="L'Oréal verified brand logo"
            className="h-4 w-auto object-contain"
          />
          <span className="text-[10px] font-extrabold tracking-widest text-[#d94680]">
            STAR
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
