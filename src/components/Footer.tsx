import { ArrowRight, FileDown } from 'lucide-react';
import { CATEGORIES, type CategoryId } from '../data/products';
import type { PageId } from '../pages/HomePage';

interface FooterProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  onJumpCategory: (cat: CategoryId) => void;
  onOpenTrunk: () => void;
}

const FOOTER_PAGES: { id: PageId; label: string; hash: string }[] = [
  { id: 'home', label: 'Home', hash: '#/' },
  { id: 'about', label: 'About Us', hash: '#/about' },
  { id: 'applications', label: 'Applications', hash: '#/applications' },
  { id: 'products', label: 'Products', hash: '#/products' },
  { id: 'blogs', label: 'Blogs', hash: '#/blogs' },
];

export function Footer({ activePage, onNavigate, onJumpCategory, onOpenTrunk }: FooterProps) {
  const handleNav = (e: React.MouseEvent, id: PageId) => {
    e.preventDefault();
    onNavigate(id);
  };

  return (
    <footer className="px-3 sm:px-6 pt-4 pb-8">
      <div className="max-w-7xl mx-auto rounded-[28px] bg-white border border-slate-200/80 p-6 sm:p-8 shadow-bento space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-3">
            <a href="#/" onClick={(e) => handleNav(e, 'home')} className="inline-block">
              <img
                src="./images/showa-logo.png"
                alt="SHOWA Group"
                loading="lazy"
                className="h-9 w-auto object-contain"
                width={136}
                height={36}
              />
            </a>
            <p className="text-xs text-slate-600 leading-relaxed max-w-sm">
              Authorized India Distribution Partner: <strong>Glide Brands</strong>. Vertically integrated industrial hand protection engineered by SHOWA Group, Himeji, Japan since 1954.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                onClick={onOpenTrunk}
                className="px-4 py-2 rounded-full bg-[#0066FF] hover:bg-[#0052D4] text-white text-xs font-extrabold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                Become a Distributor
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <a
                href="./docs/SHOWA-Official-Catalogue.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
              >
                <FileDown className="w-3.5 h-3.5" />
                Catalogue PDF
              </a>
            </div>
          </div>

          {/* All 5 Pages Column */}
          <div className="lg:col-span-3 space-y-3">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
              Pages
            </h2>
            <ul className="space-y-2 text-xs font-bold">
              {FOOTER_PAGES.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.hash}
                    onClick={(e) => handleNav(e, item.id)}
                    aria-current={activePage === item.id ? 'page' : undefined}
                    className={`transition-colors ${
                      activePage === item.id
                        ? 'text-[#0066FF]'
                        : 'text-slate-700 hover:text-[#0066FF]'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Protection Categories Column */}
          <div className="lg:col-span-3 space-y-3">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
              Protection Families
            </h2>
            <ul className="space-y-2 text-xs font-semibold text-slate-600">
              {CATEGORIES.filter((c) => c.id !== 'all').map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => onJumpCategory(cat.id)}
                    className="hover:text-[#0066FF] transition-colors cursor-pointer text-left"
                  >
                    {cat.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Partner Actions Column */}
          <div className="lg:col-span-2 space-y-3">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
              B2B Resources
            </h2>
            <ul className="space-y-2 text-xs font-semibold text-slate-600">
              <li>
                <button
                  type="button"
                  onClick={onOpenTrunk}
                  className="hover:text-[#0066FF] transition-colors cursor-pointer text-left"
                >
                  Request Sample Kit
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="hover:text-[#0066FF] transition-colors cursor-pointer text-left"
                >
                  4-Week Trial Program
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('applications')}
                  className="hover:text-[#0066FF] transition-colors cursor-pointer text-left"
                >
                  EN / ISO Standards Guide
                </button>
              </li>
              <li>
                <a
                  href="./docs/SHOWA-Official-Catalogue.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#0066FF] transition-colors"
                >
                  112-Page Technical PDF
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-slate-400">
          <span>© {new Date().getFullYear()} Glide Brands · Authorized SHOWA® Partner for India.</span>
          <span>EN 388 · EN ISO 374 · EN 511 · EN 16350 Compliant Portfolio</span>
        </div>
      </div>
    </footer>
  );
}
