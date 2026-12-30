import { ArrowRight, Award, Building2, CheckCircle2, FileDown, Globe2, Handshake, Layers, ShieldCheck } from 'lucide-react';
import { FourWeekTrialSection } from '../components/FourWeekTrialSection';

interface AboutPageProps {
  onOpenTrunk: (territory?: string) => void;
  onNavigate: (page: 'home' | 'about' | 'applications' | 'products' | 'blogs') => void;
}

const MILESTONES = [
  { year: '1954', title: 'Founded in Himeji, Japan', desc: 'SHOWA Glove Co. established with a singular mission: engineering hand protection that balances safety, comfort, and productivity.' },
  { year: '1954+', title: 'World’s First Flexible PVC Glove', desc: 'Pioneered the original flexible PVC-coated industrial glove, setting the foundation for liquid and chemical hand protection.' },
  { year: '1970s', title: 'First PU Palm-Fit Precision Glove', desc: 'Invented breathable polyurethane palm-coated knit gloves, transforming automotive and electronics assembly ergonomics.' },
  { year: '1991', title: 'First 100% Nitrile Disposable Glove', desc: 'Introduced the world’s first latex-free 100% nitrile single-use glove, eliminating natural-rubber allergy risks across labs and plants.' },
  { year: '2012', title: 'Eco Best Technology® (EBT)', desc: 'Engineered the world’s first biodegradable single-use nitrile glove—verified to 82% biodegradation in 386 days (ASTM D5511).' },
  { year: 'India', title: 'Official India Partnership: Glide Brands', desc: 'Scaling SHOWA’s Japanese engineering across India’s manufacturing corridors with dedicated local stock, plant audits, and dealer enablement.' },
];

const TECH_PILLARS = [
  {
    name: 'DURACoil®',
    tag: 'Cut Protection',
    desc: 'Multifilament polyester wrapped tightly around an engineered HPPE core—delivering high EN 388 / ANSI cut defense without skin-irritating fiberglass feel.',
  },
  {
    name: 'Hagane Coil™ (S-TEX®)',
    tag: 'Extreme Cut',
    desc: 'Japanese stainless-steel coil yarn architecture achieving Cut Level D–E (ANSI A4–A5) in flexible, ergonomic knitted liners.',
  },
  {
    name: 'TEMRES®',
    tag: 'Waterproof + Breathable',
    desc: 'Micro-porous polyurethane membrane that blocks liquid water droplets out while letting internal sweat vapor escape continuously.',
  },
  {
    name: 'Eco Best Technology®',
    tag: 'Biodegradable Nitrile',
    desc: 'Organic additive enabling single-use nitrile gloves to biodegrade in active landfills while preserving full shelf life and EN ISO 374 performance.',
  },
];

export function AboutPage({ onOpenTrunk, onNavigate }: AboutPageProps) {
  return (
    <div className="space-y-4">
      {/* Hero Banner Bento */}
      <section className="px-3 sm:px-6 pt-4 sm:pt-6 pb-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-7 rounded-[28px] bg-[#0B111E] text-white p-6 sm:p-10 shadow-bento flex flex-col justify-between gap-6 border border-slate-800">
            <div className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-[#84BD00]">
                About SHOWA® India · Glide Brands
              </p>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                70+ Years of Vertically Integrated Japanese Hand Protection—Now Scaling Across India
              </h1>
              <p className="text-sm text-slate-300 leading-relaxed max-w-2xl">
                Unlike trading brands that re-label third-party factories, SHOWA Group designs and manufactures its own yarns, polymers, coatings, anatomical hand formers, and dipping machinery in-house. In India, Glide Brands serves as SHOWA’s authorized B2B growth and distribution partner—equipping regional dealers and major manufacturing enterprises.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenTrunk()}
                className="px-5 py-3 rounded-full bg-[#0066FF] hover:bg-[#0052D4] text-white text-xs sm:text-sm font-extrabold inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                Partner With Glide Brands
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('products')}
                className="px-5 py-3 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
              >
                Explore Products
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 gap-4">
            <div className="rounded-[28px] bg-white border border-slate-200/80 p-6 shadow-bento space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0066FF]">
                <Globe2 className="w-4 h-4" />
                SHOWA Group · Himeji, Japan
              </div>
              <h2 className="text-xl font-extrabold text-[#0B111E]">Total Vertical Integration</h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Every stage—from yarn spinning and polymer formulation to ergonomic dipping and lab certification—stays under SHOWA’s direct engineering control, ensuring zero batch-to-batch inconsistency.
              </p>
              <div className="grid grid-cols-3 gap-2 pt-2 text-center">
                <div className="rounded-2xl bg-slate-50 border border-slate-200/70 p-3">
                  <div className="text-lg font-extrabold text-[#0B111E]">1954</div>
                  <div className="text-[11px] text-slate-500">Founded</div>
                </div>
                <div className="rounded-2xl bg-slate-50 border border-slate-200/70 p-3">
                  <div className="text-lg font-extrabold text-[#0066FF]">100%</div>
                  <div className="text-[11px] text-slate-500">In-House R&amp;D</div>
                </div>
                <div className="rounded-2xl bg-slate-50 border border-slate-200/70 p-3">
                  <div className="text-lg font-extrabold text-[#0EA674]">EN / ISO</div>
                  <div className="text-[11px] text-slate-500">Certified</div>
                </div>
              </div>
            </div>

            <div className="rounded-[28px] bg-gradient-to-br from-[#0066FF] to-[#0044B8] text-white p-6 shadow-bento space-y-2.5">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-100">
                <Building2 className="w-4 h-4" />
                Glide Brands · Mumbai, India
              </div>
              <h2 className="text-lg font-extrabold">Dedicated India Market Accelerator</h2>
              <p className="text-xs text-blue-100 leading-relaxed">
                Glide Brands manages India warehousing, regional distributor onboarding, joint shop-floor trials, and compliance documentation for global B2B industrial leaders.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Patented Technologies */}
      <section className="px-3 sm:px-6 py-6">
        <div className="max-w-7xl mx-auto space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0066FF]">
                <Layers className="w-3.5 h-3.5" />
                Proprietary Material Science
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B111E] mt-1">
                Four Technologies That Set SHOWA® Apart
              </h2>
            </div>
            <a
              href="./docs/SHOWA-Official-Catalogue.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0066FF] hover:underline"
            >
              <FileDown className="w-4 h-4" />
              Download 112-Page Technical Catalogue (PDF)
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {TECH_PILLARS.map((tech) => (
              <div
                key={tech.name}
                className="rounded-[26px] bg-white border border-slate-200/80 p-5 shadow-bento space-y-2.5"
              >
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-blue-50 text-[#0066FF] text-[11px] font-bold">
                  {tech.tag}
                </span>
                <h3 className="text-lg font-extrabold text-[#0B111E]">{tech.name}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{tech.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Innovation Timeline */}
      <section className="px-3 sm:px-6 py-6">
        <div className="max-w-7xl mx-auto rounded-[28px] bg-white border border-slate-200/80 p-6 sm:p-8 shadow-bento space-y-5">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0066FF]">
              <Award className="w-3.5 h-3.5" />
              Industry Firsts
            </span>
            <h2 className="text-2xl font-extrabold text-[#0B111E] mt-1">
              Milestones in Hand-Protection Engineering
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {MILESTONES.map((m) => (
              <div
                key={m.year + m.title}
                className="rounded-2xl bg-slate-50 border border-slate-200/70 p-4 space-y-1.5"
              >
                <div className="text-xs font-mono font-extrabold text-[#0066FF]">{m.year}</div>
                <div className="text-sm font-extrabold text-[#0B111E]">{m.title}</div>
                <p className="text-xs text-slate-600 leading-relaxed">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Distributors Partner With Us */}
      <section className="px-3 sm:px-6 py-4">
        <div className="max-w-7xl mx-auto rounded-[28px] bg-gradient-to-br from-[#EEF6FF] to-white border border-blue-200/70 p-6 sm:p-8 shadow-bento grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0066FF]">
              <Handshake className="w-4 h-4" />
              Authorized Distributor Enablement
            </span>
            <h2 className="text-2xl font-extrabold text-[#0B111E]">
              Built to Help Indian PPE &amp; MRO Dealers Win Enterprise Accounts
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-slate-700 pt-1">
              {[
                'Protected regional territory allocation across key industrial hubs',
                'Physical sample kits for live shop-floor demonstrations',
                'Joint factory hazard assessments with Glide Brands specialists',
                'Full EN 388, EN ISO 374, EN 511 & EN 16350 compliance dossiers',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0EA674] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3">
            <button
              type="button"
              onClick={() => onOpenTrunk()}
              className="w-full py-3.5 px-5 rounded-full bg-[#0066FF] hover:bg-[#0052D4] text-white text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow cursor-pointer transition-colors"
            >
              <ShieldCheck className="w-4 h-4" />
              Apply for Authorized Dealership
            </button>
            <button
              type="button"
              onClick={() => onNavigate('applications')}
              className="w-full py-3 px-5 rounded-full bg-white border border-slate-200 hover:border-[#0066FF] text-slate-800 text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              Explore Industrial Applications
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      <FourWeekTrialSection onOpenTrunk={onOpenTrunk} />
    </div>
  );
}
