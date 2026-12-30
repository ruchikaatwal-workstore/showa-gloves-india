import { useEffect, useId, useRef, useState } from 'react';
import { ArrowRight, CheckCircle2, Clock, PackagePlus, X } from 'lucide-react';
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

  return (
    <div className="space-y-0">
      {/* 1. FULL-WIDTH LANDING BANNER FIRST */}
      <section className="relative w-full min-h-[340px] sm:min-h-[400px] bg-[#111315] text-white overflow-hidden flex items-end">
        <img
          src="./images/station-cold.jpg"
          alt="SHOWA India safety guides and technical insights"
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111315] via-[#111315]/55 to-transparent" />
        <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 py-12 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#84BD00]">
            Knowledge Hub
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.1]">
            Safety Standards &amp; Industry Guides
          </h1>
          <p className="text-sm sm:text-base text-slate-200 max-w-xl">
            Concise technical briefs on EN/ISO standards, biodegradable EBT® compliance, and distributor growth.
          </p>
        </div>
      </section>

      {/* 2. FILTER BAR + CLEAN ARTICLE GRID */}
      <section className="w-full bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-8">
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
            {BLOG_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCat(cat)}
                className={`px-4 py-2 rounded-full text-xs font-bold border shrink-0 transition-colors cursor-pointer ${
                  selectedCat === cat
                    ? 'bg-[#111315] text-white border-[#111315]'
                    : 'bg-[#FAFAFA] text-slate-700 border-slate-200 hover:border-[#0055B8]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((post) => (
              <article
                key={post.id}
                className="rounded-3xl bg-[#FAFAFA] border border-slate-200/80 hover:border-[#0055B8] overflow-hidden flex flex-col justify-between group transition-colors"
              >
                <div>
                  <div className="h-48 overflow-hidden bg-[#111315]">
                    <img
                      src={post.image}
                      alt={post.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 space-y-2.5">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-[#0055B8]">{post.category}</span>
                      <span className="inline-flex items-center gap-1 text-slate-400 font-semibold">
                        <Clock className="w-3.5 h-3.5" />
                        {post.readTime}
                      </span>
                    </div>
                    <h2 className="text-base font-extrabold text-[#111315] leading-snug">{post.title}</h2>
                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">{post.excerpt}</p>
                  </div>
                </div>
                <div className="px-6 pb-6 pt-1">
                  <button
                    type="button"
                    onClick={() => setActivePost(post)}
                    className="text-xs font-extrabold text-[#111315] group-hover:text-[#0055B8] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                  >
                    Read Article
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Native Accessible Article Reader Dialog */}
      <dialog
        ref={dialogRef}
        {...({ closedby: 'any' } as Record<string, string>)}
        aria-labelledby={titleId}
        className="bento-dialog w-full rounded-3xl overflow-hidden shadow-2xl"
      >
        {activePost && (
          <div className="bg-white text-[#111315] rounded-3xl border border-slate-200 max-h-[88dvh] overflow-y-auto">
            <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-md px-5 sm:px-6 py-4 border-b border-slate-100 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs">
                <span className="font-bold text-[#0055B8]">{activePost.category}</span>
                <span className="text-slate-400">· {activePost.readTime}</span>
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
              <h1 id={titleId} className="text-2xl sm:text-3xl font-extrabold leading-tight">
                {activePost.title}
              </h1>

              <img
                src={activePost.image}
                alt={activePost.title}
                className="w-full h-56 sm:h-64 object-cover rounded-2xl"
              />

              <div className="space-y-5">
                {activePost.sections.map((sec) => (
                  <div key={sec.heading} className="space-y-1.5">
                    <h2 className="text-base sm:text-lg font-extrabold">{sec.heading}</h2>
                    <p className="text-sm text-slate-700 leading-relaxed">{sec.body}</p>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl bg-[#F4F9EB] border border-[#84BD00]/30 p-4 space-y-2">
                <div className="text-xs font-extrabold uppercase tracking-wider text-[#4A6B00]">
                  Key Takeaways
                </div>
                <ul className="space-y-1.5 text-xs text-slate-800">
                  {activePost.keyTakeaways.map((tk) => (
                    <li key={tk} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#84BD00] shrink-0 mt-0.5" />
                      <span>{tk}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center gap-2">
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
                      className="px-3 py-1.5 rounded-full bg-slate-100 hover:bg-[#111315] hover:text-white text-xs font-bold font-mono transition-colors cursor-pointer"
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
                  className="ml-auto px-4 py-1.5 rounded-full bg-[#84BD00] text-[#111315] text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <PackagePlus className="w-3.5 h-3.5" />
                  Request Sample Kit
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
