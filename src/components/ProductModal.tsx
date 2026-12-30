import { useEffect, useId, useRef } from 'react';
import { Check, CheckCircle2, FileDown, PackagePlus, ShieldCheck, X } from 'lucide-react';
import type { ShowaProduct } from '../data/products';

interface ProductModalProps {
  product: ShowaProduct | null;
  inTrunk: boolean;
  onToggleTrunk: (sku: string) => void;
  onClose: () => void;
}

export function ProductModal({ product, inTrunk, onToggleTrunk, onClose }: ProductModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (product && !dialog.open) {
      dialog.showModal();
    } else if (!product && dialog.open) {
      dialog.close();
    }
  }, [product]);

  // Modern Web Guidance: pointer-outside light-dismiss fallback where `closedby` is unsupported
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      onClose();
    };
    dialog.addEventListener('close', handleClose);

    if ('closedBy' in HTMLDialogElement.prototype) {
      return () => dialog.removeEventListener('close', handleClose);
    }

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    const onDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) dialog.close();
    };

    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('close', handleClose);
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby={titleId}
      className="bento-dialog w-full rounded-[28px] overflow-hidden shadow-2xl"
    >
      {product && (
        <div className="bg-white text-[#0B111E] rounded-[28px] border border-slate-200 max-h-[88dvh] overflow-y-auto">
          {/* Header */}
          <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-md px-5 sm:px-6 py-4 border-b border-slate-100 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="px-2.5 py-1 rounded-full bg-[#0066FF] text-white font-mono text-xs font-extrabold shrink-0">
                {product.sku}
              </span>
              <h1 id={titleId} className="text-base sm:text-lg font-extrabold truncate">
                {product.name}
              </h1>
            </div>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close technical specifications"
              autoFocus
              className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Body */}
          <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Left Studio Image & Grip Telemetry */}
            <div className="md:col-span-5 space-y-4">
              <div className="glove-photo-frame rounded-2xl bg-slate-50 border border-slate-200/80 p-5 flex items-center justify-center h-64">
                <img
                  src={product.image}
                  alt={product.name}
                  className="max-h-56 w-auto object-contain"
                />
              </div>

              <div className="rounded-2xl bg-[#0B111E] text-white p-4 space-y-2.5 text-xs">
                <div className="font-bold text-[#60A5FA] uppercase tracking-wider text-[11px]">
                  Performance Profile
                </div>
                {[
                  { label: 'Dry Grip', val: product.gripMetrics.dry },
                  { label: 'Oily Grip', val: product.gripMetrics.oily },
                  { label: 'Wet Grip', val: product.gripMetrics.wet },
                  { label: 'Dexterity', val: product.gripMetrics.dexterity },
                ].map((m) => (
                  <div key={m.label} className="space-y-1">
                    <div className="flex justify-between">
                      <span className="text-slate-300">{m.label}</span>
                      <span className="font-mono font-bold text-[#84BD00]">{m.val}%</span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-white/15 overflow-hidden">
                      <div className="h-full rounded-full bg-[#0066FF]" style={{ width: `${m.val}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Specs & Compliance */}
            <div className="md:col-span-7 space-y-4">
              <div className="space-y-1.5">
                <div className="text-xs font-bold text-[#0066FF]">{product.technology}</div>
                <p className="text-sm text-slate-700 leading-relaxed">{product.summary}</p>
              </div>

              {/* Standards */}
              <div className="flex flex-wrap gap-1.5">
                {product.en388 && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-900 text-white font-mono text-xs font-bold">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#84BD00]" />
                    EN 388: {product.en388}
                  </span>
                )}
                {product.ansiCut && (
                  <span className="px-2.5 py-1 rounded-lg bg-rose-50 text-rose-700 border border-rose-200 font-mono text-xs font-bold">
                    {product.ansiCut}
                  </span>
                )}
                {product.otherStandards.map((s) => (
                  <span
                    key={s}
                    className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-semibold"
                  >
                    {s}
                  </span>
                ))}
              </div>

              {/* Spec Table */}
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70">
                  <dt className="text-slate-400 font-semibold">Coating</dt>
                  <dd className="font-bold text-[#0B111E] mt-0.5">{product.coating}</dd>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70">
                  <dt className="text-slate-400 font-semibold">Liner Construction</dt>
                  <dd className="font-bold text-[#0B111E] mt-0.5">{product.liner}</dd>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70">
                  <dt className="text-slate-400 font-semibold">Grip Finish &amp; Length</dt>
                  <dd className="font-bold text-[#0B111E] mt-0.5">
                    {product.grip} · {product.length}
                  </dd>
                </div>
                <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200/70">
                  <dt className="text-emerald-700 font-semibold">Available Sizes</dt>
                  <dd className="font-mono font-bold text-emerald-900 mt-0.5">
                    {product.inStockSizes.join(' · ')}
                  </dd>
                </div>
              </dl>

              {/* Key Benefits */}
              <div className="space-y-1.5">
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Engineered Benefits
                </h2>
                <ul className="space-y-1.5 text-xs text-slate-700">
                  {product.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#0EA674] shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Target Industries */}
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs font-semibold text-slate-400 mr-1">Target Sectors:</span>
                {product.industries.map((ind) => (
                  <span
                    key={ind}
                    className="px-2.5 py-0.5 rounded-full bg-blue-50 text-[#0066FF] text-xs font-semibold"
                  >
                    {ind}
                  </span>
                ))}
              </div>

              {/* Footer CTAs */}
              <div className="flex flex-wrap items-center gap-2.5 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => onToggleTrunk(product.sku)}
                  className={`flex-1 min-w-[180px] py-2.5 px-4 rounded-full text-xs font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                    inTrunk
                      ? 'bg-[#0EA674] text-white'
                      : 'bg-[#0066FF] hover:bg-[#0052D4] text-white'
                  }`}
                >
                  {inTrunk ? (
                    <>
                      <Check className="w-4 h-4" /> Added to Sample Kit
                    </>
                  ) : (
                    <>
                      <PackagePlus className="w-4 h-4" /> Add {product.sku} to Sample Kit
                    </>
                  )}
                </button>
                <a
                  href={`./docs/SHOWA-Official-Catalogue.pdf${product.cataloguePage ? `#page=${product.cataloguePage}` : ''}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-4 rounded-full border border-slate-200 hover:border-slate-400 text-xs font-bold text-slate-700 inline-flex items-center gap-1.5 transition-colors"
                >
                  <FileDown className="w-4 h-4" />
                  Official PDF {product.cataloguePage ? `(p.${product.cataloguePage})` : ''}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
