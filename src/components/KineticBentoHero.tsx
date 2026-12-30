import { useState, useRef } from 'react';
import {
  ArrowRight,
  Check,
  Droplets,
  Leaf,
  MapPin,
  PackagePlus,
  Rotate3D,
  ShieldCheck,
} from 'lucide-react';
import { SHOWA_PRODUCTS, type CategoryId, type ShowaProduct } from '../data/products';
import { INDIA_TERRITORIES } from '../data/walkthrough';

interface KineticBentoHeroProps {
  trunkSkus: string[];
  onToggleTrunk: (sku: string) => void;
  onInspectProduct: (product: ShowaProduct) => void;
  onOpenTrunk: (territory?: string) => void;
  onJumpCategory: (cat: CategoryId) => void;
  onOpenApplications?: () => void;
}

const VIRTUAL_FIT_SKUS = ['DC 386', 'S-TEX 377', 'XC810', 'SHOWA-377'];
const TRUNK_STARTER_SKUS = ['DC 386', 'S-TEX 377', 'EBT-6110', 'SHOWA-282'];

const HERO_SLIDES = [
  {
    id: 'auto',
    label: '01 EV & Auto',
    image: './images/hero-assembly.jpg',
    sku: 'DC 386',
    hotspot: { x: 48, y: 54 },
    callout: 'EN 388 4X42C · DURACoil® Cut C',
    headline: 'Automotive & EV Assembly',
    sub: 'Select a workplace zone to match cut, oil, and precision hazards with certified SHOWA® protection.',
  },
  {
    id: 'chem',
    label: '02 Chemical',
    image: './images/station-chemical.jpg',
    sku: 'CS720',
    hotspot: { x: 47, y: 52 },
    callout: 'EN ISO 374 Type A · ChemRest®',
    headline: 'Chemical & Process Protection',
    sub: 'Double-dipped nitrile barriers engineered for solvents, acids, and caustic handling.',
  },
  {
    id: 'cold',
    label: '03 Cold Chain',
    image: './images/station-cold.jpg',
    sku: 'SHOWA-282',
    hotspot: { x: 52, y: 50 },
    callout: 'TEMRES® Waterproof + Breathable',
    headline: 'Cold-Chain & Wet Operations',
    sub: 'Micro-porous PU blocks liquid out while venting hand moisture in humid and sub-zero environments.',
  },
];

export function KineticBentoHero({
  trunkSkus,
  onToggleTrunk,
  onInspectProduct,
  onOpenTrunk,
  onJumpCategory,
  onOpenApplications,
}: KineticBentoHeroProps) {
  const [heroIdx, setHeroIdx] = useState(0);
  const [fitSku, setFitSku] = useState('DC 386');
  const [gripMode, setGripMode] = useState<'dry' | 'oily' | 'wet'>('oily');
  const [rotateDeg, setRotateDeg] = useState(-10);
  const [tiltX, setTiltX] = useState(4);
  const [ebtDay, setEbtDay] = useState(386);
  const [selectedTerritory, setSelectedTerritory] = useState(INDIA_TERRITORIES[2]); // Mumbai / Pune default
  const draggingRef = useRef<{ active: boolean; startX: number; baseDeg: number }>({
    active: false,
    startX: 0,
    baseDeg: -10,
  });

  const activeSlide = HERO_SLIDES[heroIdx];
  const activeSlideProduct = SHOWA_PRODUCTS.find((p) => p.sku === activeSlide.sku)!;
  const activeFitProduct = SHOWA_PRODUCTS.find((p) => p.sku === fitSku) || SHOWA_PRODUCTS[0];
  const starterProducts = TRUNK_STARTER_SKUS.map((sku) => SHOWA_PRODUCTS.find((p) => p.sku === sku)!);

  const gripScore = activeFitProduct.gripMetrics[gripMode];
  const ebtPct = Math.round((ebtDay / 386) * 82);

  const handlePointerDown = (e: React.PointerEvent) => {
    draggingRef.current = { active: true, startX: e.clientX, baseDeg: rotateDeg };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const handlePointerMove = (e: React.PointerEvent) => {
    if (!draggingRef.current.active) return;
    const dx = e.clientX - draggingRef.current.startX;
    const next = Math.max(-42, Math.min(42, draggingRef.current.baseDeg + dx * 0.35));
    setRotateDeg(next);
    setTiltX(Math.max(-12, Math.min(12, dx * 0.04)));
  };
  const handlePointerUp = () => {
    draggingRef.current.active = false;
  };

  return (
    <section id="showroom" className="px-3 sm:px-6 pt-4 sm:pt-6 pb-8">
      <div className="max-w-7xl mx-auto space-y-4">
        {/* Clean Brand Hero Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 px-1">
          <div>
            <p className="text-xs font-bold tracking-wider uppercase text-[#0066FF]">
              SHOWA® Japan · Authorized India Partner: Glide Brands
            </p>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0B111E] mt-1">
              Engineered Hand Protection for Indian Industry
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-600">
            <span className="px-3 py-1 rounded-full bg-white border border-slate-200/80 shadow-sm">
              EN 388 · EN ISO 374 Certified
            </span>
            <span className="px-3 py-1 rounded-full bg-white border border-slate-200/80 shadow-sm">
              Pan-India Distribution Network
            </span>
          </div>
        </div>

        {/* ============================================================
            ROW 1: HERO WALKTHROUGH (7 cols) + DARK 360° FIT STAGE (5 cols)
           ============================================================ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* TILE 1: LIVE SHOWROOM ASSEMBLY-LINE WALKTHROUGH */}
          <div className="lg:col-span-7 relative rounded-[28px] overflow-hidden bg-[#0B111E] text-white shadow-bento min-h-[380px] sm:min-h-[450px] flex flex-col justify-between group">
            <img
              src={activeSlide.image}
              alt={`${activeSlide.headline} — SHOWA Gloves India interactive walkthrough`}
              fetchPriority="high"
              className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
              width={1280}
              height={720}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B111E]/95 via-[#0B111E]/35 to-[#0B111E]/30" />

            {/* Top Bar: Live Station Tabs */}
            <div className="relative z-10 p-4 sm:p-6 flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/15 text-[11px] font-bold uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-[#84BD00]" />
                Application Walkthrough
              </span>

              <div className="flex items-center gap-1 bg-black/45 backdrop-blur-md border border-white/15 p-1 rounded-full">
                {HERO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setHeroIdx(idx)}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer ${
                      idx === heroIdx ? 'bg-[#0066FF] text-white shadow' : 'text-slate-200 hover:text-white'
                    }`}
                  >
                    {slide.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Interactive AR Hotspot Pin over the Hands */}
            <button
              type="button"
              onClick={() => onInspectProduct(activeSlideProduct)}
              style={{ left: `${activeSlide.hotspot.x}%`, top: `${activeSlide.hotspot.y}%` }}
              className="pulse-hotspot absolute z-20 -translate-x-1/2 -translate-y-1/2 flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0066FF]/95 hover:bg-[#0052D4] text-white border border-white/40 shadow-bento-dark text-xs font-bold cursor-pointer transition-transform hover:scale-105"
            >
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
              <span>{activeSlide.sku}</span>
              <span className="hidden sm:inline text-white/80 font-medium">· {activeSlide.callout}</span>
            </button>

            {/* Bottom Content Overlay */}
            <div className="relative z-10 p-4 sm:p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1.5 max-w-md">
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
                  {activeSlide.headline}
                </h2>
                <p className="text-xs sm:text-sm text-slate-200/90 leading-relaxed">{activeSlide.sub}</p>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => onOpenApplications?.()}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white text-[#0B111E] hover:bg-slate-100 text-xs font-extrabold shadow transition-colors cursor-pointer"
                >
                  Explore Applications
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onToggleTrunk(activeSlide.sku)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                    trunkSkus.includes(activeSlide.sku)
                      ? 'bg-[#0EA674] border-[#0EA674] text-white'
                      : 'bg-black/45 backdrop-blur-md border-white/25 text-white hover:bg-white/15'
                  }`}
                >
                  {trunkSkus.includes(activeSlide.sku) ? (
                    <>
                      <Check className="w-3.5 h-3.5" /> Selected
                    </>
                  ) : (
                    <>
                      <PackagePlus className="w-3.5 h-3.5" /> + Sample {activeSlide.sku}
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* TILE 2: DARK MIDNIGHT 360° VIRTUAL FIT STAGE */}
          <div className="lg:col-span-5 rounded-[28px] bg-[#0B111E] text-white p-5 sm:p-6 shadow-bento flex flex-col justify-between gap-4 relative overflow-hidden border border-slate-800/80">
            <div className="flex items-center justify-between gap-2">
              <div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#60A5FA]">
                  <Rotate3D className="w-3.5 h-3.5" />
                  360° Product View
                </span>
                <h2 className="text-lg sm:text-xl font-extrabold mt-0.5">{activeFitProduct.name}</h2>
              </div>
              <button
                type="button"
                onClick={() => onInspectProduct(activeFitProduct)}
                className="text-xs font-bold text-slate-300 hover:text-white underline underline-offset-4 cursor-pointer shrink-0"
              >
                Full Specs
              </button>
            </div>

            {/* Interactive Pointer-Drag 360° Glove Stage */}
            <div
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="relative flex-1 min-h-[210px] rounded-2xl bg-gradient-to-b from-[#111B30] to-[#080C16] border border-white/10 flex flex-col items-center justify-center overflow-hidden select-none cursor-grab active:cursor-grabbing"
              style={{ perspective: '900px' }}
            >
              {/* Subtle radial cobalt glow */}
              <div
                className="absolute w-52 h-52 rounded-full blur-3xl opacity-35 pointer-events-none"
                style={{
                  background:
                    gripMode === 'oily'
                      ? '#0066FF'
                      : gripMode === 'wet'
                        ? '#06B6D4'
                        : '#84BD00',
                }}
              />
              <div
                className={`relative z-10 flex items-center justify-center transition-transform duration-150 ${
                  fitSku === 'DC 386'
                    ? ''
                    : 'glove-photo-frame w-44 h-44 rounded-3xl bg-gradient-to-b from-white to-slate-100 p-3 shadow-2xl ring-1 ring-white/30'
                }`}
                style={{
                  transform: `rotateY(${rotateDeg}deg) rotateX(${tiltX}deg) scale(1.02)`,
                }}
              >
                <img
                  src={fitSku === 'DC 386' ? './images/glove-360-hero.jpg' : activeFitProduct.image}
                  alt={`${activeFitProduct.name} interactive 360° preview`}
                  draggable={false}
                  className={
                    fitSku === 'DC 386'
                      ? 'max-h-[175px] w-auto object-contain rounded-2xl mix-blend-lighten'
                      : 'max-h-[155px] w-auto object-contain'
                  }
                />
              </div>
              {/* Orbital 360° Ring Hint */}
              <div className="relative z-10 mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-[11px] font-semibold text-slate-200">
                <Rotate3D className="w-3 h-3 text-[#60A5FA]" />
                Drag to Rotate ({Math.round(rotateDeg)}°)
              </div>
            </div>

            {/* Interactive Wet / Oily / Dry Grip Mode + Live Readout */}
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex bg-white/10 p-1 rounded-full border border-white/10">
                  {(['dry', 'oily', 'wet'] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setGripMode(mode)}
                      className={`px-3 py-1 rounded-full text-xs font-bold capitalize transition-colors cursor-pointer ${
                        gripMode === mode ? 'bg-[#0066FF] text-white' : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      {mode} Grip
                    </button>
                  ))}
                </div>
                <div className="text-right">
                  <div className="text-xs font-mono font-bold text-[#84BD00]">{gripScore}/100</div>
                  <div className="text-[11px] text-slate-400">
                    {activeFitProduct.en388 ? `EN 388 ${activeFitProduct.en388}` : 'Verified Rating'}
                  </div>
                </div>
              </div>

              {/* Quick Switch Hero In-Stock Gloves */}
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-1">
                {VIRTUAL_FIT_SKUS.map((sku) => (
                  <button
                    key={sku}
                    type="button"
                    onClick={() => {
                      setFitSku(sku);
                      setRotateDeg(-8);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold border transition-colors shrink-0 cursor-pointer ${
                      fitSku === sku
                        ? 'bg-white text-[#0B111E] border-white'
                        : 'bg-white/5 text-slate-300 border-white/10 hover:border-white/30'
                    }`}
                  >
                    {sku}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ============================================================
            ROW 2: EMERALD EBT® (4 cols) + COBALT INDIA MAP (4 cols) + WHITE DEMO TRUNK (4 cols)
           ============================================================ */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4">
          {/* TILE 3: EMERALD EBT® BIODEGRADABLE NITRILE */}
          <div className="lg:col-span-4 rounded-[28px] bg-gradient-to-br from-[#065F46] via-[#047857] to-[#0B3B2E] text-white p-5 sm:p-6 shadow-bento flex flex-col justify-between gap-4 relative overflow-hidden">
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-200">
                  <Leaf className="w-3.5 h-3.5" />
                  Eco Best Technology® (EBT)
                </span>
                <h3 className="text-xl font-extrabold leading-tight">
                  Biodegradable Single-Use Nitrile
                </h3>
                <p className="text-xs text-emerald-100/90">
                  Engineered to biodegrade in active landfills without compromising chemical barrier strength—ideal for pharma, food, and ESG-driven plants.
                </p>
              </div>
              <img
                src="./images/ebt-hero.jpg"
                alt="SHOWA EBT biodegradable green nitrile glove"
                className="w-20 h-20 rounded-2xl object-cover border border-white/20 shadow-lg shrink-0"
                width={80}
                height={80}
              />
            </div>

            {/* Interactive Biodegradation Timeline Scrubber */}
            <div className="bg-black/25 backdrop-blur-md border border-white/15 rounded-2xl p-3.5 space-y-2">
              <div className="flex items-center justify-between text-xs font-bold">
                <span>Landfill Breakdown Simulator</span>
                <span className="font-mono text-emerald-200">
                  {ebtPct}% · Day {ebtDay}
                </span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-white/15 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#84BD00] to-[#34D399] transition-all duration-150"
                  style={{ width: `${Math.max(6, ebtPct)}%` }}
                />
              </div>
              <input
                type="range"
                min={0}
                max={386}
                step={2}
                value={ebtDay}
                onChange={(e) => setEbtDay(Number(e.target.value))}
                aria-label="Scrub EBT biodegradation days"
                className="w-full accent-[#84BD00] cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-emerald-100/80">
                <span>Day 0 (Full Shelf Life)</span>
                <span>ASTM D5511: 82% in 386d</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onJumpCategory('ebt')}
              className="w-full py-2.5 px-4 rounded-full bg-white text-[#064E3B] hover:bg-emerald-50 text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              Explore EBT® Range
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* TILE 4: COBALT BLUE OPEN INDIA TERRITORIES */}
          <div className="lg:col-span-4 rounded-[28px] bg-gradient-to-br from-[#0066FF] via-[#0052D4] to-[#003699] text-white p-5 sm:p-6 shadow-bento flex flex-col justify-between gap-3 relative overflow-hidden">
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-blue-100">
                  <MapPin className="w-3.5 h-3.5" />
                  Dealer Expansion · Pan-India
                </span>
                <h3 className="text-xl font-extrabold mt-0.5">Open India Territories</h3>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-white/15 border border-white/20 text-[11px] font-bold">
                {selectedTerritory.status}
              </span>
            </div>

            {/* Interactive Stylized India Map with Glowing Hub Pins */}
            <div className="relative h-44 rounded-2xl bg-[#002875]/55 border border-white/15 overflow-hidden">
              <svg
                viewBox="0 0 100 100"
                className="w-full h-full opacity-30"
                aria-hidden="true"
              >
                <path
                  d="M36 10 L48 12 L55 20 L62 28 L76 34 L82 42 L74 52 L64 58 L58 68 L50 85 L44 92 L38 80 L32 68 L26 56 L18 46 L24 34 L30 22 Z"
                  fill="none"
                  stroke="white"
                  strokeWidth="1.4"
                  strokeLinejoin="round"
                />
                <circle cx="50" cy="50" r="36" fill="none" stroke="white" strokeWidth="0.4" strokeDasharray="2 3" />
              </svg>

              {INDIA_TERRITORIES.map((hub) => {
                const active = hub.id === selectedTerritory.id;
                return (
                  <button
                    key={hub.id}
                    type="button"
                    onClick={() => setSelectedTerritory(hub)}
                    style={{ left: `${hub.coords.x}%`, top: `${hub.coords.y}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold transition-all cursor-pointer ${
                      active
                        ? 'bg-[#84BD00] text-[#0B111E] scale-110 z-20 shadow-lg'
                        : 'bg-white/20 text-white hover:bg-white/35 z-10'
                    }`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${active ? 'bg-[#0B111E]' : 'bg-white'}`} />
                    {hub.city.split(' / ')[0]}
                  </button>
                );
              })}
            </div>

            {/* Selected Hub Telemetry */}
            <div className="bg-black/20 border border-white/15 rounded-2xl p-3 space-y-1 text-xs">
              <div className="flex items-center justify-between gap-2">
                <strong className="font-bold">{selectedTerritory.city}</strong>
                <span className="text-[11px] text-blue-100">{selectedTerritory.region}</span>
              </div>
              <p className="text-[11px] text-blue-100/90 truncate">{selectedTerritory.corridors}</p>
              <div className="flex items-center justify-between pt-1">
                <span className="text-[11px] text-blue-100">
                  Focus: <strong>{selectedTerritory.heroSkus.slice(0, 3).join(', ')}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => onOpenTrunk(selectedTerritory.city)}
                  className="text-[11px] font-extrabold underline underline-offset-2 hover:text-[#84BD00] cursor-pointer"
                >
                  Claim Zone →
                </button>
              </div>
            </div>
          </div>

          {/* TILE 5: CRISP WHITE BUILD YOUR FREE DEALER DEMO TRUNK */}
          <div className="md:col-span-2 lg:col-span-4 rounded-[28px] bg-white border border-slate-200/80 p-5 sm:p-6 shadow-bento flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#0066FF]">
                  <Droplets className="w-3.5 h-3.5" />
                  Dealer Sample Kit
                </span>
                <span className="text-xs font-mono font-bold text-slate-500">{trunkSkus.length} selected</span>
              </div>
              <h3 className="text-xl font-extrabold text-[#0B111E] mt-0.5">
                Build a Sample Evaluation Kit
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Select gloves below—or from the full product range—to request physical samples for dealer demos or plant trials.
              </p>
            </div>

            {/* 4 Mini Official SHOWA Glove Cards */}
            <div className="grid grid-cols-2 gap-2.5">
              {starterProducts.map((prod) => {
                const picked = trunkSkus.includes(prod.sku);
                return (
                  <button
                    key={prod.id}
                    type="button"
                    onClick={() => onToggleTrunk(prod.sku)}
                    className={`relative rounded-2xl p-2.5 text-left border transition-all cursor-pointer flex items-center gap-2 ${
                      picked
                        ? 'border-[#0066FF] bg-blue-50/70 ring-1 ring-[#0066FF]'
                        : 'border-slate-200 bg-slate-50/60 hover:border-slate-300'
                    }`}
                  >
                    <div className="glove-photo-frame w-11 h-11 rounded-xl bg-white border border-slate-100 flex items-center justify-center shrink-0 overflow-hidden">
                      <img
                        src={prod.image}
                        alt={prod.name}
                        className="w-10 h-10 object-contain"
                        width={40}
                        height={40}
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-extrabold text-[#0B111E] truncate">{prod.sku}</div>
                      <div className="text-[11px] text-slate-500 truncate">{prod.en388 || 'EBT® Eco'}</div>
                    </div>
                    <span
                      className={`absolute top-1.5 right-1.5 w-4 h-4 rounded-full flex items-center justify-center text-[10px] ${
                        picked ? 'bg-[#0066FF] text-white' : 'bg-white border border-slate-300 text-transparent'
                      }`}
                    >
                      <Check className="w-2.5 h-2.5" />
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => onOpenTrunk()}
              className="w-full py-2.5 px-4 rounded-full bg-[#0066FF] hover:bg-[#0052D4] text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shadow-sm transition-colors cursor-pointer"
            >
              Request Sample Kit ({trunkSkus.length})
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
