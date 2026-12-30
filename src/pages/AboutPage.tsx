import { useState } from 'react';
import { ArrowRight, Award, FileDown } from 'lucide-react';

interface AboutPageProps {
  onOpenTrunk: (territory?: string) => void;
  onNavigate: (page: 'home' | 'about' | 'applications' | 'products' | 'blogs') => void;
}

const TECH_TABS = [
  {
    id: 'duracoil',
    name: 'DURACoil®',
    headline: 'High Cut Defense Without Fiberglass Itch',
    summary: 'Multifilament polyester coiled around an engineered HPPE core delivers EN 388 Cut C / ANSI A3 protection with soft, all-day flexibility.',
    image: './images/products/p57_386.png',
  },
  {
    id: 'hagane',
    name: 'Hagane Coil™',
    headline: 'Japanese Stainless-Steel Cut Architecture',
    summary: 'S-TEX® liners integrate stainless steel with seamless knitting for Cut Level D–E performance in oily stamping and glazing.',
    image: './images/products/p61_377.png',
  },
  {
    id: 'temres',
    name: 'TEMRES®',
    headline: 'Waterproof Barrier. Breathable Comfort.',
    summary: 'Micro-porous polyurethane blocks external liquids completely while continuously venting hand sweat vapor.',
    image: './images/products/p88_282.png',
  },
  {
    id: 'ebt',
    name: 'EBT®',
    headline: 'World’s First Biodegradable Nitrile',
    summary: 'Eco Best Technology® achieves 82% biodegradation in 386 days in active landfills (ASTM D5511) with full shelf life.',
    image: './images/products/p102_6110PF.png',
  },
];

const MILESTONES = [
  { year: '1954', label: 'Founded in Himeji, Japan' },
  { year: '1st', label: 'Flexible PVC Industrial Glove' },
  { year: '1st', label: 'Breathable PU Palm-Fit Glove' },
  { year: '1st', label: '100% Nitrile Disposable Glove' },
  { year: '1st', label: 'EBT® Biodegradable Nitrile' },
  { year: 'India', label: 'Authorized Partner: Glide Brands' },
];

const TRIAL_STEPS = [
  { num: '01', title: 'Hazard Audit', desc: 'Joint plant walkthrough across cut, chemical, oil, and ESD zones.' },
  { num: '02', title: 'Glove Matching', desc: 'Certified EN 388 / EN ISO 374 models paired to each station.' },
  { num: '03', title: '4-Week Wear Test', desc: 'Measure durability, worker comfort, and cost-per-shift on site.' },
  { num: '04', title: 'Annual Supply', desc: 'Convert proven savings into recurring distributor contracts.' },
];

export function AboutPage({ onOpenTrunk, onNavigate }: AboutPageProps) {
  const [activeTech, setActiveTech] = useState(TECH_TABS[0]);

  return (
    <div className="space-y-0">
      {/* 1. FULL-WIDTH LANDING BANNER FIRST */}
      <section className="relative w-full min-h-[420px] sm:min-h-[480px] bg-[#111315] text-white overflow-hidden flex items-end">
        <img
          src="./images/hero-assembly.jpg"
          alt="SHOWA Japanese hand protection engineering"
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111315] via-[#111315]/55 to-transparent" />
        <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#84BD00]">
            About SHOWA® · Glide Brands India
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight max-w-3xl leading-[1.1]">
            Vertically Integrated Japanese Craftsmanship Since 1954.
          </h1>
          <p className="text-sm sm:text-base text-slate-200 max-w-2xl">
            SHOWA engineers its own yarns, polymers, coatings, and dipping machinery in-house—brought across India with dedicated technical support by Glide Brands.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => onOpenTrunk()}
              className="px-6 py-3 rounded-full bg-[#84BD00] hover:bg-[#74A700] text-[#111315] text-xs sm:text-sm font-extrabold inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              Become an Authorized Partner
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('products')}
              className="px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
            >
              Explore Products
            </button>
          </div>
        </div>
      </section>

      {/* 2. CLEAN METRICS & MILESTONES STRIP (Single White Banner) */}
      <section className="w-full bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#111315]">
              70+ Years of Industry Firsts
            </h2>
            <span className="text-xs font-semibold text-slate-500">Himeji, Japan → Pan-India via Glide Brands</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {MILESTONES.map((m) => (
              <div
                key={m.year + m.label}
                className="rounded-2xl bg-[#FAFAFA] border border-slate-200/80 p-4 space-y-1"
              >
                <div className="text-lg font-mono font-extrabold text-[#0055B8]">{m.year}</div>
                <div className="text-xs font-bold text-[#111315] leading-snug">{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SINGLE INTERACTIVE TECHNOLOGY BANNER (Tabs instead of text-heavy boxes) */}
      <section className="w-full bg-[#FAFAFA] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#0055B8]">
                Material Innovation
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111315] mt-1">
                Core SHOWA® Technologies
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {TECH_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTech(tab)}
                  className={`px-4 py-2 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                    activeTech.id === tab.id
                      ? 'bg-[#111315] text-white border-[#111315]'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-[#0055B8]'
                  }`}
                >
                  {tab.name}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-white border border-slate-200/80 p-6 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-4 glove-photo-frame h-56 rounded-2xl bg-[#FAFAFA] flex items-center justify-center p-4">
              <img
                src={activeTech.image}
                alt={activeTech.name}
                className="max-h-48 w-auto object-contain"
              />
            </div>
            <div className="md:col-span-8 space-y-3">
              <span className="inline-block px-3 py-1 rounded-full bg-[#84BD00]/15 text-[#4A6B00] text-xs font-bold">
                {activeTech.name}
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#111315]">
                {activeTech.headline}
              </h3>
              <p className="text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
                {activeTech.summary}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SINGLE FULL-WIDTH SHOWA 4-WEEK TRIAL PROGRAM (4WTP) BANNER */}
      <section className="w-full bg-[#111315] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-16 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#84BD00]">
                <Award className="w-4 h-4" />
                Official SHOWA 4-Week Trial Program (4WTP)
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
                Close Industrial Accounts With Shop-Floor Data
              </h2>
              <p className="text-sm text-slate-300">
                Glide Brands backs every authorized Indian partner with structured 4-week plant evaluations proving lower cost-per-wear and higher safety compliance.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onOpenTrunk()}
                className="px-6 py-3 rounded-full bg-[#84BD00] hover:bg-[#74A700] text-[#111315] text-xs sm:text-sm font-extrabold inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                Apply as SHOWA India Partner
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="./docs/SHOWA-Official-Catalogue.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors"
              >
                <FileDown className="w-4 h-4 text-[#84BD00]" />
                Technical Catalogue (PDF)
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {TRIAL_STEPS.map((s) => (
              <div key={s.num} className="rounded-2xl bg-white/5 border border-white/10 p-5 space-y-1.5">
                <div className="text-xs font-mono font-bold text-[#84BD00]">STEP {s.num}</div>
                <div className="text-base font-extrabold text-white">{s.title}</div>
                <p className="text-xs text-slate-300 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
