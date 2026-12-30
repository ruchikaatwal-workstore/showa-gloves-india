import { ArrowRight, FileDown } from 'lucide-react';
import { CATEGORIES, type CategoryId } from '../data/products';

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
    heroImage: string;
  }
> = {
  duracoil: {
    tagline: 'Engineered HPPE multifilament yarn coiled around a cut-resistant core for soft, all-day protection.',
    standards: ['EN 388 Cut C', 'ANSI A3', 'Level 4 Abrasion'],
    heroImage: './images/products/p57_386.png',
  },
  stex: {
    tagline: 'Hagane Coil™ stainless-steel liner architecture built for heavy oily stamping, steel, and glazing.',
    standards: ['EN 388 Cut D–E', 'ANSI A4–A5', 'EN 407 Heat'],
    heroImage: './images/products/p61_377.png',
  },
  'hppe-xc': {
    tagline: 'Ultra-thin 18-gauge precision cut gloves with touchscreen compatibility and silicone-free finishes.',
    standards: ['EN 388 Cut B–E', 'ANSI A2–A5', 'OEKO-TEX® 100'],
    heroImage: './images/products/p56_546.png',
  },
  ebt: {
    tagline: 'Eco Best Technology® biodegradable single-use nitrile—82% biodegraded in 386 days (ASTM D5511).',
    standards: ['ASTM D5511', 'EN ISO 374 Type B/C', 'Virus Safe'],
    heroImage: './images/products/p102_6110PF.png',
  },
  chemical: {
    tagline: 'Double-dipped nitrile, flexible Japanese PVC, and latex barriers for acids, caustics, and solvents.',
    standards: ['EN ISO 374 Type A', 'Liquid-Tight', '300–320 mm Cuff'],
    heroImage: './images/products/p69_720R.png',
  },
  'thermal-waterproof': {
    tagline: 'TEMRES® micro-porous breathable waterproof membranes and insulated liners for cold chains and wet floors.',
    standards: ['EN 511 Cold', '100% Liquid-Proof', 'Breathable'],
    heroImage: './images/products/p88_282.png',
  },
  'precision-esd': {
    tagline: 'Oil-shield foam nitrile, carbon-yarn ESD, and ISO Class 6 cleanroom gloves for precision lines.',
    standards: ['EN 16350 ESD', 'ISO Class 6', 'EN 388 Level 4'],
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
    <div className="space-y-0">
      {/* 1. FULL-WIDTH LANDING BANNER FIRST */}
      <section className="relative w-full min-h-[380px] sm:min-h-[440px] bg-[#111315] text-white overflow-hidden flex items-end">
        <img
          src="./images/station-chemical.jpg"
          alt="SHOWA industrial hand protection portfolio"
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111315] via-[#111315]/55 to-transparent" />
        <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 py-12 sm:py-14 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#84BD00]">
            SHOWA® Protection Portfolio
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight max-w-2xl leading-[1.1]">
            Seven Specialized Hand-Protection Families.
          </h1>
          <p className="text-sm sm:text-base text-slate-200 max-w-xl">
            Request our complete trade portfolio, physical evaluation sample kit, or official 112-page technical datasheet catalogue.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => onOpenTrunk()}
              className="px-6 py-3 rounded-full bg-[#84BD00] hover:bg-[#74A700] text-[#111315] text-xs sm:text-sm font-extrabold inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              Request Trade Portfolio
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href="./docs/SHOWA-Official-Catalogue.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors"
            >
              <FileDown className="w-4 h-4 text-[#84BD00]" />
              Download Catalogue PDF
            </a>
          </div>
        </div>
      </section>

      {/* 2. FILTER BAR + SINGLE FULL-WIDTH CATEGORY BANNERS (Zero Double Boxes) */}
      <section className="w-full bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-6">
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
                  className={`px-4 py-2 rounded-full text-xs font-bold border transition-colors shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#111315] text-white border-[#111315]'
                      : 'bg-[#FAFAFA] text-slate-700 border-slate-200 hover:border-[#0055B8]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="space-y-4">
            {visibleCategories.map((cat) => {
              const meta = CATEGORY_SPECS[cat.id];
              return (
                <article
                  key={cat.id}
                  className="rounded-3xl bg-[#FAFAFA] border border-slate-200/80 hover:border-[#0055B8] p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center transition-colors"
                >
                  <div className="md:col-span-3 glove-photo-frame h-44 rounded-2xl bg-white flex items-center justify-center p-3 overflow-hidden">
                    <img
                      src={meta.heroImage}
                      alt={cat.label}
                      loading="lazy"
                      className="max-h-40 w-auto object-contain"
                    />
                  </div>
                  <div className="md:col-span-6 space-y-2.5">
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#111315] text-[#84BD00] text-[11px] font-bold">
                      {cat.shortLabel}
                    </span>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-[#111315]">{cat.label}</h2>
                    <p className="text-sm text-slate-600 leading-relaxed">{meta.tagline}</p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {meta.standards.map((s) => (
                        <span
                          key={s}
                          className="px-2.5 py-1 rounded-md bg-white border border-slate-200 font-mono text-[11px] font-bold text-slate-700"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="md:col-span-3 flex flex-col gap-2.5">
                    <button
                      type="button"
                      onClick={() => onOpenTrunk()}
                      className="w-full py-2.5 px-4 rounded-full bg-[#111315] hover:bg-[#0055B8] text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      Request Lineup Sheet
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={onGoApplications}
                      className="w-full py-2.5 px-4 rounded-full bg-white border border-slate-200 hover:border-slate-400 text-slate-700 text-xs font-bold transition-colors cursor-pointer"
                    >
                      See Applications
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
