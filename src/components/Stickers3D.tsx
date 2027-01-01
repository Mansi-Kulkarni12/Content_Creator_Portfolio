import { useEffect, useRef, useState, type PointerEvent, type RefObject } from 'react';
import { soundFx } from '../utils/soundFx';
import {
  DEFAULT_HERO_LAYOUT,
  HERO_ITEMS_META,
  clearSavedHeroLayout,
  cloneLayout,
  loadSavedHeroLayout,
  saveHeroLayout,
  type HeroBreakpoint,
  type HeroItemId,
  type HeroLayoutState,
} from '../data/heroStickerLayout';

interface StickerToast {
  label: string;
  note: string;
}

interface Stickers3DProps {
  heroRef: RefObject<HTMLElement | null>;
  heroCutout: string;
  speechText: string;
  onCycleSpeech: () => void;
  onLayoutChange?: () => void;
}

const clamp = (val: number, min: number, max: number) => Math.max(min, Math.min(max, val));
const CAN_EDIT_HERO = import.meta.env.DEV;

const getBreakpoint = (): HeroBreakpoint => {
  if (typeof window === 'undefined') return 'desktop';
  if (window.innerWidth < 640) return 'mobile';
  if (window.innerWidth < 1024) return 'tablet';
  return 'desktop';
};

export function Stickers3D({
  heroRef,
  heroCutout,
  speechText,
  onCycleSpeech,
  onLayoutChange,
}: Stickers3DProps) {
  const [layout, setLayout] = useState<HeroLayoutState>(() => loadSavedHeroLayout());
  const [activeBreakpoint, setActiveBreakpoint] = useState<HeroBreakpoint>(() => getBreakpoint());
  const [editMode, setEditMode] = useState(false);
  const [selectedId, setSelectedId] = useState<HeroItemId>('name-arch');
  const [draggingId, setDraggingId] = useState<HeroItemId | null>(null);
  const [bounced, setBounced] = useState<HeroItemId | null>(null);
  const [toast, setToast] = useState<StickerToast | null>(null);
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'manual'>('idle');
  const [manualJson, setManualJson] = useState('');

  const dragOffsetRef = useRef<{ dx: number; dy: number }>({ dx: 0, dy: 0 });
  const currentMap = layout[activeBreakpoint];
  const selectedMeta = HERO_ITEMS_META.find((s) => s.id === selectedId) ?? HERO_ITEMS_META[0];
  const selectedPlacement = currentMap[selectedId];

  useEffect(() => {
    const onResize = () => setActiveBreakpoint(getBreakpoint());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    saveHeroLayout(layout);
    onLayoutChange?.();
  }, [layout, onLayoutChange]);

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(id);
  }, [toast]);

  const triggerSticker = (
    id: HeroItemId,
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

  const updatePlacement = (
    id: HeroItemId,
    patch: Partial<{ x: number; y: number; size: number; rotate: number; z: number; hidden: boolean }>,
  ) => {
    setLayout((prev) => ({
      ...prev,
      [activeBreakpoint]: {
        ...prev[activeBreakpoint],
        [id]: {
          ...prev[activeBreakpoint][id],
          ...patch,
        },
      },
    }));
  };

  const handlePointerDown = (e: PointerEvent<HTMLElement>, id: HeroItemId) => {
    if (!editMode) return;
    e.preventDefault();
    e.stopPropagation();
    const container = heroRef.current;
    if (!container) return;

    setSelectedId(id);
    setDraggingId(id);
    e.currentTarget.setPointerCapture(e.pointerId);

    const rect = container.getBoundingClientRect();
    const curr = currentMap[id];
    const currPxX = (curr.x / 100) * rect.width;
    const currPxY = (curr.y / 100) * rect.height;
    dragOffsetRef.current = {
      dx: e.clientX - (rect.left + currPxX),
      dy: e.clientY - (rect.top + currPxY),
    };
  };

  const handlePointerMove = (e: PointerEvent<HTMLElement>, id: HeroItemId) => {
    if (!editMode || draggingId !== id) return;
    const container = heroRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const rawX = ((e.clientX - dragOffsetRef.current.dx - rect.left) / rect.width) * 100;
    const rawY = ((e.clientY - dragOffsetRef.current.dy - rect.top) / rect.height) * 100;
    updatePlacement(id, {
      x: Math.round(clamp(rawX, 1, 99) * 10) / 10,
      y: Math.round(clamp(rawY, 1, 99) * 10) / 10,
    });
  };

  const handlePointerUp = (e: PointerEvent<HTMLElement>, id: HeroItemId) => {
    if (draggingId === id) {
      setDraggingId(null);
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    }
  };

  const handleReset = () => {
    const fresh = cloneLayout(DEFAULT_HERO_LAYOUT);
    clearSavedHeroLayout(activeBreakpoint);
    setLayout((prev) => ({ ...prev, [activeBreakpoint]: fresh[activeBreakpoint] }));
    setCopyStatus('idle');
    setManualJson('');
  };

  const handleCopyLayout = async () => {
    const json = JSON.stringify(layout, null, 2);
    setManualJson(json);
    try {
      await navigator.clipboard.writeText(json);
      setCopyStatus('copied');
      window.setTimeout(() => setCopyStatus('idle'), 2600);
    } catch {
      setCopyStatus('manual');
    }
  };

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${
        editMode ? 'z-40' : 'z-10'
      }`}
    >
      {/* Subtle center guides while actively dragging */}
      {editMode && draggingId && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[5]">
          <div className="absolute bottom-0 left-1/2 top-0 w-px -translate-x-1/2 border-l border-dashed border-[#ff2e7e]/50" />
          <div className="absolute left-0 right-0 top-1/2 h-px -translate-y-1/2 border-t border-dashed border-[#ff2e7e]/50" />
        </div>
      )}

      {/* Render ALL customizable hero items (skipping hidden items for this view) */}
      {HERO_ITEMS_META.map((item) => {
        const pos = currentMap[item.id];
        if (pos.hidden) return null;
        const isBounced = bounced === item.id;
        const isSelected = editMode && selectedId === item.id;
        const isDragging = draggingId === item.id;
        const interactiveInNormalMode =
          item.kind === 'speech-bubble' || item.kind === 'image' || item.kind === 'white-star';

        const editOutlineClass = editMode
          ? `cursor-grab touch-none rounded-xl active:cursor-grabbing ${
              isSelected
                ? 'ring-2 ring-[#ff2e7e] ring-offset-2 ring-offset-transparent bg-white/10'
                : 'outline outline-1 outline-dashed outline-[#2b161b]/40 hover:outline-[#ff2e7e]'
            }`
          : '';

        return (
          <div
            key={item.id}
            style={{
              left: `${pos.x}%`,
              top: `${pos.y}%`,
              transform: 'translate(-50%, -50%)',
              zIndex: isDragging ? 45 : pos.z,
            }}
            className="absolute"
          >
            <div
              role={editMode || interactiveInNormalMode ? 'button' : undefined}
              tabIndex={editMode || interactiveInNormalMode ? 0 : undefined}
              aria-label={item.alt}
              onClick={() => {
                if (editMode) {
                  setSelectedId(item.id);
                  return;
                }
                if (item.kind === 'speech-bubble') {
                  soundFx.playBoop();
                  onCycleSpeech();
                } else if (item.kind === 'image' || item.kind === 'white-star') {
                  triggerSticker(item.id, item.label, item.note, item.fx);
                }
              }}
              onKeyDown={(e) => {
                if (e.key !== 'Enter' && e.key !== ' ') return;
                if (editMode) {
                  e.preventDefault();
                  setSelectedId(item.id);
                } else if (item.kind === 'speech-bubble') {
                  e.preventDefault();
                  soundFx.playBoop();
                  onCycleSpeech();
                } else if (item.kind === 'image' || item.kind === 'white-star') {
                  e.preventDefault();
                  triggerSticker(item.id, item.label, item.note, item.fx);
                }
              }}
              onPointerDown={(e) => handlePointerDown(e, item.id)}
              onPointerMove={(e) => handlePointerMove(e, item.id)}
              onPointerUp={(e) => handlePointerUp(e, item.id)}
              onPointerCancel={(e) => handlePointerUp(e, item.id)}
              style={{
                animationDelay: !editMode ? item.delay : undefined,
              }}
              className={`relative select-none ${
                editMode
                  ? `pointer-events-auto ${editOutlineClass}`
                  : interactiveInNormalMode
                    ? `pointer-events-auto ${item.floatClass ?? ''} cursor-pointer transition-transform duration-200 hover:scale-105`
                    : 'pointer-events-none'
              } ${item.kind === 'image' || item.kind === 'white-star' ? 'sticker-shadow' : ''}`}
            >
              {item.kind === 'subtitle' && (
                <p
                  style={{
                    fontSize: `${pos.size}px`,
                    transform: `rotate(${pos.rotate}deg)`,
                  }}
                  className="font-display whitespace-nowrap px-2 py-0.5 font-extrabold tracking-tight text-[#2b161b] drop-shadow-[0_2px_0_rgba(255,255,255,0.65)]"
                >
                  Skincare, Glow &amp; Pure Drama by
                </p>
              )}

              {item.kind === 'name-arch' && (
                <div
                  style={{
                    width: `${pos.size}px`,
                    transform: `rotate(${pos.rotate}deg)`,
                  }}
                  className="max-w-none"
                >
                  <svg
                    viewBox="0 0 1200 280"
                    className="block h-auto w-full overflow-visible"
                    role="heading"
                    aria-level={1}
                  >
                    <defs>
                      <path id="heroArch" d="M 15,260 Q 600,8 1185,260" />
                    </defs>
                    <text
                      dx="7"
                      dy="10"
                      textAnchor="middle"
                      className="font-display fill-[#fde047] text-[146px] font-extrabold sm:text-[168px]"
                      style={{
                        letterSpacing: '-0.028em',
                        fontFamily: "'Bricolage Grotesque', sans-serif",
                      }}
                    >
                      <textPath href="#heroArch" startOffset="50%">
                        Mansi Kulkarni
                      </textPath>
                    </text>
                    <text
                      textAnchor="middle"
                      className="font-display fill-[#ff2e7e] text-[146px] font-extrabold sm:text-[168px]"
                      style={{
                        letterSpacing: '-0.028em',
                        fontFamily: "'Bricolage Grotesque', sans-serif",
                      }}
                    >
                      <textPath href="#heroArch" startOffset="50%">
                        Mansi Kulkarni
                      </textPath>
                    </text>
                  </svg>
                </div>
              )}

              {item.kind === 'portrait' && (
                <img
                  src={heroCutout}
                  alt={item.alt}
                  data-hero-portrait="true"
                  draggable={false}
                  referrerPolicy="no-referrer"
                  style={{
                    width: `${pos.size}px`,
                    transform: `rotate(${pos.rotate}deg)`,
                  }}
                  className="cutout-shadow block h-auto max-w-none object-contain object-bottom select-none"
                />
              )}

              {item.kind === 'speech-bubble' && (
                <div
                  style={{
                    fontSize: `${pos.size}px`,
                    transform: `rotate(${pos.rotate}deg)`,
                  }}
                  className="font-display relative whitespace-nowrap rounded-2xl border-[1.5px] border-[#b45309] bg-gradient-to-b from-[#fef08a] to-[#fde047] px-[1em] py-[0.55em] font-bold text-[#2b161b] shadow-md"
                >
                  {speechText}
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1.5 left-4 h-3 w-3 rotate-45 border-b-[1.5px] border-r-[1.5px] border-[#b45309] bg-[#fde047]"
                  />
                </div>
              )}

              {item.kind === 'white-star' && (
                <div
                  style={{
                    width: `${pos.size}px`,
                    transform: `rotate(${pos.rotate + (isBounced ? -8 : 0)}deg) scale(${isBounced ? 1.12 : 1})`,
                  }}
                  className="relative aspect-square transition-transform duration-200"
                >
                  <svg
                    viewBox="0 0 64 64"
                    className="h-full w-full drop-shadow-[0_4px_10px_rgba(255,46,126,0.38)]"
                  >
                    <path
                      d="M32 2 C34.5 21 43 29.5 62 32 C43 34.5 34.5 43 32 62 C29.5 43 21 34.5 2 32 C21 29.5 29.5 21 32 2 Z"
                      fill="#ffffff"
                      stroke="#ff9ec8"
                      strokeWidth="1.5"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <svg
                    viewBox="0 0 40 40"
                    className="pointer-events-none absolute -right-2 -top-2 h-[38%] w-[38%] drop-shadow-[0_3px_6px_rgba(255,46,126,0.35)]"
                  >
                    <path
                      d="M20 2 C21.8 13.5 26.5 18.2 38 20 C26.5 21.8 21.8 26.5 20 38 C18.2 26.5 13.5 21.8 2 20 C13.5 18.2 18.2 13.5 20 2 Z"
                      fill="#ffffff"
                    />
                  </svg>
                </div>
              )}

              {item.kind === 'image' && (
                <img
                  src={item.src}
                  alt={item.alt}
                  draggable={false}
                  style={{
                    width: `${pos.size}px`,
                    transform: `rotate(${pos.rotate + (isBounced ? -5 : 0)}deg) scale(${isBounced ? 1.1 : 1})`,
                  }}
                  className="block h-auto max-w-none object-contain select-none transition-transform duration-200"
                />
              )}
            </div>
          </div>
        );
      })}

      {/* Floating top-right toggle button — dev preview ONLY, never shown on live Netlify site */}
      {CAN_EDIT_HERO && !editMode && (
        <button
          type="button"
          onClick={() => {
            setEditMode(true);
            setToast(null);
            setCopyStatus('idle');
          }}
          className="pointer-events-auto fixed right-3 top-3 z-50 flex cursor-pointer items-center gap-1.5 rounded-full border-[1.5px] border-[#2b161b] bg-[#fffdfe]/95 px-3.5 py-1.5 font-display text-[11px] font-bold text-[#2b161b] shadow-[2px_2px_0_#2b161b] backdrop-blur transition-transform hover:scale-105"
        >
          <span aria-hidden="true">✋</span>
          Edit hero
        </button>
      )}

      {/* Full Hero Layout Editor Toolbar — dev preview ONLY */}
      {CAN_EDIT_HERO && editMode && (
        <div className="pointer-events-auto fixed bottom-3 left-1/2 z-50 w-[min(95vw,680px)] -translate-x-1/2 rounded-2xl border-[1.5px] border-[#2b161b] bg-[#fffdfe]/98 p-3 shadow-[3px_4px_0_#2b161b] backdrop-blur">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#2b161b]/10 pb-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#ffd1e6] px-2.5 py-0.5 font-display text-[11px] font-extrabold text-[#2b161b]">
                {activeBreakpoint === 'mobile'
                  ? 'Mobile view'
                  : activeBreakpoint === 'tablet'
                    ? 'Tablet view'
                    : 'Desktop view'}
              </span>

              <select
                value={selectedId}
                onChange={(e) => setSelectedId(e.target.value as HeroItemId)}
                aria-label="Choose hero element to edit"
                className="cursor-pointer rounded-full border border-[#2b161b]/30 bg-[#fcf7fa] px-2.5 py-0.5 font-display text-xs font-extrabold text-[#ff2e7e] outline-none focus:border-[#ff2e7e]"
              >
                {HERO_ITEMS_META.map((meta) => (
                  <option key={meta.id} value={meta.id}>
                    {meta.label}
                    {currentMap[meta.id].hidden ? ' (hidden)' : ''}
                  </option>
                ))}
              </select>

              <span className="hidden font-mono-tabular text-[11px] text-[#5e3b43] md:inline">
                ({selectedPlacement.x}%, {selectedPlacement.y}%)
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleReset}
                className="cursor-pointer rounded-full border border-[#2b161b]/30 bg-white px-2.5 py-1 font-display text-[11px] font-bold text-[#2b161b] hover:bg-[#fcf7fa]"
              >
                Reset
              </button>
              <button
                type="button"
                onClick={handleCopyLayout}
                className="cursor-pointer rounded-full border-[1.5px] border-[#2b161b] bg-[#fde047] px-3 py-1 font-display text-[11px] font-extrabold text-[#2b161b] shadow-[1px_2px_0_#2b161b] hover:brightness-95"
              >
                {copyStatus === 'copied' ? 'Copied!' : 'Copy layout'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setEditMode(false);
                  setDraggingId(null);
                  setCopyStatus('idle');
                }}
                className="cursor-pointer rounded-full border-[1.5px] border-[#2b161b] bg-[#ff2e7e] px-3 py-1 font-display text-[11px] font-extrabold text-white shadow-[1px_2px_0_#2b161b] hover:brightness-95"
              >
                Done
              </button>
            </div>
          </div>

          <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3 sm:items-center">
            <label className="flex items-center gap-2 text-xs font-bold text-[#2b161b]">
              <span className="w-9 shrink-0 font-display">Size</span>
              <input
                type="range"
                min={selectedMeta.minSize}
                max={selectedMeta.maxSize}
                step={selectedMeta.stepSize}
                value={selectedPlacement.size}
                onChange={(e) => updatePlacement(selectedId, { size: Number(e.target.value) })}
                className="h-1.5 flex-1 cursor-pointer accent-[#ff2e7e]"
              />
              <span className="w-11 shrink-0 text-right font-mono-tabular text-[11px] text-[#5e3b43]">
                {selectedPlacement.size}px
              </span>
            </label>

            <label className="flex items-center gap-2 text-xs font-bold text-[#2b161b]">
              <span className="w-9 shrink-0 font-display">Tilt</span>
              <input
                type="range"
                min={-45}
                max={45}
                step={1}
                value={selectedPlacement.rotate}
                onChange={(e) => updatePlacement(selectedId, { rotate: Number(e.target.value) })}
                className="h-1.5 flex-1 cursor-pointer accent-[#ff2e7e]"
              />
              <span className="w-10 shrink-0 text-right font-mono-tabular text-[11px] text-[#5e3b43]">
                {selectedPlacement.rotate}°
              </span>
            </label>

            <div className="flex flex-wrap items-center justify-end gap-1.5">
              <button
                type="button"
                onClick={() => updatePlacement(selectedId, { hidden: !selectedPlacement.hidden })}
                className={`cursor-pointer rounded-full border px-2.5 py-0.5 font-display text-[11px] font-bold ${
                  selectedPlacement.hidden
                    ? 'border-[#ff2e7e] bg-[#ffd1e6] text-[#2b161b]'
                    : 'border-[#2b161b]/30 bg-white text-[#2b161b] hover:bg-[#fcf7fa]'
                }`}
              >
                {selectedPlacement.hidden ? 'Show' : 'Hide'}
              </button>
              <button
                type="button"
                onClick={() =>
                  updatePlacement(selectedId, { z: clamp(selectedPlacement.z - 2, 10, 34) })
                }
                className="cursor-pointer rounded-full border border-[#2b161b]/30 bg-white px-2.5 py-0.5 font-display text-[11px] font-bold text-[#2b161b] hover:bg-[#fcf7fa]"
              >
                Back
              </button>
              <button
                type="button"
                onClick={() =>
                  updatePlacement(selectedId, { z: clamp(selectedPlacement.z + 2, 10, 34) })
                }
                className="cursor-pointer rounded-full border border-[#2b161b]/30 bg-white px-2.5 py-0.5 font-display text-[11px] font-bold text-[#2b161b] hover:bg-[#fcf7fa]"
              >
                Front
              </button>
            </div>
          </div>

          <p className="mt-1.5 text-[11px] text-[#5e3b43]">
            Drag anything (name, tagline, your photo, speech bubble, or stickers) to arrange. Tap{' '}
            <strong className="text-[#2b161b]">Copy layout</strong> and paste it here so I can save
            it permanently for Netlify, desktop, and mobile.
          </p>

          {copyStatus === 'manual' && (
            <textarea
              readOnly
              value={manualJson}
              onFocus={(e) => e.currentTarget.select()}
              rows={3}
              aria-label="Copied hero layout JSON"
              className="mt-2 w-full rounded-lg border border-[#2b161b]/30 bg-[#fcf7fa] p-2 font-mono-tabular text-[10px] text-[#2b161b]"
            />
          )}
        </div>
      )}

      {/* Interactive sticker toast (normal mode only) */}
      {!editMode && toast && (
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
