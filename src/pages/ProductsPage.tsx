import { ArrowRight, CheckCircle2, FileDown, ShieldCheck } from 'lucide-react';
import { CATEGORIES, SHOWA_PRODUCTS, type CategoryId } from '../data/products';

interface ProductsPageProps {
  activeCategory: CategoryId;
  onSelectCategory: (cat: CategoryId) => void;
  onOpenTrunk: (territory?: string) => void;
  onGoApplications: () => void;
}

const CATEGORY_SPECS: Record<
  Exclude<CategoryId, 'all'>,
  {
    tagline: string;
    standards: string[];
    industries: string[];
    highlights: string[];
    heroImage: string;
  }
> = {
  duracoil: {
    tagline: 'Engineered HPPE multifilament yarn coiled around a cut-resistant core for soft, all-day sheet-metal and assembly defense.',
    standards: ['EN 388:2016 Cut C', 'ANSI A3', 'Level 4 Abrasion'],
    industries: ['Automotive & EV', 'Engineering', 'Glass', 'Oil & Gas'],
    highlights: ['Zero fiberglass itch', 'Microporous nitrile, PU & rough latex palms', 'Launderable & reusable'],
    heroImage: './images/products/p57_386.png',
  },
  stex: {
    tagline: 'Proprietary Japanese Hagane Coil™ stainless-steel liner technology built for severe oily stamping, metal fabrication, and glazing.',
    standards: ['EN 388:2016 Cut D–E', 'ANSI A4–A5', 'EN 407 Contact Heat'],
    industries: ['Metal Stamping', 'Steel & Foundry', 'Automotive OEM', 'Glass'],
    highlights: ['Double-dipped liquid-proof nitrile options', 'Extended 310 mm safety-cuff variants', 'DuPont™ Kevlar® hybrid available'],
    heroImage: './images/products/p61_377.png',
  },
  'hppe-xc': {
    tagline: 'Next-generation 13- to 18-gauge precision cut gloves featuring touchscreen compatibility, silicone-free finishes, and ultra-high dexterity.',
    standards: ['EN 388:2016 Cut B–E', 'ANSI A2–A5', 'OEKO-TEX® 100'],
    industries: ['EV Battery Assembly', 'Electronics & HMI', 'Precision Assembly', 'Aerospace'],
    highlights: ['18-gauge second-skin sensitivity', 'Touchscreen & silicone-free variants', 'S-shape oil-channeling grip'],
    heroImage: './images/products/p56_546.png',
  },
  ebt: {
    tagline: 'World’s first Eco Best Technology® biodegradable single-use nitrile gloves—achieving 82% biodegradation in 386 days in active landfills.',
    standards: ['ASTM D5511 Biodegradable', 'EN ISO 374-1 Type B/C', 'EN ISO 374-5 Virus'],
    industries: ['Pharma & Biotech', 'Food Processing', 'Labs & QA', 'Paint Booths'],
    highlights: ['100% latex-free & powder-free', '240 mm & 300 mm extended cuffs', 'Antistatic 6-mil options available'],
    heroImage: './images/products/p102_6110PF.png',
  },
  chemical: {
    tagline: 'Liquid-tight nitrile, Japanese flexible PVC, and chlorinated latex barriers tested against industrial acids, caustics, and solvents.',
    standards: ['EN ISO 374-1 Type A/B', 'EN ISO 374-5', 'Food Safe Options'],
    industries: ['Chemical & Petrochem', 'Pharma API', 'Agrochemicals', 'Industrial Washdown'],
    highlights: ['Double-dipped seamless knit comfort', 'Rough textured wet-drum grip', '300–320 mm forearm protection'],
    heroImage: './images/products/p69_720R.png',
  },
  'thermal-waterproof': {
    tagline: 'TEMRES® micro-porous breathable waterproof membranes and insulated thermal shells engineered for sub-zero cold chains and humid wet floors.',
    standards: ['EN 511 Cold Protection', '100% Liquid-Proof', 'Breathable Membrane'],
    industries: ['Cold-Chain Logistics', 'Seafood & Frozen Food', 'Pharma Cold Storage', 'Ports & Infra'],
    highlights: ['Blocks liquid out while venting hand sweat', 'Stays flexible in sub-zero temperatures', 'High-visibility insulated options'],
    heroImage: './images/products/p88_282.png',
  },
  'precision-esd': {
    tagline: 'Oil-shield foam nitrile, iconic rough latex grip, carbon-yarn ESD, and ISO Class 6 cleanroom gloves for high-throughput industrial lines.',
    standards: ['EN 16350:2014 ESD', 'ISO Class 6 Cleanroom', 'EN 388 Level 4 Abrasion'],
    industries: ['Electronics EMS', 'Automotive Powertrain', 'Semiconductors', 'MRO & Logistics'],
    highlights: ['Static-dissipative carbon & microfiber yarns', 'Fingertip & palm PU precision dips', 'Full-dip oil-lock foam nitrile'],
    heroImage: './images/products/p27_377.png',
  },
};

export function ProductsPage({
  activeCategory,
  onSelectCategory,
  onOpenTrunk,
  onGoApplications,
}: ProductsPageProps) {
  const visibleCategories = CATEGORIES.filter(
    (c): c is { id: Exclude<CategoryId, 'all'>; label: string; shortLabel: string; accent: string } =>
      c.id !== 'all' && (activeCategory === 'all' || c.id === activeCategory)
  );

  return (
    <section className="px-3 sm:px-6 pt-4 sm:pt-6 pb-12">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Clean Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0066FF]">
              <ShieldCheck className="w-3.5 h-3.5" />
              SHOWA® Protection Architecture
            </span>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0B111E] mt-1">
              Industrial Hand Protection Categories
            </h1>
            <p className="text-sm text-slate-600 mt-1 max-w-2xl">
              Explore SHOWA’s seven specialized hand-protection families available through Glide Brands India. Request our trade portfolio, custom sample evaluation kit, or full technical datasheet catalogue.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <a
              href="./docs/SHOWA-Official-Catalogue.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-full bg-white border border-slate-200 hover:border-[#0066FF] text-xs font-bold text-slate-800 inline-flex items-center gap-1.5 shadow-sm transition-colors"
            >
              <FileDown className="w-4 h-4 text-[#0066FF]" />
              Full Catalogue PDF
            </a>
            <button
              type="button"
              onClick={() => onOpenTrunk()}
              className="px-4 py-2.5 rounded-full bg-[#0066FF] hover:bg-[#0052D4] text-white text-xs font-extrabold inline-flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer"
            >
              Request Trade Price List &amp; Samples
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1" role="tablist" aria-label="Protection categories">
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectCategory(cat.id)}
                className={`px-3.5 py-2 rounded-full text-xs font-bold border transition-all shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#0B111E] text-white border-[#0B111E] shadow-sm'
                    : 'bg-white text-slate-700 border-slate-200/80 hover:border-[#0066FF]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Protection Families Bento Grid (Individual SKU product cards removed per request) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {visibleCategories.map((cat) => {
            const meta = CATEGORY_SPECS[cat.id];
            const modelCount = SHOWA_PRODUCTS.filter((p) => p.category === cat.id).length;
            return (
              <article
                key={cat.id}
                className="rounded-[28px] bg-white border border-slate-200/80 hover:border-[#0066FF]/60 p-6 shadow-bento flex flex-col justify-between gap-5 transition-all"
              >
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                  <div className="sm:col-span-4 glove-photo-frame h-44 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center p-3 overflow-hidden">
                    <img
                      src={meta.heroImage}
                      alt={cat.label}
                      loading="lazy"
                      className="max-h-40 w-auto object-contain"
                    />
                  </div>
                  <div className="sm:col-span-8 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="px-2.5 py-0.5 rounded-full text-[11px] font-bold text-white"
                        style={{ backgroundColor: cat.accent }}
                      >
                        {cat.shortLabel}
                      </span>
                      <span className="text-[11px] font-mono font-bold text-slate-400">
                        {modelCount} Certified Models
                      </span>
                    </div>
                    <h2 className="text-xl font-extrabold text-[#0B111E]">{cat.label}</h2>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{meta.tagline}</p>
                    <div className="flex flex-wrap gap-1.5 pt-0.5">
                      {meta.standards.map((s) => (
                        <span
                          key={s}
                          className="px-2 py-0.5 rounded-md bg-slate-900 text-white font-mono text-[10px] font-bold"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-3 pt-3 border-t border-slate-100">
                  <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs text-slate-700">
                    {meta.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#0EA674] shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                    <div className="flex flex-wrap gap-1.5">
                      {meta.industries.map((ind) => (
                        <span
                          key={ind}
                          className="px-2.5 py-0.5 rounded-full bg-blue-50 text-[#0066FF] text-[11px] font-semibold"
                        >
                          {ind}
                        </span>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenTrunk()}
                      className="text-xs font-extrabold text-[#0066FF] hover:text-[#0052D4] inline-flex items-center gap-1 cursor-pointer shrink-0"
                    >
                      Request Lineup Sheet <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom CTA Strip */}
        <div className="rounded-[28px] bg-[#0B111E] text-white p-6 sm:p-8 shadow-bento flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-lg sm:text-xl font-extrabold">
              Need Specific SKU Recommendations for a Plant Hazard?
            </h2>
            <p className="text-xs sm:text-sm text-slate-300">
              Use our interactive 5-zone industrial walkthrough or connect directly with Glide Brands for technical sizing and dealer pricing.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onGoApplications}
              className="px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-bold text-white cursor-pointer transition-colors"
            >
              View Applications
            </button>
            <button
              type="button"
              onClick={() => onOpenTrunk()}
              className="px-5 py-2.5 rounded-full bg-[#0066FF] hover:bg-[#0052D4] text-xs font-extrabold text-white inline-flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              Request Trade Portfolio
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
