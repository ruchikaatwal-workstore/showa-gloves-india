import { useState, useRef } from 'react';
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Leaf,
  Rotate3D,
  ShieldCheck,
} from 'lucide-react';
import { SHOWA_PRODUCTS, type CategoryId, type ShowaProduct } from '../data/products';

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
    label: '01 EV & Automotive',
    image: './images/hero-assembly.jpg',
    sku: 'DC 386',
    hotspot: { x: 50, y: 50 },
    rating: 'EN 388 4X42C · Cut C',
    headline: 'Engineered Hand Protection for Indian Industry',
    sub: 'Japanese vertical craftsmanship built for automotive, EV, and precision assembly lines.',
  },
  {
    id: 'chem',
    label: '02 Chemical & Process',
    image: './images/station-chemical.jpg',
    sku: 'CS720',
    hotspot: { x: 48, y: 50 },
    rating: 'EN ISO 374 Type A',
    headline: 'Certified Chemical & Solvent Defense',
    sub: 'Double-dipped nitrile barriers tested against industrial acids, caustics, and solvents.',
  },
  {
    id: 'cold',
    label: '03 Cold-Chain & Wet',
    image: './images/station-cold.jpg',
    sku: 'SHOWA-282',
    hotspot: { x: 52, y: 48 },
    rating: 'TEMRES® Waterproof',
    headline: 'Waterproof Outside. Breathable Inside.',
    sub: 'Micro-porous polyurethane technology keeping hands dry in humid and sub-zero floors.',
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

  const prevSlide = () => setHeroIdx((i) => (i - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const nextSlide = () => setHeroIdx((i) => (i + 1) % HERO_SLIDES.length);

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
    <div id="showroom" className="space-y-0">
      {/* =====================================================================
          BANNER 1: FULL-WIDTH LANDING HERO CAROUSEL (Starts immediately, zero text above)
         ===================================================================== */}
      <section className="relative w-full min-h-[520px] sm:min-h-[600px] bg-[#111315] text-white overflow-hidden flex flex-col justify-between">
        <img
          src={activeSlide.image}
          alt={activeSlide.headline}
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-500"
          width={1600}
          height={900}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111315]/95 via-[#111315]/35 to-[#111315]/25" />

        {/* Top Slide Selector inside Carousel */}
        <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 pt-6 flex items-center justify-between gap-3">
          <div className="inline-flex items-center gap-1 bg-black/50 backdrop-blur-md border border-white/15 p-1 rounded-full">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setHeroIdx(idx)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                  idx === heroIdx ? 'bg-[#84BD00] text-[#111315]' : 'text-white/80 hover:text-white'
                }`}
              >
                {slide.label}
              </button>
            ))}
          </div>

          <div className="hidden sm:flex items-center gap-2">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous banner slide"
              className="w-9 h-9 rounded-full bg-black/45 hover:bg-black/70 border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next banner slide"
              className="w-9 h-9 rounded-full bg-black/45 hover:bg-black/70 border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Clean Single-Line Interactive Hotspot Pin */}
        <button
          type="button"
          onClick={() => onInspectProduct(activeSlideProduct)}
          style={{ left: `${activeSlide.hotspot.x}%`, top: `${activeSlide.hotspot.y}%` }}
          className="pulse-hotspot absolute z-20 -translate-x-1/2 -translate-y-1/2 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#111315]/90 hover:bg-[#0055B8] text-white border border-[#84BD00] shadow-2xl text-xs font-bold whitespace-nowrap cursor-pointer transition-colors"
        >
          <ShieldCheck className="w-3.5 h-3.5 text-[#84BD00] shrink-0" />
          <span>{activeSlide.sku}</span>
          <span className="text-white/75 font-medium">· {activeSlide.rating}</span>
        </button>

        {/* Bottom Editorial Copy Overlay */}
        <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 pb-10 sm:pb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.1]">
              {activeSlide.headline}
            </h1>
            <p className="text-sm sm:text-base text-slate-200/90 max-w-xl">
              {activeSlide.sub}
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenApplications?.()}
              className="px-6 py-3 rounded-full bg-[#84BD00] hover:bg-[#74A700] text-[#111315] text-xs sm:text-sm font-extrabold inline-flex items-center gap-2 shadow-lg transition-colors cursor-pointer"
            >
              Explore Applications
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* =====================================================================
          BANNER 2: SINGLE FULL-WIDTH 360° PRODUCT VIEW BANNER (Dark SHOWA Studio)
         ===================================================================== */}
      <section className="w-full bg-[#111315] text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: Interactive 360° Drag Stage */}
          <div className="lg:col-span-6">
            <div
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="relative h-[300px] sm:h-[360px] rounded-3xl bg-gradient-to-b from-[#1A2029] to-[#0D1015] border border-white/10 flex flex-col items-center justify-center overflow-hidden select-none cursor-grab active:cursor-grabbing"
              style={{ perspective: '950px' }}
            >
              <div
                className="absolute w-64 h-64 rounded-full blur-3xl opacity-25 pointer-events-none"
                style={{
                  background:
                    gripMode === 'oily'
                      ? '#0055B8'
                      : gripMode === 'wet'
                        ? '#0EA5E9'
                        : '#84BD00',
                }}
              />
              <div
                className={`relative z-10 flex items-center justify-center transition-transform duration-150 ${
                  fitSku === 'DC 386'
                    ? ''
                    : 'glove-photo-frame w-52 h-52 rounded-3xl bg-white p-4 shadow-2xl'
                }`}
                style={{
                  transform: `rotateY(${rotateDeg}deg) rotateX(${tiltX}deg) scale(1.03)`,
                }}
              >
                <img
                  src={fitSku === 'DC 386' ? './images/glove-360-hero.jpg' : activeFitProduct.image}
                  alt={activeFitProduct.name}
                  draggable={false}
                  className={
                    fitSku === 'DC 386'
                      ? 'max-h-[240px] w-auto object-contain rounded-2xl mix-blend-lighten'
                      : 'max-h-[190px] w-auto object-contain'
                  }
                />
              </div>
              <div className="relative z-10 mt-3 inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-slate-200">
                <Rotate3D className="w-3.5 h-3.5 text-[#84BD00]" />
                Drag to Rotate ({Math.round(rotateDeg)}°)
              </div>
            </div>
          </div>

          {/* Right: Clean Interactive Grip Telemetry */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#84BD00]">
                <Rotate3D className="w-3.5 h-3.5" />
                360° Product View
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                {activeFitProduct.name}
              </h2>
              <p className="text-sm text-slate-300 max-w-lg">
                {activeFitProduct.summary}
              </p>
            </div>

            {/* Interactive Grip Selector + Score */}
            <div className="flex flex-wrap items-center gap-4">
              <div className="inline-flex bg-white/10 p-1 rounded-full border border-white/10">
                {(['dry', 'oily', 'wet'] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setGripMode(mode)}
                    className={`px-4 py-1.5 rounded-full text-xs font-bold capitalize transition-colors cursor-pointer ${
                      gripMode === mode ? 'bg-[#84BD00] text-[#111315]' : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {mode} Grip
                  </button>
                ))}
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-mono font-extrabold text-[#84BD00]">{gripScore}/100</span>
                <span className="text-xs font-mono text-slate-400">
                  {activeFitProduct.en388 ? `EN 388 ${activeFitProduct.en388}` : ''}
                </span>
              </div>
            </div>

            {/* SKU Selector + CTA */}
            <div className="flex flex-wrap items-center gap-2 pt-2">
              {VIRTUAL_FIT_SKUS.map((sku) => (
                <button
                  key={sku}
                  type="button"
                  onClick={() => {
                    setFitSku(sku);
                    setRotateDeg(-8);
                  }}
                  className={`px-3.5 py-2 rounded-full text-xs font-mono font-bold border transition-colors cursor-pointer ${
                    fitSku === sku
                      ? 'bg-white text-[#111315] border-white'
                      : 'bg-transparent text-slate-300 border-white/20 hover:border-white/50'
                  }`}
                >
                  {sku}
                </button>
              ))}
              <button
                type="button"
                onClick={() => onInspectProduct(activeFitProduct)}
                className="ml-auto px-5 py-2 rounded-full border border-[#84BD00] text-[#84BD00] hover:bg-[#84BD00] hover:text-[#111315] text-xs font-extrabold transition-colors cursor-pointer"
              >
                Full Specifications →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          BANNER 3: SINGLE FULL-WIDTH EBT® BIODEGRADABLE BANNER (SHOWA Green DNA)
         ===================================================================== */}
      <section className="w-full bg-gradient-to-br from-[#0A2E1F] via-[#0E3F2B] to-[#082217] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#84BD00]">
              <Leaf className="w-4 h-4" />
              Eco Best Technology® (EBT)
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
              Biodegradable Nitrile. Zero Compromise.
            </h2>
            <p className="text-sm sm:text-base text-emerald-100/85 max-w-xl">
              Single-use nitrile engineered to biodegrade in active landfills while keeping full shelf life and chemical barrier strength.
            </p>

            {/* Interactive Timeline Scrubber */}
            <div className="max-w-xl bg-black/25 border border-white/15 rounded-2xl p-5 space-y-2.5">
              <div className="flex items-center justify-between text-xs font-bold">
                <span>Landfill Biodegradation Timeline (ASTM D5511)</span>
                <span className="font-mono text-[#84BD00]">
                  {ebtPct}% · Day {ebtDay}
                </span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-white/15 overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#84BD00] transition-all duration-150"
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
              <div className="flex justify-between text-[11px] text-emerald-200/75">
                <span>Day 0 · Full Shelf Life</span>
                <span>Day 386 · 82% Biodegraded</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onJumpCategory('ebt')}
              className="px-6 py-3 rounded-full bg-[#84BD00] hover:bg-[#74A700] text-[#111315] text-xs sm:text-sm font-extrabold inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              Explore EBT® Range
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <img
              src="./images/ebt-hero.jpg"
              alt="SHOWA EBT biodegradable single-use nitrile glove"
              loading="lazy"
              className="w-full max-w-sm rounded-3xl border border-white/15 shadow-2xl object-cover"
              width={420}
              height={420}
            />
          </div>
        </div>
      </section>

      {/* =====================================================================
          BANNER 4: SINGLE FULL-WIDTH SAMPLE EVALUATION KIT BANNER (Clean White)
         ===================================================================== */}
      <section className="w-full bg-white border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-16 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <span className="text-xs font-bold uppercase tracking-widest text-[#0055B8]">
                Sample Evaluation Kit
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111315]">
                Test SHOWA® on Your Plant Floor
              </h2>
              <p className="text-sm text-slate-600 max-w-xl">
                Select gloves below to request physical samples for distributor demonstrations or factory trials.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenTrunk()}
              className="px-6 py-3 rounded-full bg-[#111315] hover:bg-[#0055B8] text-white text-xs sm:text-sm font-extrabold inline-flex items-center gap-2 transition-colors cursor-pointer self-start md:self-auto shrink-0"
            >
              Request Sample Kit ({trunkSkus.length})
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {starterProducts.map((prod) => {
              const picked = trunkSkus.includes(prod.sku);
              return (
                <button
                  key={prod.id}
                  type="button"
                  onClick={() => onToggleTrunk(prod.sku)}
                  className={`relative rounded-2xl p-5 text-left border transition-all cursor-pointer flex flex-col justify-between gap-4 ${
                    picked
                      ? 'border-[#0055B8] bg-[#F4F8FD] ring-1 ring-[#0055B8]'
                      : 'border-slate-200 bg-[#FAFAFA] hover:border-slate-300'
                  }`}
                >
                  <span
                    className={`absolute top-4 right-4 w-5 h-5 rounded-full flex items-center justify-center ${
                      picked ? 'bg-[#0055B8] text-white' : 'bg-white border border-slate-300 text-transparent'
                    }`}
                  >
                    <Check className="w-3 h-3" />
                  </span>
                  <div className="glove-photo-frame h-36 rounded-xl bg-white flex items-center justify-center p-2 overflow-hidden">
                    <img
                      src={prod.image}
                      alt={prod.name}
                      loading="lazy"
                      className="max-h-32 w-auto object-contain"
                    />
                  </div>
                  <div>
                    <div className="text-xs font-mono font-bold text-[#0055B8]">{prod.sku}</div>
                    <div className="text-sm font-extrabold text-[#111315] mt-0.5">{prod.name}</div>
                    <div className="text-xs text-slate-500 mt-0.5">{prod.en388 ? `EN 388 ${prod.en388}` : 'EBT® Biodegradable'}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
