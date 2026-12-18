import { useState } from 'react';
import { ArrowUpRight, Check, Mail, Send } from 'lucide-react';
import { RatePackage } from '../data/portfolioData';
import { soundFx } from '../utils/soundFx';
import heartChromePinkImg from '../assets/stickers_v2/heart_chrome_pink.png';
import flowerLilyImg from '../assets/stickers_v2/flower_lily.png';
import heartPinkGlossImg from '../assets/stickers_v2/heart_pink_gloss.png';

interface RatesAndCollabSectionProps {
  rates: RatePackage[];
  selectedPackageId: string;
  onSelectPackage: (id: string) => void;
  email: string;
  instagramUrl: string;
  instagramHandle: string;
  collabPhoto: string;
}

export function RatesAndCollabSection({
  rates,
  selectedPackageId,
  onSelectPackage,
  email,
  instagramUrl,
  instagramHandle,
  collabPhoto,
}: RatesAndCollabSectionProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [briefOpen, setBriefOpen] = useState(false);
  const [brandName, setBrandName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [budgetNote, setBudgetNote] = useState('Negotiable — open to custom quote');
  const [briefNotes, setBriefNotes] = useState('');

  const selectedPkg = rates.find((r) => r.id === selectedPackageId) || rates[0];

  const handleCopyAndMail = async () => {
    soundFx.playSendChime();
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2600);
    } catch {
      // ignore
    }
  };

  const handleChoosePack = (pkgId: string) => {
    soundFx.playSparkle();
    onSelectPackage(pkgId);
    setBriefOpen(true);
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleBriefSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    soundFx.playSendChime();
    const subject = encodeURIComponent(
      `UGC Collab Brief — ${brandName.trim() || 'Brand Partner'} (${selectedPkg.name})`,
    );
    const body = encodeURIComponent(
      `Hi Mansi (@_.missdrama),\n\nBrand: ${brandName.trim() || 'N/A'}\nContact: ${
        senderEmail.trim() || 'N/A'
      }\nPackage: ${selectedPkg.name} (${selectedPkg.summaryMix})\nRate & Ad Rights Note: ${
        budgetNote.trim() || 'Negotiable'
      }\n\nCampaign Brief:\n${briefNotes.trim() || 'Excited to discuss a collaboration!'}`,
    );
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  };

  return (
    <>
      {/* Deliverable-Based Collab Packages — Consistent Button Labels, Ad Rights Included, Continuous Background */}
      <section id="rates" className="relative overflow-hidden border-t border-[#2b161b]/10 py-16 lg:py-22">
        <div className="relative mx-auto max-w-6xl px-6">
          <img
            src={heartChromePinkImg}
            alt=""
            aria-hidden="true"
            className="animate-sticker-b sticker-shadow pointer-events-none absolute -top-8 right-6 hidden h-24 w-24 object-contain lg:block lg:h-30 lg:w-30"
          />
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-display text-xs font-extrabold uppercase tracking-widest text-[#5c132c]">
                Collab Packages
              </p>
              <h2 className="font-display mt-1.5 text-3xl font-extrabold tracking-tight text-[#2b161b] sm:text-5xl">
                Deliverable{' '}
                <span className="font-serif-editorial inline-block bg-[#fde047] px-2.5 py-0.5 italic shadow-[3px_3px_0_#2b161b]">
                  bundles
                </span>{' '}
                for brands
              </h2>
            </div>
            <p className="max-w-md text-sm font-medium text-[#3d1c26]">
              Flexible packages structured by content formats—with paid Ad Usage Rights and custom
              rates discussed openly per brief.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {rates.map((pkg) => {
              const isSelected = selectedPackageId === pkg.id;
              return (
                <div
                  key={pkg.id}
                  onMouseEnter={() => soundFx.playSoftHover()}
                  className={`flex flex-col justify-between rounded-2xl border-[1.5px] bg-[#fffdfe]/95 p-6 transition-all duration-200 hover:-translate-y-1 ${
                    isSelected
                      ? 'border-[#ff3e8a] shadow-[5px_6px_0_#2b161b]'
                      : 'border-[#2b161b] shadow-[3px_4px_0_#2b161b]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between font-display text-xs font-bold text-[#5e3b43]">
                      <span>{pkg.turnaround}</span>
                      {isSelected && <span className="text-[#ff3e8a]">Selected ✓</span>}
                    </div>

                    <h3 className="font-display mt-2.5 text-2xl font-extrabold text-[#2b161b]">
                      {pkg.name}
                    </h3>

                    <p className="mt-2.5 inline-block rounded-lg border border-[#2b161b]/20 bg-[#fde68a]/80 px-3 py-1.5 font-display text-xs font-bold text-[#2b161b]">
                      {pkg.summaryMix}
                    </p>

                    <ul className="mt-5 space-y-2.5 border-t border-[#2b161b]/10 pt-4 text-sm text-[#4b2d34]">
                      {pkg.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#8b5cf6]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6">
                    <p className="mb-3 text-center text-xs font-medium italic text-[#6e473b]">
                      {pkg.negotiableLabel}
                    </p>
                    <button
                      type="button"
                      onClick={() => handleChoosePack(pkg.id)}
                      className="retro-pill-btn font-display w-full py-2.5 text-sm font-bold"
                    >
                      Discuss This Package
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 5: "Ready to collab?" — Unified Site Fonts + macOS-Style Window with Attached Photo */}
      <section id="contact" className="relative overflow-hidden border-t border-[#2b161b]/10 pt-18 pb-24 lg:pt-24 lg:pb-28">
        <div className="relative z-10 mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left 6 Cols: Same Font System + Pill Buttons + Brand Brief Form */}
            <div className="flex flex-col items-center text-center lg:col-span-6 lg:items-start lg:text-left">
              <p className="font-display text-xs font-extrabold uppercase tracking-widest text-[#5c132c]">
                Direct Bookings &amp; PR Inquiries
              </p>

              <h2 className="font-display mt-2.5 text-4xl font-extrabold leading-[1.06] tracking-tight text-[#2b161b] sm:text-5xl lg:text-6xl">
                Ready to{' '}
                <span className="font-serif-editorial inline-block bg-[#fde047] px-3 py-0.5 italic text-[#2b161b] shadow-[3px_3px_0_#2b161b]">
                  collab?
                </span>
              </h2>

              <p className="mt-4 max-w-md text-sm font-medium leading-relaxed text-[#3d1c26] sm:text-base">
                Send your product brief, timeline, and ad-rights needs—let&apos;s tailor a package
                that feels right for your campaign.
              </p>

              <div className="mt-7 flex w-full max-w-sm flex-col gap-3">
                <button
                  type="button"
                  onClick={handleCopyAndMail}
                  onMouseEnter={() => soundFx.playSoftHover()}
                  className="retro-pill-btn font-display inline-flex w-full items-center justify-center gap-2 px-5 py-3 text-sm font-bold"
                >
                  <Mail className="h-4 w-4 text-[#ff3e8a]" />
                  {copiedEmail ? 'Copied: mansiikulkarnii@gmail.com ✓' : email}
                </button>

                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => soundFx.playSoftHover()}
                  onClick={() => soundFx.playPop(1.1)}
                  className="retro-pill-btn font-display inline-flex w-full items-center justify-center gap-2 px-5 py-3 text-sm font-bold"
                >
                  DM on Instagram ({instagramHandle})
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <button
                  type="button"
                  onClick={() => {
                    soundFx.playPop(1.15);
                    setBriefOpen((prev) => !prev);
                  }}
                  className="retro-pill-btn font-display w-full px-5 py-3 text-sm font-bold"
                >
                  {briefOpen ? 'Close Brand Brief Form' : 'Send a Brand Brief ✨'}
                </button>
              </div>

              {briefOpen && (
                <form
                  onSubmit={handleBriefSubmit}
                  className="mt-6 w-full max-w-md space-y-3 rounded-2xl border-[1.5px] border-[#2b161b] bg-[#fffdf8] p-5 text-left shadow-[5px_6px_0_#2b161b]"
                >
                  <div className="flex items-center justify-between border-b border-[#2b161b]/10 pb-2">
                    <span className="font-display text-sm font-extrabold text-[#2b161b]">
                      Send a Brand Brief
                    </span>
                    <span className="text-[11px] font-semibold text-[#8b5cf6]">
                      Rates &amp; ad rights negotiable
                    </span>
                  </div>

                  <input
                    type="text"
                    required
                    value={brandName}
                    onChange={(e) => setBrandName(e.target.value)}
                    placeholder="Brand name (e.g. Aqualogica)"
                    className="w-full rounded-lg border border-[#2b161b]/20 bg-white px-3 py-2 text-base text-[#2b161b] sm:text-xs"
                  />
                  <input
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="Your work email"
                    className="w-full rounded-lg border border-[#2b161b]/20 bg-white px-3 py-2 text-base text-[#2b161b] sm:text-xs"
                  />
                  <select
                    value={selectedPackageId}
                    onChange={(e) => onSelectPackage(e.target.value)}
                    className="w-full rounded-lg border border-[#2b161b]/20 bg-white px-3 py-2 text-base font-medium text-[#2b161b] sm:text-xs"
                  >
                    {rates.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.name} ({r.summaryMix})
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    value={budgetNote}
                    onChange={(e) => setBudgetNote(e.target.value)}
                    placeholder="Budget / ad usage rights note (optional)"
                    className="w-full rounded-lg border border-[#2b161b]/20 bg-white px-3 py-2 text-base text-[#2b161b] sm:text-xs"
                  />
                  <textarea
                    rows={3}
                    value={briefNotes}
                    onChange={(e) => setBriefNotes(e.target.value)}
                    placeholder="Tell Mansi about your product, PR delivery & timeline..."
                    className="w-full rounded-lg border border-[#2b161b]/20 bg-white px-3 py-2 text-base text-[#2b161b] sm:text-xs"
                  />
                  <button
                    type="submit"
                    className="font-display inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#ff3e8a] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#e11d74]"
                  >
                    <Send className="h-3.5 w-3.5" />
                    Open Email Draft to Mansi
                  </button>
                </form>
              )}
            </div>

            {/* Right 6 Cols: Playful Desktop Preview Window ("main_character.jpg") Featuring Newly Attached Photo */}
            <div className="relative flex items-center justify-center lg:col-span-6">
              <div className="relative flex flex-col items-center gap-5 sm:flex-row sm:items-end">
                {/* Glossy macOS Preview Frame (Original playful filename, NOT slay.png!) */}
                <div className="relative w-full max-w-[380px]">
                  <img
                    src={flowerLilyImg}
                    alt=""
                    aria-hidden="true"
                    className="animate-sticker-a sticker-shadow pointer-events-none absolute -left-3 -top-10 z-20 h-24 w-24 object-contain sm:-left-14 sm:-top-14 sm:h-36 sm:w-36"
                  />
                  <img
                    src={heartPinkGlossImg}
                    alt=""
                    aria-hidden="true"
                    className="animate-sticker-b sticker-shadow pointer-events-none absolute -bottom-8 -right-3 z-20 h-24 w-24 object-contain sm:-bottom-12 sm:-right-10 sm:h-34 sm:w-34"
                  />

                  <div
                    onMouseEnter={() => soundFx.playSoftHover()}
                    className="overflow-hidden rounded-2xl border-2 border-[#2b161b] bg-[#fffdfe] shadow-[7px_9px_0_#2b161b] transition-transform duration-300 hover:-translate-y-1"
                  >
                    <div className="flex items-center justify-between border-b border-[#2b161b]/15 bg-[#fde7f1] px-3.5 py-2.5">
                      <span className="font-display text-xs font-extrabold text-[#2b161b]">
                        main_character.jpg
                      </span>
                      <div className="flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-[#ff3e8a]" />
                        <span className="h-2.5 w-2.5 rounded-full bg-[#fde047]" />
                        <span className="h-2.5 w-2.5 rounded-full bg-[#8b5cf6]" />
                      </div>
                    </div>
                    <img
                      src={collabPhoto}
                      alt="Mansi Kulkarni smiling portrait"
                      referrerPolicy="no-referrer"
                      className="aspect-[16/10] w-full object-cover object-center"
                    />
                  </div>
                </div>

                {/* Playful Pink PR Folder Accent */}
                <button
                  type="button"
                  onClick={() => {
                    soundFx.playPop(1.15);
                    setBriefOpen(true);
                  }}
                  className="group flex flex-col items-center cursor-pointer transition-transform hover:-translate-y-1"
                >
                  <svg viewBox="0 0 84 68" className="h-16 w-20 drop-shadow-md">
                    <path
                      d="M6 14C6 9.5 9.5 6 14 6H32L39 14H70C74.5 14 78 17.5 78 22V56C78 60.5 74.5 64 70 64H14C9.5 64 6 60.5 6 56V14Z"
                      fill="#FF6CA8"
                      stroke="#2B161B"
                      strokeWidth="2"
                    />
                    <rect
                      x="6"
                      y="18"
                      width="72"
                      height="46"
                      rx="8"
                      fill="#FFB3D2"
                      stroke="#2B161B"
                      strokeWidth="2"
                    />
                  </svg>
                  <span className="font-display mt-1 text-xs font-extrabold text-[#2b161b] group-hover:text-[#ff3e8a]">
                    send_pr.zip
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
