import { ArrowRight, BookOpen, Building2, Factory, Grid3X3 } from 'lucide-react';
import { KineticBentoHero } from '../components/KineticBentoHero';
import { FourWeekTrialSection } from '../components/FourWeekTrialSection';
import { CATEGORIES, type CategoryId, type ShowaProduct } from '../data/products';
import { BLOG_POSTS } from '../data/blogs';

export type PageId = 'home' | 'about' | 'applications' | 'products' | 'blogs';

interface HomePageProps {
  trunkSkus: string[];
  onToggleTrunk: (sku: string) => void;
  onInspectProduct: (product: ShowaProduct) => void;
  onOpenTrunk: (territory?: string) => void;
  onJumpCategory: (cat: CategoryId) => void;
  onNavigate: (page: PageId) => void;
}

export function HomePage({
  trunkSkus,
  onToggleTrunk,
  onInspectProduct,
  onOpenTrunk,
  onJumpCategory,
  onNavigate,
}: HomePageProps) {
  return (
    <div>
      {/* Main Kinetic Bento Hero (Products catalog cleanly moved to dedicated Products page) */}
      <KineticBentoHero
        trunkSkus={trunkSkus}
        onToggleTrunk={onToggleTrunk}
        onInspectProduct={onInspectProduct}
        onOpenTrunk={onOpenTrunk}
        onJumpCategory={onJumpCategory}
        onOpenApplications={() => onNavigate('applications')}
      />

      {/* Explore Pages Bento Gateway (Replaces inline product grid on Home) */}
      <section className="px-3 sm:px-6 py-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Products Gateway Card */}
          <button
            type="button"
            onClick={() => onNavigate('products')}
            className="text-left rounded-[26px] bg-white border border-slate-200/80 hover:border-[#0066FF] p-5 shadow-bento flex flex-col justify-between gap-4 transition-all cursor-pointer group"
          >
            <div className="space-y-2">
              <span className="w-10 h-10 rounded-2xl bg-blue-50 text-[#0066FF] flex items-center justify-center">
                <Grid3X3 className="w-5 h-5" />
              </span>
              <h2 className="text-lg font-extrabold text-[#0B111E] group-hover:text-[#0066FF] transition-colors">
                Products
              </h2>
              <p className="text-xs text-slate-600 leading-relaxed">
                Explore {CATEGORIES.length - 1} certified protection families—DURACoil®, S-TEX®, EBT®, ChemRest®, TEMRES®, and ESD.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0066FF]">
              Open Product Range <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>

          {/* Applications Gateway Card */}
          <button
            type="button"
            onClick={() => onNavigate('applications')}
            className="text-left rounded-[26px] bg-white border border-slate-200/80 hover:border-[#0066FF] p-5 shadow-bento flex flex-col justify-between gap-4 transition-all cursor-pointer group"
          >
            <div className="space-y-2">
              <span className="w-10 h-10 rounded-2xl bg-emerald-50 text-[#0EA674] flex items-center justify-center">
                <Factory className="w-5 h-5" />
              </span>
              <h2 className="text-lg font-extrabold text-[#0B111E] group-hover:text-[#0066FF] transition-colors">
                Applications
              </h2>
              <p className="text-xs text-slate-600 leading-relaxed">
                Walk through 5 interactive Indian manufacturing environments and decode EN 388, EN ISO 374, and EN 16350 standards.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0066FF]">
              Launch Walkthrough <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>

          {/* About Us Gateway Card */}
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="text-left rounded-[26px] bg-white border border-slate-200/80 hover:border-[#0066FF] p-5 shadow-bento flex flex-col justify-between gap-4 transition-all cursor-pointer group"
          >
            <div className="space-y-2">
              <span className="w-10 h-10 rounded-2xl bg-slate-100 text-[#0B111E] flex items-center justify-center">
                <Building2 className="w-5 h-5" />
              </span>
              <h2 className="text-lg font-extrabold text-[#0B111E] group-hover:text-[#0066FF] transition-colors">
                About Us
              </h2>
              <p className="text-xs text-slate-600 leading-relaxed">
                Discover SHOWA Group’s 100% vertical Japanese engineering since 1954 and Glide Brands’ authorized India distribution network.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0066FF]">
              Our Heritage &amp; Partnership <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>

          {/* Blogs Gateway Card */}
          <button
            type="button"
            onClick={() => onNavigate('blogs')}
            className="text-left rounded-[26px] bg-white border border-slate-200/80 hover:border-[#0066FF] p-5 shadow-bento flex flex-col justify-between gap-4 transition-all cursor-pointer group"
          >
            <div className="space-y-2">
              <span className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
                <BookOpen className="w-5 h-5" />
              </span>
              <h2 className="text-lg font-extrabold text-[#0B111E] group-hover:text-[#0066FF] transition-colors">
                Blogs &amp; Insights
              </h2>
              <p className="text-xs text-slate-600 leading-relaxed">
                {BLOG_POSTS.length} practical guides on cut levels, EBT® ESG compliance, chemical barriers, and distributor contract playbooks.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0066FF]">
              Read Insights <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>
        </div>
      </section>

      <FourWeekTrialSection onOpenTrunk={onOpenTrunk} />
    </div>
  );
}
