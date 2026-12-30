import { useMemo, useState } from 'react';
import { Check, Eye, PackagePlus, Search, ShieldCheck, X } from 'lucide-react';
import { CATEGORIES, SHOWA_PRODUCTS, type CategoryId, type ShowaProduct } from '../data/products';

interface ProductCatalogProps {
  activeCategory: CategoryId;
  onSelectCategory: (cat: CategoryId) => void;
  trunkSkus: string[];
  onToggleTrunk: (sku: string) => void;
  onInspectProduct: (product: ShowaProduct) => void;
}

export function ProductCatalog({
  activeCategory,
  onSelectCategory,
  trunkSkus,
  onToggleTrunk,
  onInspectProduct,
}: ProductCatalogProps) {
  const [query, setQuery] = useState('');

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: SHOWA_PRODUCTS.length };
    for (const p of SHOWA_PRODUCTS) {
      counts[p.category] = (counts[p.category] || 0) + 1;
    }
    return counts;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SHOWA_PRODUCTS.filter((p) => {
      const catMatch = activeCategory === 'all' || p.category === activeCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        p.sku.toLowerCase().includes(q) ||
        p.name.toLowerCase().includes(q) ||
        p.technology.toLowerCase().includes(q) ||
        p.coating.toLowerCase().includes(q) ||
        (p.en388 && p.en388.toLowerCase().includes(q)) ||
        (p.ansiCut && p.ansiCut.toLowerCase().includes(q)) ||
        p.industries.some((ind) => ind.toLowerCase().includes(q))
      );
    });
  }, [activeCategory, query]);

  return (
    <section id="catalog" className="px-3 sm:px-6 py-8 sm:py-12">
      <div className="max-w-7xl mx-auto space-y-5">
        {/* Header + Search */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0066FF]">
              <ShieldCheck className="w-3.5 h-3.5" />
              Product Range
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B111E] mt-1">
              SHOWA® Industrial Glove Catalog
            </h2>
            <p className="text-sm text-slate-600 mt-1 max-w-2xl">
              Browse by protection category, EN 388 / EN ISO 374 rating, coating, or industry. Select any glove for full technical specifications or add it to your evaluation sample kit.
            </p>
          </div>

          <div className="relative w-full lg:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search SKU (DC 386, CS720), EN 388, Pharma..."
              aria-label="Search in-stock SHOWA gloves"
              className="w-full pl-10 pr-9 py-2.5 rounded-full bg-white border border-slate-200 focus:border-[#0066FF] focus:outline-none text-xs sm:text-sm shadow-sm"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Logical Category Filter Pills */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1" role="tablist" aria-label="Product categories">
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat.id;
            const count = categoryCounts[cat.id] || 0;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectCategory(cat.id)}
                className={`px-3.5 py-2 rounded-full text-xs font-bold border transition-all shrink-0 cursor-pointer inline-flex items-center gap-1.5 ${
                  active
                    ? 'bg-[#0B111E] text-white border-[#0B111E] shadow-sm'
                    : 'bg-white text-slate-700 border-slate-200/80 hover:border-[#0066FF]'
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[10px] font-mono ${
                    active ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Results Meta */}
        <div className="flex items-center justify-between text-xs text-slate-500 px-1">
          <span>
            Showing <strong className="text-[#0B111E]">{filtered.length}</strong> models
          </span>
          <span className="hidden sm:inline">Authorized B2B Distribution · Request Trade Pricing &amp; Samples</span>
        </div>

        {/* Responsive Product Bento Grid */}
        {filtered.length === 0 ? (
          <div className="rounded-[28px] bg-white border border-slate-200 p-10 text-center space-y-2">
            <p className="text-sm font-bold text-[#0B111E]">No SHOWA model matched “{query}”</p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                onSelectCategory('all');
              }}
              className="px-4 py-2 rounded-full bg-[#0066FF] text-white text-xs font-bold cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filtered.map((prod) => {
              const inTrunk = trunkSkus.includes(prod.sku);
              return (
                <article
                  key={prod.id}
                  className="group rounded-[26px] bg-white border border-slate-200/80 hover:border-[#0066FF]/60 shadow-bento transition-all flex flex-col justify-between overflow-hidden"
                >
                  {/* Top Photo Stage */}
                  <div className="p-4 pb-2 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-mono font-extrabold text-[#0066FF] bg-blue-50 px-2.5 py-0.5 rounded-full">
                        {prod.sku}
                      </span>
                      <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full truncate max-w-[130px]">
                        {prod.categoryLabel}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onInspectProduct(prod)}
                      className="glove-photo-frame w-full h-44 rounded-2xl bg-slate-50/70 group-hover:bg-white transition-colors flex items-center justify-center p-3 overflow-hidden cursor-pointer relative"
                    >
                      <img
                        src={prod.image}
                        alt={prod.name}
                        loading="lazy"
                        className="max-h-40 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                        width={160}
                        height={160}
                      />
                    </button>

                    {/* Title + Compliance Badges */}
                    <div className="space-y-1.5">
                      <div className="text-[11px] font-semibold text-slate-400">{prod.categoryLabel}</div>
                      <h3 className="text-sm font-extrabold text-[#0B111E] leading-snug">
                        <button
                          type="button"
                          onClick={() => onInspectProduct(prod)}
                          className="text-left hover:text-[#0066FF] transition-colors cursor-pointer"
                        >
                          {prod.name}
                        </button>
                      </h3>
                      <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">{prod.summary}</p>
                    </div>

                    {/* Technical Badges */}
                    <div className="flex flex-wrap gap-1 pt-0.5">
                      {prod.en388 && (
                        <span className="px-2 py-0.5 rounded-md bg-slate-900 text-white font-mono text-[10px] font-bold">
                          EN 388 {prod.en388}
                        </span>
                      )}
                      {prod.ansiCut && (
                        <span className="px-2 py-0.5 rounded-md bg-rose-50 text-rose-700 border border-rose-200 font-mono text-[10px] font-bold">
                          {prod.ansiCut}
                        </span>
                      )}
                      {prod.otherStandards.slice(0, 1).map((std) => (
                        <span
                          key={std}
                          className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[10px] font-semibold truncate max-w-[165px]"
                        >
                          {std}
                        </span>
                      ))}
                    </div>

                    {/* Available Sizes */}
                    <div className="flex items-center justify-between text-[11px] pt-1 border-t border-slate-100">
                      <span className="text-slate-400 font-medium">Available Sizes:</span>
                      <div className="flex items-center gap-1">
                        {prod.inStockSizes.map((sz) => (
                          <span
                            key={sz}
                            className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 font-mono font-bold text-[10px]"
                          >
                            {sz}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card Footer Actions */}
                  <div className="p-3 pt-2 bg-slate-50/70 border-t border-slate-100 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => onInspectProduct(prod)}
                      className="inline-flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-xl bg-white border border-slate-200 hover:border-slate-400 text-xs font-bold text-slate-700 transition-colors cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      Tech Specs
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleTrunk(prod.sku)}
                      className={`inline-flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                        inTrunk
                          ? 'bg-[#0EA674] text-white'
                          : 'bg-[#0066FF] hover:bg-[#0052D4] text-white'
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
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
