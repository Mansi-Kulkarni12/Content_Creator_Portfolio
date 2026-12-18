import { RotateCcw, Upload, X } from 'lucide-react';
import { RatePackage, ReelItem } from '../data/portfolioData';
import { soundFx } from '../utils/soundFx';

interface CreatorStudioModalProps {
  open: boolean;
  onClose: () => void;
  reels: ReelItem[];
  rates: RatePackage[];
  onUpdateReel: (id: string, patch: Partial<ReelItem>) => void;
  onUpdateRate: (id: string, patch: Partial<RatePackage>) => void;
  onResetAll: () => void;
}

export function CreatorStudioModal({
  open,
  onClose,
  reels,
  rates,
  onUpdateReel,
  onUpdateRate,
  onResetAll,
}: CreatorStudioModalProps) {
  if (!open) return null;

  const handleFileUpload = (
    reelId: string,
    field: 'thumbnail' | 'customVideoUrl',
    file?: File,
  ) => {
    if (!file) return;
    if (field === 'thumbnail') {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          onUpdateReel(reelId, { thumbnail: reader.result });
          soundFx.playSparkle();
        }
      };
      reader.readAsDataURL(file);
    } else {
      const blobUrl = URL.createObjectURL(file);
      onUpdateReel(reelId, { customVideoUrl: blobUrl });
      soundFx.playSparkle();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Creator Studio Portfolio Editor"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#38211c]/65 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-[#38211c]/15 bg-[#fffdfe] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-[#38211c]/10 px-6 py-4">
          <div>
            <h3 className="font-display text-lg font-bold text-[#38211c]">Creator Studio</h3>
            <p className="text-xs text-[#6e4e46]">
              Update reach numbers, upload reel thumbnails or clips, and adjust rates (saved in this browser).
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                soundFx.playPop(0.9);
                onResetAll();
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#38211c]/15 px-3 py-1.5 text-xs font-semibold text-[#6e4e46] hover:text-[#38211c]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Creator Studio"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f5edf4] text-[#38211c] hover:text-[#d94680]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="overflow-y-auto p-6 space-y-8">
          {/* Edit Collab Packages */}
          <div>
            <h4 className="font-display text-sm font-bold text-[#38211c]">
              Deliverable Packages &amp; Notes
            </h4>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {rates.map((rate) => (
                <div key={rate.id} className="rounded-xl border border-[#38211c]/10 bg-[#fcf7fa] p-3">
                  <label className="block text-xs font-semibold text-[#38211c]">{rate.name}</label>
                  <input
                    type="text"
                    value={rate.summaryMix}
                    onChange={(e) => onUpdateRate(rate.id, { summaryMix: e.target.value })}
                    aria-label={`Deliverable mix for ${rate.name}`}
                    className="mt-1.5 w-full rounded-lg border border-[#38211c]/15 bg-[#fffdfe] px-3 py-1.5 text-xs font-semibold text-[#38211c]"
                  />
                  <input
                    type="text"
                    value={rate.negotiableLabel}
                    onChange={(e) => onUpdateRate(rate.id, { negotiableLabel: e.target.value })}
                    aria-label={`Negotiation note for ${rate.name}`}
                    className="mt-1.5 w-full rounded-lg border border-[#38211c]/15 bg-[#fffdfe] px-3 py-1.5 text-xs text-[#6e4e46]"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Edit Reels & Upload Thumbnails / Reach */}
          <div>
            <h4 className="font-display text-sm font-bold text-[#38211c]">
              Reels, Reach Numbers &amp; Custom Thumbnails
            </h4>
            <div className="mt-3 space-y-3">
              {reels.map((reel) => (
                <div
                  key={reel.id}
                  className="grid grid-cols-1 items-center gap-3 rounded-xl border border-[#38211c]/10 bg-[#fcf7fa] p-3 sm:grid-cols-12"
                >
                  <div className="sm:col-span-4">
                    <p className="text-xs font-semibold text-[#38211c]">{reel.title}</p>
                    <p className="text-[11px] text-[#6e4e46]">{reel.brandLabel}</p>
                  </div>

                  <div className="sm:col-span-4">
                    <input
                      type="text"
                      value={reel.reachLabel || ''}
                      onChange={(e) => onUpdateReel(reel.id, { reachLabel: e.target.value })}
                      placeholder="e.g. 24.5K views"
                      aria-label={`Reach for ${reel.title}`}
                      className="font-mono-tabular w-full rounded-lg border border-[#38211c]/15 bg-[#fffdfe] px-2.5 py-1.5 text-xs text-[#38211c] placeholder:text-[#6e4e46]/60"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-2 sm:col-span-4 sm:justify-end">
                    <label className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#38211c]/15 bg-[#fffdfe] px-2.5 py-1.5 text-[11px] font-semibold text-[#38211c] hover:border-[#d94680]">
                      <Upload className="h-3 w-3 text-[#d94680]" />
                      Cover
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) =>
                          handleFileUpload(reel.id, 'thumbnail', e.target.files?.[0])
                        }
                      />
                    </label>

                    <label className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#38211c]/15 bg-[#fffdfe] px-2.5 py-1.5 text-[11px] font-semibold text-[#38211c] hover:border-[#8b5cf6]">
                      <Upload className="h-3 w-3 text-[#8b5cf6]" />
                      MP4
                      <input
                        type="file"
                        accept="video/*"
                        className="hidden"
                        onChange={(e) =>
                          handleFileUpload(reel.id, 'customVideoUrl', e.target.files?.[0])
                        }
                      />
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
