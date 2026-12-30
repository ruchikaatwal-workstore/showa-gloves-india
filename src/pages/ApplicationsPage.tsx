import { useState } from 'react';
import { ArrowRight, Check, MapPin, PackagePlus } from 'lucide-react';
import { SHOWA_PRODUCTS, type ShowaProduct } from '../data/products';
import { WALKTHROUGH_STATIONS } from '../data/walkthrough';

interface ApplicationsPageProps {
  trunkSkus: string[];
  onToggleTrunk: (sku: string) => void;
  onInspectProduct: (product: ShowaProduct) => void;
  onOpenTrunk: (territory?: string) => void;
  onGoProducts: () => void;
}

const STANDARDS_TABS = [
  {
    code: 'EN 388:2016',
    title: 'Mechanical & Cut Resistance',
    desc: 'Rates Abrasion (1–4), Blade Cut, Tear (1–4), Puncture (1–4), and ISO 13997 TDM Cut (A–F) for automotive, stamping, glass, and metal fabrication.',
  },
  {
    code: 'EN ISO 374',
    title: 'Chemical & Microorganism Shield',
    desc: 'Type A (6+ chemicals ≥ 30 min), Type B (3+ chemicals), and Virus resistance for pharma, process plants, and chemical labs.',
  },
  {
    code: 'EN 511',
    title: 'Thermal Cold Protection',
    desc: 'Evaluates convective cold, contact cold, and water permeability for cold-chain logistics, seafood, and frozen food operations.',
  },
  {
    code: 'EN 16350',
    title: 'Electrostatic Dissipative (ESD)',
    desc: 'Certifies vertical resistance to protect electronics EMS, EV battery assembly, and ATEX flammable zones from static discharge.',
  },
];

export function ApplicationsPage({
  trunkSkus,
  onToggleTrunk,
  onInspectProduct,
  onOpenTrunk,
  onGoProducts,
}: ApplicationsPageProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [activeStd, setActiveStd] = useState(STANDARDS_TABS[0]);

  const station = WALKTHROUGH_STATIONS[activeIdx];
  const matchedProducts = station.recommendedSkus
    .map((sku) => SHOWA_PRODUCTS.find((p) => p.sku === sku))
    .filter((p): p is ShowaProduct => Boolean(p));
  const heroProd = SHOWA_PRODUCTS.find((p) => p.sku === station.heroSku) || matchedProducts[0];

  return (
    <div className="space-y-0">
      {/* 1. FULL-WIDTH INTERACTIVE APPLICATION LANDING BANNER */}
      <section className="relative w-full min-h-[480px] sm:min-h-[540px] bg-[#111315] text-white overflow-hidden flex flex-col justify-between">
        <img
          src={station.image}
          alt={station.title}
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111315]/95 via-[#111315]/40 to-[#111315]/35" />

        {/* Zone Switcher Bar inside Banner */}
        <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 pt-6 flex gap-2 overflow-x-auto no-scrollbar">
          {WALKTHROUGH_STATIONS.map((st, idx) => (
            <button
              key={st.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                idx === activeIdx
                  ? 'bg-[#84BD00] text-[#111315]'
                  : 'bg-black/50 backdrop-blur-md text-white/85 border border-white/15 hover:bg-black/70'
              }`}
            >
              {st.step} · {st.title}
            </button>
          ))}
        </div>

        {/* Glowing Hero SKU Hotspot */}
        <button
          type="button"
          onClick={() => onInspectProduct(heroProd)}
          style={{ left: `${station.hotspotPos.x}%`, top: `${station.hotspotPos.y}%` }}
          className="pulse-hotspot absolute z-20 -translate-x-1/2 -translate-y-1/2 px-4 py-2 rounded-full bg-[#111315]/90 hover:bg-[#0055B8] text-white border border-[#84BD00] text-xs font-extrabold whitespace-nowrap shadow-2xl cursor-pointer transition-colors"
        >
          {heroProd.sku} · Inspect Specs →
        </button>

        {/* Bottom Banner Headline */}
        <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 pb-10 sm:pb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#84BD00]">
              <MapPin className="w-3.5 h-3.5" />
              {station.locationLabel}
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
              {station.title}
            </h1>
            <p className="text-sm text-slate-200">{station.hazardSummary}</p>
          </div>
          <button
            type="button"
            onClick={() => setActiveIdx((activeIdx + 1) % WALKTHROUGH_STATIONS.length)}
            className="px-5 py-2.5 rounded-full bg-white text-[#111315] hover:bg-slate-100 text-xs font-extrabold inline-flex items-center gap-1.5 self-start md:self-auto shrink-0 cursor-pointer transition-colors"
          >
            Next Zone ({WALKTHROUGH_STATIONS[(activeIdx + 1) % WALKTHROUGH_STATIONS.length].step})
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>

      {/* 2. SINGLE WHITE BANNER: RECOMMENDED MODELS FOR ACTIVE ZONE */}
      <section className="w-full bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#0055B8]">
                Zone {station.step} · {station.sector}
              </span>
              <h2 className="text-2xl font-extrabold text-[#111315] mt-1">
                Recommended SHOWA® Gloves
              </h2>
            </div>
            <button
              type="button"
              onClick={onGoProducts}
              className="text-xs font-extrabold text-[#0055B8] hover:underline inline-flex items-center gap-1 cursor-pointer self-start sm:self-auto"
            >
              View All Categories <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {matchedProducts.slice(0, 4).map((prod) => {
              const inTrunk = trunkSkus.includes(prod.sku);
              return (
                <div
                  key={prod.id}
                  className="rounded-2xl border border-slate-200 bg-[#FAFAFA] hover:border-[#0055B8] p-4 flex flex-col justify-between gap-3 transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => onInspectProduct(prod)}
                    className="glove-photo-frame h-36 rounded-xl bg-white flex items-center justify-center p-2 cursor-pointer overflow-hidden"
                  >
                    <img
                      src={prod.image}
                      alt={prod.name}
                      loading="lazy"
                      className="max-h-32 w-auto object-contain"
                    />
                  </button>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-mono font-bold text-[#0055B8]">{prod.sku}</span>
                      {prod.en388 && (
                        <span className="text-[10px] font-mono font-bold text-slate-500">
                          {prod.en388}
                        </span>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => onInspectProduct(prod)}
                      className="text-sm font-extrabold text-[#111315] hover:text-[#0055B8] text-left cursor-pointer"
                    >
                      {prod.name}
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleTrunk(prod.sku)}
                    className={`w-full py-2 rounded-full text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                      inTrunk
                        ? 'bg-[#84BD00] text-[#111315]'
                        : 'bg-[#111315] hover:bg-[#0055B8] text-white'
                    }`}
                  >
                    {inTrunk ? (
                      <>
                        <Check className="w-3.5 h-3.5" /> Selected
                      </>
                    ) : (
                      <>
                        <PackagePlus className="w-3.5 h-3.5" /> Add Sample
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. SINGLE COMPACT STANDARDS DECODER BANNER */}
      <section className="w-full bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#0055B8]">
                Compliance Standards
              </span>
              <h2 className="text-2xl font-extrabold text-[#111315] mt-1">
                Safety Ratings Decoded
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {STANDARDS_TABS.map((s) => (
                <button
                  key={s.code}
                  type="button"
                  onClick={() => setActiveStd(s)}
                  className={`px-4 py-2 rounded-full text-xs font-mono font-bold border transition-colors cursor-pointer ${
                    activeStd.code === s.code
                      ? 'bg-[#111315] text-white border-[#111315]'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-[#0055B8]'
                  }`}
                >
                  {s.code}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-white border border-slate-200/80 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-2xl">
              <div className="text-xs font-mono font-bold text-[#0055B8]">{activeStd.code}</div>
              <h3 className="text-xl font-extrabold text-[#111315]">{activeStd.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{activeStd.desc}</p>
            </div>
            <button
              type="button"
              onClick={() => onOpenTrunk()}
              className="px-6 py-3 rounded-full bg-[#111315] hover:bg-[#0055B8] text-white text-xs sm:text-sm font-extrabold inline-flex items-center gap-2 transition-colors cursor-pointer shrink-0 self-start md:self-auto"
            >
              Book Plant Walkthrough
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
