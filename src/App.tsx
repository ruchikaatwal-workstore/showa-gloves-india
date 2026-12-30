import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { KineticBentoHero } from './components/KineticBentoHero';
import { AssemblyWalkthrough } from './components/AssemblyWalkthrough';
import { ProductCatalog } from './components/ProductCatalog';
import { FourWeekTrialSection } from './components/FourWeekTrialSection';
import { ProductModal } from './components/ProductModal';
import { DealerTrunkModal } from './components/DealerTrunkModal';
import { AccessGate } from './components/AccessGate';
import type { CategoryId, ShowaProduct } from './data/products';

export default function App() {
  const [unlocked, setUnlocked] = useState<boolean>(() => {
    if (!import.meta.env.PROD) return true;
    try {
      return sessionStorage.getItem('showa_india_preview_unlocked') === '1';
    } catch {
      return false;
    }
  });
  const [trunkSkus, setTrunkSkus] = useState<string[]>(['DC 386', 'S-TEX 377', 'EBT-6110']);
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [inspectedProduct, setInspectedProduct] = useState<ShowaProduct | null>(null);
  const [trunkOpen, setTrunkOpen] = useState(false);
  const [trunkTerritory, setTrunkTerritory] = useState<string | undefined>(undefined);
  const [activeSection, setActiveSection] = useState('showroom');

  useEffect(() => {
    const ids = ['showroom', 'walkthrough', 'catalog', 'trial'];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
            break;
          }
        }
      },
      { rootMargin: '-30% 0px -55% 0px' }
    );
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  const toggleTrunkSku = (sku: string) => {
    setTrunkSkus((prev) => (prev.includes(sku) ? prev.filter((s) => s !== sku) : [...prev, sku]));
  };

  const handleOpenTrunk = (territory?: string) => {
    if (territory) setTrunkTerritory(territory);
    setTrunkOpen(true);
  };

  const handleJumpCategory = (cat: CategoryId) => {
    setActiveCategory(cat);
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
  };

  if (!unlocked) {
    return <AccessGate onUnlock={() => setUnlocked(true)} />;
  }

  return (
    <div id="top" className="min-h-screen overflow-x-clip bg-[#F2F4F8] text-[#0B111E] pb-24 lg:pb-10">
      <Navbar
        trunkCount={trunkSkus.length}
        onOpenTrunk={() => handleOpenTrunk()}
        activeSection={activeSection}
      />

      <main>
        <KineticBentoHero
          trunkSkus={trunkSkus}
          onToggleTrunk={toggleTrunkSku}
          onInspectProduct={setInspectedProduct}
          onOpenTrunk={handleOpenTrunk}
          onJumpCategory={handleJumpCategory}
        />

        <AssemblyWalkthrough
          trunkSkus={trunkSkus}
          onToggleTrunk={toggleTrunkSku}
          onInspectProduct={setInspectedProduct}
        />

        <ProductCatalog
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          trunkSkus={trunkSkus}
          onToggleTrunk={toggleTrunkSku}
          onInspectProduct={setInspectedProduct}
        />

        <FourWeekTrialSection onOpenTrunk={handleOpenTrunk} />
      </main>

      {/* Clean B2B Footer */}
      <footer className="px-3 sm:px-6 pt-6 pb-8">
        <div className="max-w-7xl mx-auto rounded-[28px] bg-white border border-slate-200/80 p-6 sm:p-8 shadow-bento flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-md">
            <img
              src="./images/showa-logo.png"
              alt="SHOWA Group"
              loading="lazy"
              className="h-9 w-auto object-contain"
              width={136}
              height={36}
            />
            <p className="text-xs text-slate-600 leading-relaxed">
              Authorized India Distribution Partner: <strong>Glide Brands</strong>. Industrial hand protection engineered by SHOWA Group, Japan.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-xs font-bold">
            <a
              href="./docs/SHOWA-Official-Catalogue.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors"
            >
              Official Catalogue PDF
            </a>
            <button
              type="button"
              onClick={() => handleOpenTrunk()}
              className="px-4 py-2 rounded-full bg-[#0066FF] hover:bg-[#0052D4] text-white transition-colors cursor-pointer"
            >
              Become an Authorized Dealer
            </button>
          </div>
        </div>
      </footer>

      {/* Native Accessible Modals (Modern Web Guidance) */}
      <ProductModal
        product={inspectedProduct}
        inTrunk={inspectedProduct ? trunkSkus.includes(inspectedProduct.sku) : false}
        onToggleTrunk={toggleTrunkSku}
        onClose={() => setInspectedProduct(null)}
      />

      <DealerTrunkModal
        isOpen={trunkOpen}
        initialTerritory={trunkTerritory}
        trunkSkus={trunkSkus}
        onRemoveSku={toggleTrunkSku}
        onClose={() => setTrunkOpen(false)}
      />
    </div>
  );
}
