import { useState } from 'react';
import { ArrowRight, Check, Factory, MapPin, PackagePlus, ShieldAlert } from 'lucide-react';
import { SHOWA_PRODUCTS, type ShowaProduct } from '../data/products';
import { WALKTHROUGH_STATIONS } from '../data/walkthrough';

interface AssemblyWalkthroughProps {
  trunkSkus: string[];
  onToggleTrunk: (sku: string) => void;
  onInspectProduct: (product: ShowaProduct) => void;
  onGoProducts?: () => void;
}

export function AssemblyWalkthrough({
  trunkSkus,
  onToggleTrunk,
  onInspectProduct,
  onGoProducts,
}: AssemblyWalkthroughProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const station = WALKTHROUGH_STATIONS[activeIdx];
  const matchedProducts = station.recommendedSkus
    .map((sku) => SHOWA_PRODUCTS.find((p) => p.sku === sku))
    .filter((p): p is ShowaProduct => Boolean(p));

  const heroProd = SHOWA_PRODUCTS.find((p) => p.sku === station.heroSku) || matchedProducts[0];

  return (
    <section id="walkthrough" className="px-3 sm:px-6 py-8 sm:py-12">
      <div className="max-w-7xl mx-auto space-y-5">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0066FF]">
              <Factory className="w-3.5 h-3.5" />
              Industry Application Walkthrough
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B111E] mt-1">
              Match Every Workplace Hazard to the Right Glove
            </h2>
            <p className="text-sm text-slate-600 mt-1 max-w-2xl">
              Explore five core industrial environments and see the certified SHOWA® gloves engineered for each operation.
            </p>
          </div>
          <div className="text-xs font-mono font-bold text-slate-500">
            Zone {station.step} / 05 · {matchedProducts.length} Recommended Models
          </div>
        </div>

        {/* Horizontal Swipeable Station Story Pills (Thumb-first on Mobile) */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {WALKTHROUGH_STATIONS.map((st, idx) => (
            <button
              key={st.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`px-4 py-2.5 rounded-2xl text-left border transition-all shrink-0 cursor-pointer ${
                idx === activeIdx
                  ? 'bg-[#0B111E] text-white border-[#0B111E] shadow-bento'
                  : 'bg-white text-slate-700 border-slate-200/80 hover:border-[#0066FF]'
              }`}
            >
              <div className="text-[11px] font-mono opacity-75">ZONE {st.step}</div>
              <div className="text-xs sm:text-sm font-bold">{st.title}</div>
            </button>
          ))}
        </div>

        {/* Main Walkthrough Split Bento */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          {/* Interactive Visual Scene with Hotspots */}
          <div className="lg:col-span-7 relative rounded-[28px] overflow-hidden bg-[#0B111E] text-white min-h-[340px] sm:min-h-[420px] flex flex-col justify-between shadow-bento">
            <img
              src={station.image}
              alt={`${station.title} — SHOWA hand protection zone`}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover"
              width={1280}
              height={720}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B111E]/95 via-[#0B111E]/35 to-[#0B111E]/30" />

            <div className="relative z-10 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-xs font-bold">
                <MapPin className="w-3.5 h-3.5 text-[#84BD00]" />
                {station.locationLabel}
              </span>
              <span className="px-3 py-1 rounded-full bg-[#0066FF] text-white text-xs font-bold">
                {station.sector}
              </span>
            </div>

            {/* Primary Glowing Hotspot */}
            <button
              type="button"
              onClick={() => onInspectProduct(heroProd)}
              style={{ left: `${station.hotspotPos.x}%`, top: `${station.hotspotPos.y}%` }}
              className="pulse-hotspot absolute z-20 -translate-x-1/2 -translate-y-1/2 px-3.5 py-1.5 rounded-full bg-[#0066FF] text-white border border-white/50 text-xs font-extrabold shadow-xl cursor-pointer"
            >
              Hero Match: {heroProd.sku} →
            </button>

            {/* Secondary Telemetry Tag */}
            <div
              style={{ left: `${station.secondaryHotspot.x}%`, top: `${station.secondaryHotspot.y}%` }}
              className="hidden sm:inline-flex absolute z-10 -translate-x-1/2 -translate-y-1/2 px-2.5 py-1 rounded-lg bg-black/65 backdrop-blur-md border border-white/20 text-[11px] font-mono text-emerald-300"
            >
              {station.secondaryHotspot.label}
            </div>

            <div className="relative z-10 p-4 sm:p-6 space-y-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300">
                <ShieldAlert className="w-4 h-4 shrink-0" />
                Workplace Hazard Profile
              </div>
              <p className="text-sm sm:text-base font-semibold text-white">{station.hazardSummary}</p>
              <p className="text-xs text-slate-300">
                <strong className="text-[#84BD00]">Dealer Pitch:</strong> {station.dealerPitch}
              </p>
            </div>
          </div>

          {/* Right Panel: In-Stock SHOWA Gloves Matched to This Factory Zone */}
          <div className="lg:col-span-5 rounded-[28px] bg-white border border-slate-200/80 p-5 shadow-bento flex flex-col justify-between gap-4">
            <div className="space-y-1">
              <div className="text-xs font-bold uppercase tracking-wider text-[#0066FF]">
                Zone {station.step} Recommendations
              </div>
              <h3 className="text-lg font-extrabold text-[#0B111E]">
                Certified SHOWA® Models
              </h3>
            </div>

            <div className="space-y-2.5 flex-1">
              {matchedProducts.slice(0, 5).map((prod) => {
                const inTrunk = trunkSkus.includes(prod.sku);
                return (
                  <div
                    key={prod.id}
                    className="flex items-center gap-3 p-2.5 rounded-2xl border border-slate-200/80 bg-slate-50/70 hover:border-[#0066FF] transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => onInspectProduct(prod)}
                      className="glove-photo-frame w-14 h-14 rounded-xl bg-white border border-slate-100 flex items-center justify-center shrink-0 overflow-hidden cursor-pointer"
                    >
                      <img
                        src={prod.image}
                        alt={prod.name}
                        loading="lazy"
                        className="w-12 h-12 object-contain"
                        width={48}
                        height={48}
                      />
                    </button>

                    <div className="min-w-0 flex-1 overflow-hidden">
                      <button
                        type="button"
                        onClick={() => onInspectProduct(prod)}
                        className="w-full min-w-0 block text-left group cursor-pointer"
                      >
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-mono font-bold text-[#0066FF]">{prod.sku}</span>
                          {prod.en388 && (
                            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-200/70 text-slate-700 font-semibold">
                              {prod.en388}
                            </span>
                          )}
                        </div>
                        <div className="text-xs font-bold text-[#0B111E] group-hover:text-[#0066FF] truncate">
                          {prod.name}
                        </div>
                        <div className="text-[11px] text-slate-500 truncate">{prod.coating}</div>
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleTrunk(prod.sku)}
                      aria-label={inTrunk ? `Remove ${prod.sku} from Demo Trunk` : `Add ${prod.sku} to Demo Trunk`}
                      className={`p-2 rounded-xl text-xs font-bold transition-colors shrink-0 cursor-pointer ${
                        inTrunk
                          ? 'bg-[#0EA674] text-white'
                          : 'bg-white border border-slate-200 text-slate-700 hover:border-[#0066FF] hover:text-[#0066FF]'
                      }`}
                    >
                      {inTrunk ? <Check className="w-4 h-4" /> : <PackagePlus className="w-4 h-4" />}
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setActiveIdx((activeIdx + 1) % WALKTHROUGH_STATIONS.length)}
                className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0066FF] hover:text-[#0052D4] cursor-pointer"
              >
                Next Factory Zone ({WALKTHROUGH_STATIONS[(activeIdx + 1) % WALKTHROUGH_STATIONS.length].step})
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              {onGoProducts ? (
                <button
                  type="button"
                  onClick={onGoProducts}
                  className="text-xs font-bold text-slate-500 hover:text-slate-900 cursor-pointer"
                >
                  Browse Full Range
                </button>
              ) : (
                <a href="#/products" className="text-xs font-bold text-slate-500 hover:text-slate-900">
                  Browse Full Range
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
