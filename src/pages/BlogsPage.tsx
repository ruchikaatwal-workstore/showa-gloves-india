import { useEffect, useId, useRef, useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, Clock, PackagePlus, X } from 'lucide-react';
import { BLOG_POSTS, type BlogPost } from '../data/blogs';
import { SHOWA_PRODUCTS, type ShowaProduct } from '../data/products';

interface BlogsPageProps {
  onInspectProduct: (product: ShowaProduct) => void;
  onOpenTrunk: (territory?: string) => void;
}

const BLOG_CATEGORIES = ['All', 'Standards', 'Sustainability', 'Industry Guides', 'Distributor Growth'] as const;

export function BlogsPage({ onInspectProduct, onOpenTrunk }: BlogsPageProps) {
  const [selectedCat, setSelectedCat] = useState<(typeof BLOG_CATEGORIES)[number]>('All');
  const [activePost, setActivePost] = useState<BlogPost | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (activePost && !dialog.open) dialog.showModal();
    else if (!activePost && dialog.open) dialog.close();
  }, [activePost]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const handleClose = () => {
      dialog.returnValue = '';
      setActivePost(null);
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
  }, []);

  const filtered =
    selectedCat === 'All' ? BLOG_POSTS : BLOG_POSTS.filter((p) => p.category === selectedCat);

  const featured = filtered[0];
  const rest = filtered.slice(1);

  return (
    <section className="px-3 sm:px-6 pt-4 sm:pt-6 pb-12">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0066FF]">
              <BookOpen className="w-3.5 h-3.5" />
              Knowledge Hub &amp; Insights
            </span>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0B111E] mt-1">
              SHOWA® India Blogs &amp; Safety Guides
            </h1>
            <p className="text-sm text-slate-600 mt-1 max-w-2xl">
              Practical guidance on EN/ISO safety standards, ESG hand protection, and distributor growth playbooks for Indian manufacturing teams.
            </p>
          </div>

          <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
            {BLOG_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCat(cat)}
                className={`px-3.5 py-2 rounded-full text-xs font-bold border shrink-0 transition-colors cursor-pointer ${
                  selectedCat === cat
                    ? 'bg-[#0B111E] text-white border-[#0B111E]'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-[#0066FF]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Article Bento */}
        {featured && (
          <article className="rounded-[28px] bg-white border border-slate-200/80 shadow-bento overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-6 relative min-h-[240px] lg:min-h-[340px] bg-[#0B111E]">
              <img
                src={featured.image}
                alt={featured.title}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-4">
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-xs">
                  <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-[#0066FF] font-bold">
                    {featured.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-slate-400 font-semibold">
                    <Clock className="w-3.5 h-3.5" />
                    {featured.readTime}
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B111E] leading-snug">
                  {featured.title}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">{featured.excerpt}</p>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
                <div className="flex flex-wrap gap-1.5">
                  {featured.relatedSkus.map((sku) => (
                    <span
                      key={sku}
                      className="px-2 py-0.5 rounded-md bg-slate-100 font-mono text-[11px] font-bold text-slate-700"
                    >
                      {sku}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setActivePost(featured)}
                  className="px-4 py-2.5 rounded-full bg-[#0066FF] hover:bg-[#0052D4] text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  Read Full Article
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </article>
        )}

        {/* Remaining Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {rest.map((post) => (
            <article
              key={post.id}
              className="rounded-[26px] bg-white border border-slate-200/80 shadow-bento overflow-hidden flex flex-col justify-between group"
            >
              <div>
                <div className="h-44 overflow-hidden bg-[#0B111E]">
                  <img
                    src={post.image}
                    alt={post.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-5 space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-[#0066FF] font-bold">
                      {post.category}
                    </span>
                    <span className="text-slate-400 font-semibold">{post.readTime}</span>
                  </div>
                  <h3 className="text-base font-extrabold text-[#0B111E] leading-snug">{post.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">{post.excerpt}</p>
                </div>
              </div>
              <div className="px-5 pb-5 pt-2 flex items-center justify-between gap-2">
                <span className="text-[11px] font-mono text-slate-400">
                  {post.relatedSkus.slice(0, 2).join(' · ')}
                </span>
                <button
                  type="button"
                  onClick={() => setActivePost(post)}
                  className="text-xs font-extrabold text-[#0066FF] hover:text-[#0052D4] inline-flex items-center gap-1 cursor-pointer"
                >
                  Read Article
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Native Accessible Article Reader Dialog */}
      <dialog
        ref={dialogRef}
        {...({ closedby: 'any' } as Record<string, string>)}
        aria-labelledby={titleId}
        className="bento-dialog w-full rounded-[28px] overflow-hidden shadow-2xl"
      >
        {activePost && (
          <div className="bg-white text-[#0B111E] rounded-[28px] border border-slate-200 max-h-[88dvh] overflow-y-auto">
            <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-md px-5 sm:px-6 py-4 border-b border-slate-100 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs">
                <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-[#0066FF] font-bold">
                  {activePost.category}
                </span>
                <span className="text-slate-400 font-semibold">{activePost.readTime}</span>
              </div>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                aria-label="Close article"
                autoFocus
                className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 sm:p-8 space-y-6">
              <div className="space-y-3">
                <h1 id={titleId} className="text-2xl sm:text-3xl font-extrabold leading-tight">
                  {activePost.title}
                </h1>
                <p className="text-sm text-slate-600 leading-relaxed">{activePost.excerpt}</p>
              </div>

              <img
                src={activePost.image}
                alt={activePost.title}
                className="w-full h-56 sm:h-64 object-cover rounded-2xl"
              />

              <div className="space-y-5">
                {activePost.sections.map((sec) => (
                  <div key={sec.heading} className="space-y-1.5">
                    <h2 className="text-base sm:text-lg font-extrabold text-[#0B111E]">{sec.heading}</h2>
                    <p className="text-sm text-slate-700 leading-relaxed">{sec.body}</p>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl bg-emerald-50/70 border border-emerald-200/70 p-4 space-y-2">
                <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-800">
                  Key Takeaways
                </div>
                <ul className="space-y-1.5 text-xs text-emerald-950">
                  {activePost.keyTakeaways.map((tk) => (
                    <li key={tk} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#0EA674] shrink-0 mt-0.5" />
                      <span>{tk}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Referenced SHOWA Models */}
              <div className="pt-3 border-t border-slate-100 space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Referenced SHOWA® Models
                </div>
                <div className="flex flex-wrap gap-2">
                  {activePost.relatedSkus.map((sku) => {
                    const prod = SHOWA_PRODUCTS.find((p) => p.sku === sku);
                    if (!prod) return null;
                    return (
                      <button
                        key={sku}
                        type="button"
                        onClick={() => {
                          dialogRef.current?.close();
                          onInspectProduct(prod);
                        }}
                        className="px-3 py-1.5 rounded-full bg-slate-100 hover:bg-[#0066FF] hover:text-white text-xs font-bold font-mono transition-colors cursor-pointer"
                      >
                        {prod.sku} · Specs →
                      </button>
                    );
                  })}
                  <button
                    type="button"
                    onClick={() => {
                      dialogRef.current?.close();
                      onOpenTrunk();
                    }}
                    className="ml-auto px-4 py-1.5 rounded-full bg-[#0066FF] text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <PackagePlus className="w-3.5 h-3.5" />
                    Request Sample Kit
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
