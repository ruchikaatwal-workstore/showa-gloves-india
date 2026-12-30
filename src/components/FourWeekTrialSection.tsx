import { ArrowRight, Award, CheckCircle2, FileDown, Globe2, Handshake, Layers } from 'lucide-react';

interface FourWeekTrialSectionProps {
  onOpenTrunk: (territory?: string) => void;
}

export function FourWeekTrialSection({ onOpenTrunk }: FourWeekTrialSectionProps) {
  return (
    <section id="trial" className="px-3 sm:px-6 py-8 sm:py-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left 7-col Bento: SHOWA 4-Week Trial Program (from Official Catalogue p.112) */}
        <div className="lg:col-span-7 rounded-[28px] bg-[#0B111E] text-white p-6 sm:p-8 shadow-bento flex flex-col justify-between gap-6 border border-slate-800">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#84BD00]/15 border border-[#84BD00]/30 text-[#84BD00] text-xs font-bold uppercase tracking-wider">
              <Award className="w-3.5 h-3.5" />
              Official SHOWA 4-Week Trial Program (4WTP)
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Close Big Indian Factories With Data, Not Guesswork
            </h2>
            <p className="text-sm text-slate-300 max-w-2xl">
              Glide Brands backs every authorized Indian distributor with SHOWA’s structured 4-Week Trial Program—proving lower cost-per-wear, fewer injuries, and higher worker acceptance right on the factory floor.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            {[
              {
                step: '01 · Hazard Audit',
                title: 'Joint Plant Walkthrough',
                desc: 'Glide Brands specialists walk your customer’s plant with you to map cut, chemical, oil, and ESD zones.',
              },
              {
                step: '02 · SKU Selection',
                title: 'Certified Glove Matching',
                desc: 'Pair exact EN 388 / EN ISO 374 certified SHOWA® models from our India range for rapid plant-floor evaluation.',
              },
              {
                step: '03 · 4-Week Wear Test',
                title: 'Live Shop-Floor Proof',
                desc: 'Track glove longevity vs. legacy gloves—SHOWA DURACoil® and S-TEX® routinely outlast commodity pairs 3x.',
              },
              {
                step: '04 · Annual Contract',
                title: 'Recurring Distributor Revenue',
                desc: 'Convert plant trials into locked-in monthly replenishment supplied directly through your dealership.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-2xl bg-white/5 border border-white/10 p-4 space-y-1"
              >
                <div className="text-[11px] font-mono font-bold text-[#60A5FA]">{item.step}</div>
                <div className="text-sm font-bold text-white">{item.title}</div>
                <p className="text-xs text-slate-300 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenTrunk()}
              className="px-5 py-3 rounded-full bg-[#0066FF] hover:bg-[#0052D4] text-white text-xs sm:text-sm font-extrabold inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              Apply as Authorized SHOWA India Partner
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href="./docs/SHOWA-Official-Catalogue.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-3 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs font-bold inline-flex items-center gap-2 transition-colors"
            >
              <FileDown className="w-4 h-4 text-[#84BD00]" />
              Download 112-Page Technical Catalogue (PDF)
            </a>
          </div>
        </div>

        {/* Right 5-col Bento: Japanese Heritage + Glide Brands India Advantage */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="rounded-[28px] bg-white border border-slate-200/80 p-6 shadow-bento space-y-4 flex-1">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0066FF]">
                <Globe2 className="w-3.5 h-3.5" />
                Himeji, Japan · Est. 1954
              </span>
              <span className="text-xs font-mono font-bold text-slate-400">70+ YEARS</span>
            </div>
            <h3 className="text-xl font-extrabold text-[#0B111E]">
              100% Vertically Integrated Japanese Engineering
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Unlike trading brands that white-label third-party gloves, SHOWA engineers its own yarns, polymers, coatings, hand formers, and dipping machinery in-house—inventing the world’s first PVC glove, first PU palm-fit glove, and first biodegradable EBT® nitrile glove.
            </p>
            <ul className="space-y-2 text-xs text-slate-700 pt-1">
              {[
                'Zero batch-to-batch inconsistency across repeat plant orders',
                'Complete EN 388, EN ISO 374, EN 511 & EN 16350 compliance dossiers',
                'Dedicated India buffer inventory managed locally by Glide Brands',
              ].map((pt) => (
                <li key={pt} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0EA674] shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[28px] bg-gradient-to-br from-[#EEF6FF] to-white border border-blue-200/70 p-6 shadow-bento flex items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0066FF]">
                <Handshake className="w-4 h-4" />
                Glide Brands · Official India Partner
              </div>
              <div className="text-base font-extrabold text-[#0B111E]">
                Territory Allocation &amp; Dealer Margin Deck
              </div>
              <p className="text-xs text-slate-600">
                Ready for MRO suppliers, PPE distributors &amp; regional industrial houses across India.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenTrunk()}
              aria-label="Open Dealer Partnership Modal"
              className="w-11 h-11 rounded-full bg-[#0066FF] hover:bg-[#0052D4] text-white flex items-center justify-center shrink-0 shadow cursor-pointer transition-colors"
            >
              <Layers className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
