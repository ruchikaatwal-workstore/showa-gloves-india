import { ArrowRight, ShieldCheck } from 'lucide-react';
import { AssemblyWalkthrough } from '../components/AssemblyWalkthrough';
import type { ShowaProduct } from '../data/products';

interface ApplicationsPageProps {
  trunkSkus: string[];
  onToggleTrunk: (sku: string) => void;
  onInspectProduct: (product: ShowaProduct) => void;
  onOpenTrunk: (territory?: string) => void;
  onGoProducts: () => void;
}

const STANDARDS_GUIDE = [
  {
    code: 'EN 388:2016',
    title: 'Mechanical & Cut Protection',
    detail: 'Rates Abrasion (1–4), Blade Cut (1–5/X), Tear (1–4), Puncture (1–4), and ISO 13997 TDM Cut (A–F). Core standard for automotive, stamping, metal fabrication, and glass.',
  },
  {
    code: 'EN ISO 374-1 / 374-5',
    title: 'Chemical & Microorganism Shield',
    detail: 'Type A (6+ chemicals ≥ 30 min), Type B (3+ chemicals ≥ 30 min), Type C (1+ chemical ≥ 10 min), plus Virus protection for pharma, labs, and process plants.',
  },
  {
    code: 'EN 511',
    title: 'Thermal Cold Protection',
    detail: 'Measures convective cold, contact cold, and water permeability—essential for cold-chain logistics, seafood, and frozen food operations.',
  },
  {
    code: 'EN 16350:2014',
    title: 'Electrostatic Properties (ESD)',
    detail: 'Verifies vertical electrical resistance for electronics EMS, EV battery assembly, semiconductor cleanrooms, and ATEX flammable zones.',
  },
];

export function ApplicationsPage({
  trunkSkus,
  onToggleTrunk,
  onInspectProduct,
  onOpenTrunk,
  onGoProducts,
}: ApplicationsPageProps) {
  return (
    <div className="space-y-4">
      <AssemblyWalkthrough
        trunkSkus={trunkSkus}
        onToggleTrunk={onToggleTrunk}
        onInspectProduct={onInspectProduct}
        onGoProducts={onGoProducts}
      />

      {/* Safety Standards Quick Reference Bento */}
      <section className="px-3 sm:px-6 pb-10">
        <div className="max-w-7xl mx-auto rounded-[28px] bg-white border border-slate-200/80 p-6 sm:p-8 shadow-bento space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0066FF]">
                <ShieldCheck className="w-3.5 h-3.5" />
                Compliance Reference
              </span>
              <h2 className="text-2xl font-extrabold text-[#0B111E] mt-1">
                International Standards Decoded for Plant Audits
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={onGoProducts}
                className="px-4 py-2 rounded-full bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-800 cursor-pointer transition-colors"
              >
                Browse Products
              </button>
              <button
                type="button"
                onClick={() => onOpenTrunk()}
                className="px-4 py-2 rounded-full bg-[#0066FF] hover:bg-[#0052D4] text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                Book Plant Walkthrough
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {STANDARDS_GUIDE.map((std) => (
              <div
                key={std.code}
                className="rounded-2xl bg-slate-50 border border-slate-200/70 p-4 space-y-1.5"
              >
                <div className="text-xs font-mono font-extrabold text-[#0066FF]">{std.code}</div>
                <div className="text-sm font-extrabold text-[#0B111E]">{std.title}</div>
                <p className="text-xs text-slate-600 leading-relaxed">{std.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
