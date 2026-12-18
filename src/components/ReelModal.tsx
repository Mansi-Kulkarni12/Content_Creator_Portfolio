import { useEffect } from 'react';
import { ArrowUpRight, Eye, X } from 'lucide-react';
import { ReelItem } from '../data/portfolioData';
import { BrandLogo } from './BrandLogos';
import { soundFx } from '../utils/soundFx';

interface ReelModalProps {
  reel: ReelItem | null;
  onClose: () => void;
}

export function ReelModal({ reel, onClose }: ReelModalProps) {
  useEffect(() => {
    if (!reel) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        soundFx.playPop(0.9);
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [reel, onClose]);

  if (!reel) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${reel.title} reel preview`}
      onClick={() => {
        soundFx.playPop(0.9);
        onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2b161b]/75 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md overflow-hidden rounded-3xl border-[1.5px] border-[#2b161b] bg-[#fffdfe] shadow-[6px_6px_0_#2b161b]"
      >
        <div className="flex items-center justify-between border-b border-[#2b161b]/12 px-5 py-3.5">
          <BrandLogo brandId={reel.brandId} className="h-6 w-auto" />
          <button
            type="button"
            onClick={() => {
              soundFx.playPop(0.9);
              onClose();
            }}
            aria-label="Close reel preview"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#2b161b]/15 bg-[#fce7f3] text-[#2b161b] hover:bg-[#ff3e8a] hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="bg-[#18121b]">
          {reel.customVideoUrl ? (
            <video
              src={reel.customVideoUrl}
              poster={reel.thumbnail}
              controls
              autoPlay
              playsInline
              className="mx-auto max-h-[58vh] w-full object-contain"
            />
          ) : (
            <div className="relative mx-auto max-h-[56vh] overflow-hidden">
              <img
                src={reel.thumbnail}
                alt={reel.title}
                referrerPolicy="no-referrer"
                className="mx-auto aspect-[9/16] max-h-[56vh] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <p className="text-xs font-medium text-white/85">{reel.roleLabel}</p>
                <h3 className="font-display mt-1 text-xl font-bold">{reel.title}</h3>
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-bold text-[#2b161b]">{reel.brandLabel}</p>
            <div className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-[#5e3b43]">
              <span>{reel.roleLabel}</span>
              {reel.reachLabel && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 font-mono-tabular font-semibold text-[#8b5cf6]">
                    <Eye className="h-3.5 w-3.5" />
                    {reel.reachLabel}
                  </span>
                </>
              )}
            </div>
          </div>

          <a
            href={reel.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => soundFx.playSparkle()}
            className="retro-pill-btn inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 px-4 py-2 text-xs font-bold"
          >
            Watch on Instagram
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
