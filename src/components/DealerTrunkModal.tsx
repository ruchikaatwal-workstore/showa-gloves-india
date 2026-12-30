import { useEffect, useId, useRef, useState } from 'react';
import { CheckCircle2, MessageCircle, PackageCheck, Send, Trash2, X } from 'lucide-react';
import { SHOWA_PRODUCTS } from '../data/products';

interface DealerTrunkModalProps {
  isOpen: boolean;
  initialTerritory?: string;
  trunkSkus: string[];
  onRemoveSku: (sku: string) => void;
  onClose: () => void;
}

export function DealerTrunkModal({
  isOpen,
  initialTerritory,
  trunkSkus,
  onRemoveSku,
  onClose,
}: DealerTrunkModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [company, setCompany] = useState('');
  const [contactName, setContactName] = useState('');
  const [phone, setPhone] = useState('');
  const [gstin, setGstin] = useState('');
  const [territory, setTerritory] = useState(initialTerritory || 'Mumbai / Pune');
  const [partnerType, setPartnerType] = useState('Regional PPE / Safety Distributor');
  const [want4wtp, setWant4wtp] = useState(true);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialTerritory) setTerritory(initialTerritory);
  }, [initialTerritory]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      setSubmitted(false);
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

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

  const selectedProducts = trunkSkus
    .map((sku) => SHOWA_PRODUCTS.find((p) => p.sku === sku))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const whatsappText = encodeURIComponent(
    `Hello Glide Brands — SHOWA Gloves India Team!%0A` +
      `Company: ${company || 'Prospective Partner'} (${partnerType})%0A` +
      `Contact: ${contactName || 'N/A'} | Phone: ${phone || 'N/A'}%0A` +
      `Territory: ${territory} | GSTIN: ${gstin || 'Will share'}%0A` +
      `Demo Trunk SKUs (${trunkSkus.length}): ${trunkSkus.join(', ') || 'Recommended Starter Kit'}%0A` +
      `4-Week Trial Program Interest: ${want4wtp ? 'Yes' : 'No'}`
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby={titleId}
      className="bento-dialog w-full rounded-[28px] overflow-hidden shadow-2xl"
    >
      <div className="bg-white text-[#0B111E] rounded-[28px] border border-slate-200 max-h-[88dvh] overflow-y-auto">
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-md px-5 sm:px-6 py-4 border-b border-slate-100 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-2xl bg-[#0066FF] text-white flex items-center justify-center shrink-0">
              <PackageCheck className="w-5 h-5" />
            </span>
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#0066FF]">
                Glide Brands × SHOWA Japan
              </div>
              <h1 id={titleId} className="text-base sm:text-lg font-extrabold">
                Sample Kit &amp; Distributor Partnership Inquiry
              </h1>
            </div>
          </div>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close Dealer Demo Trunk"
            className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-5">
          {/* Selected Gloves Strip */}
          <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-4 space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <strong className="font-extrabold text-[#0B111E]">
                Selected Evaluation Samples ({selectedProducts.length})
              </strong>
              <span className="text-slate-500">Glide Brands India</span>
            </div>
            {selectedProducts.length === 0 ? (
              <p className="text-xs text-slate-500">
                No specific SKUs pinned yet—Glide Brands will send our curated Top-6 India Bestseller Trunk (DC 386, S-TEX 377, XC810, EBT-6110, CS720, SHOWA-282).
              </p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {selectedProducts.map((p) => (
                  <div
                    key={p.sku}
                    className="inline-flex items-center gap-2 pl-2 pr-1.5 py-1 rounded-full bg-white border border-slate-200 text-xs font-bold"
                  >
                    <img src={p.image} alt="" className="w-5 h-5 object-contain" />
                    <span className="font-mono text-[#0066FF]">{p.sku}</span>
                    <button
                      type="button"
                      onClick={() => onRemoveSku(p.sku)}
                      aria-label={`Remove ${p.sku}`}
                      className="p-0.5 rounded-full hover:bg-rose-50 hover:text-rose-600 text-slate-400 cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {submitted ? (
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-6 text-center space-y-3">
              <CheckCircle2 className="w-10 h-10 text-[#0EA674] mx-auto" />
              <h2 className="text-lg font-extrabold text-emerald-950">
                Dealer Demo Trunk Request Ready!
              </h2>
              <p className="text-xs sm:text-sm text-emerald-900 max-w-md mx-auto">
                Thank you, <strong>{contactName || 'Partner'}</strong> ({company || 'Your Company'}). Our Glide Brands regional lead for <strong>{territory}</strong> will reach out with territory availability, dealer margin tiers, and your sample dispatch tracking.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                <a
                  href={`https://wa.me/?text=${whatsappText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-extrabold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Send Instantly via WhatsApp B2B
                </a>
                <button
                  type="button"
                  onClick={() => dialogRef.current?.close()}
                  className="px-4 py-2.5 rounded-full bg-white border border-slate-200 text-xs font-bold text-slate-700 cursor-pointer"
                >
                  Back to Showroom
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <label className="space-y-1">
                  <span className="font-bold text-slate-700">Company / Dealership Name *</span>
                  <input
                    required
                    autoFocus
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="e.g., Apex Industrial Safety Pvt. Ltd."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-[#0066FF] focus:outline-none"
                  />
                </label>
                <label className="space-y-1">
                  <span className="font-bold text-slate-700">Your Name &amp; Role *</span>
                  <input
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="e.g., Rajesh Sharma, Director"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-[#0066FF] focus:outline-none"
                  />
                </label>
                <label className="space-y-1">
                  <span className="font-bold text-slate-700">WhatsApp / Mobile Number *</span>
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-[#0066FF] focus:outline-none"
                  />
                </label>
                <label className="space-y-1">
                  <span className="font-bold text-slate-700">GSTIN (Fast-Tracks Approval)</span>
                  <input
                    value={gstin}
                    onChange={(e) => setGstin(e.target.value.toUpperCase())}
                    placeholder="27AAACG1234A1Z5"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-[#0066FF] focus:outline-none font-mono"
                  />
                </label>
                <label className="space-y-1">
                  <span className="font-bold text-slate-700">Target India Territory</span>
                  <select
                    value={territory}
                    onChange={(e) => setTerritory(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-[#0066FF] focus:outline-none bg-white"
                  >
                    <option>Mumbai / Pune</option>
                    <option>Ahmedabad / Dahej</option>
                    <option>Delhi NCR / Manesar</option>
                    <option>Hyderabad / Vizag</option>
                    <option>Chennai / Bengaluru</option>
                    <option>Kolkata / Jamshedpur</option>
                    <option>Pan-India Multi-State Network</option>
                  </select>
                </label>
                <label className="space-y-1">
                  <span className="font-bold text-slate-700">Partner Track</span>
                  <select
                    value={partnerType}
                    onChange={(e) => setPartnerType(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-[#0066FF] focus:outline-none bg-white"
                  >
                    <option>Regional PPE / Safety Distributor</option>
                    <option>Industrial MRO / Supply Dealer</option>
                    <option>Pharma / Cleanroom / Lab Specialist</option>
                    <option>Enterprise Factory / Direct OEM</option>
                  </select>
                </label>
              </div>

              <label className="flex items-start gap-2.5 p-3 rounded-xl bg-blue-50/70 border border-blue-100 text-xs cursor-pointer">
                <input
                  type="checkbox"
                  checked={want4wtp}
                  onChange={(e) => setWant4wtp(e.target.checked)}
                  className="mt-0.5 accent-[#0066FF]"
                />
                <span>
                  <strong className="text-[#0B111E]">Include SHOWA 4-Week Trial Program (4WTP) Kit</strong> — co-branded factory evaluation sheets for closing high-volume industrial clients.
                </span>
              </label>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-1">
                <button
                  type="submit"
                  className="flex-1 py-3 px-5 rounded-full bg-[#0066FF] hover:bg-[#0052D4] text-white text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow cursor-pointer transition-colors"
                >
                  <Send className="w-4 h-4" />
                  Submit Partnership &amp; Sample Request
                </button>
                <a
                  href={`https://wa.me/?text=${whatsappText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 px-5 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp B2B
                </a>
              </div>
            </form>
          )}
        </div>
      </div>
    </dialog>
  );
}
