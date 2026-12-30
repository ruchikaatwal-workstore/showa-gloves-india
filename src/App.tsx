import { useCallback, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ProductModal } from './components/ProductModal';
import { DealerTrunkModal } from './components/DealerTrunkModal';
import { AccessGate } from './components/AccessGate';
import { HomePage, type PageId } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ApplicationsPage } from './pages/ApplicationsPage';
import { ProductsPage } from './pages/ProductsPage';
import { BlogsPage } from './pages/BlogsPage';
import type { CategoryId, ShowaProduct } from './data/products';

const PAGE_TITLES: Record<PageId, string> = {
  home: 'SHOWA® Gloves India — Industrial Hand Protection | Glide Brands',
  about: 'About Us — SHOWA® Japan × Glide Brands India',
  applications: 'Applications — SHOWA® Industrial Hand Protection India',
  products: 'Products — SHOWA® Hand Protection Categories | Glide Brands',
  blogs: 'Blogs & Safety Guides — SHOWA® Gloves India',
};

function parseHashRoute(hash: string): PageId {
  const clean = hash.replace(/^#\/?/, '').split('?')[0].toLowerCase();
  if (clean === 'about') return 'about';
  if (clean === 'applications') return 'applications';
  if (clean === 'products') return 'products';
  if (clean === 'blogs') return 'blogs';
  return 'home';
}

export default function App() {
  const [unlocked, setUnlocked] = useState<boolean>(() => {
    if (!import.meta.env.PROD) return true;
    try {
      return sessionStorage.getItem('showa_india_preview_unlocked') === '1';
    } catch {
      return false;
    }
  });
  const [activePage, setActivePage] = useState<PageId>(() => parseHashRoute(window.location.hash));
  const [trunkSkus, setTrunkSkus] = useState<string[]>(['DC 386', 'S-TEX 377', 'EBT-6110']);
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [inspectedProduct, setInspectedProduct] = useState<ShowaProduct | null>(null);
  const [trunkOpen, setTrunkOpen] = useState(false);
  const [trunkTerritory, setTrunkTerritory] = useState<string | undefined>(undefined);

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(parseHashRoute(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.title = PAGE_TITLES[activePage];
  }, [activePage]);

  const navigate = useCallback((page: PageId) => {
    const targetHash = page === 'home' ? '#/' : `#/${page}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      setActivePage(page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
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
    navigate('products');
  };

  if (!unlocked) {
    return <AccessGate onUnlock={() => setUnlocked(true)} />;
  }

  return (
    <div id="top" className="min-h-screen flex flex-col overflow-x-clip bg-[#F2F4F8] text-[#0B111E] pb-24 lg:pb-8">
      <Navbar
        activePage={activePage}
        onNavigate={navigate}
        trunkCount={trunkSkus.length}
        onOpenTrunk={() => handleOpenTrunk()}
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage
            trunkSkus={trunkSkus}
            onToggleTrunk={toggleTrunkSku}
            onInspectProduct={setInspectedProduct}
            onOpenTrunk={handleOpenTrunk}
            onJumpCategory={handleJumpCategory}
            onNavigate={navigate}
          />
        )}

        {activePage === 'about' && (
          <AboutPage onOpenTrunk={handleOpenTrunk} onNavigate={navigate} />
        )}

        {activePage === 'applications' && (
          <ApplicationsPage
            trunkSkus={trunkSkus}
            onToggleTrunk={toggleTrunkSku}
            onInspectProduct={setInspectedProduct}
            onOpenTrunk={handleOpenTrunk}
            onGoProducts={() => navigate('products')}
          />
        )}

        {activePage === 'products' && (
          <ProductsPage
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
            onOpenTrunk={handleOpenTrunk}
            onGoApplications={() => navigate('applications')}
          />
        )}

        {activePage === 'blogs' && (
          <BlogsPage
            onInspectProduct={setInspectedProduct}
            onOpenTrunk={handleOpenTrunk}
          />
        )}
      </main>

      <Footer
        activePage={activePage}
        onNavigate={navigate}
        onJumpCategory={handleJumpCategory}
        onOpenTrunk={() => handleOpenTrunk()}
      />

      {/* Native Accessible Modals */}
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
