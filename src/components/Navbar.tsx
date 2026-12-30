import { PackageCheck } from 'lucide-react';
import type { PageId } from '../pages/HomePage';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  trunkCount: number;
  onOpenTrunk: () => void;
}

const NAV_ITEMS: { id: PageId; label: string; hash: string }[] = [
  { id: 'home', label: 'Home', hash: '#/' },
  { id: 'about', label: 'About Us', hash: '#/about' },
  { id: 'applications', label: 'Applications', hash: '#/applications' },
  { id: 'products', label: 'Products', hash: '#/products' },
  { id: 'blogs', label: 'Blogs', hash: '#/blogs' },
];

export function Navbar({ activePage, onNavigate, trunkCount, onOpenTrunk }: NavbarProps) {
  const handleNav = (e: React.MouseEvent, id: PageId) => {
    e.preventDefault();
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-xl border-b border-slate-200/80 shadow-sm">
      <div className="max-w-7xl mx-auto px-3 sm:px-6">
        {/* Main Top Header Row */}
        <div className="h-16 flex items-center justify-between gap-3">
          {/* Official SHOWA Logo + Glide Brands Partner Label */}
          <a
            href="#/"
            onClick={(e) => handleNav(e, 'home')}
            className="flex items-center gap-2.5 min-w-0 shrink-0"
          >
            <img
              src="./images/showa-logo.png"
              alt="SHOWA Group — Protect Your Hands with Innovation"
              className="h-8 sm:h-9 w-auto object-contain shrink-0"
              width={136}
              height={36}
            />
            <span className="hidden xl:inline-flex items-center gap-1.5 pl-2.5 border-l border-slate-200 text-xs font-semibold text-slate-600">
              <span className="w-2 h-2 rounded-full bg-[#84BD00] shrink-0" />
              India · Glide Brands
            </span>
          </a>

          {/* Primary Menu Directly in Top Header (Desktop & Tablet >= 768px) */}
          <nav
            className="hidden md:flex items-center gap-1 text-[13px] font-bold text-slate-600"
            aria-label="Primary"
          >
            {NAV_ITEMS.map((item) => {
              const active = activePage === item.id;
              return (
                <a
                  key={item.id}
                  href={item.hash}
                  onClick={(e) => handleNav(e, item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`px-3.5 py-2 rounded-full transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#0B111E] text-white'
                      : 'hover:bg-slate-100 hover:text-slate-950'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right Header Actions */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenTrunk}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-full border border-slate-200 bg-slate-50 hover:border-[#0066FF] text-xs font-bold text-slate-800 transition-colors cursor-pointer"
              aria-label={`Open Sample Kit with ${trunkCount} selected gloves`}
            >
              <PackageCheck className="w-3.5 h-3.5 text-[#0066FF]" />
              <span className="hidden sm:inline">Sample Kit</span>
              <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-[#0066FF] text-white text-[11px] font-mono">
                {trunkCount}
              </span>
            </button>
            <button
              type="button"
              onClick={onOpenTrunk}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full bg-[#0066FF] hover:bg-[#0052D4] text-white text-xs font-bold shadow-sm transition-colors cursor-pointer whitespace-nowrap"
            >
              <span className="hidden sm:inline">Become a Distributor</span>
              <span className="sm:hidden">Partner</span>
            </button>
          </div>
        </div>

        {/* Mobile / Compact Top-Header Menu Bar (< 768px, stays inside Top Header) */}
        <nav
          className="md:hidden flex items-center gap-1.5 overflow-x-auto no-scrollbar py-2 border-t border-slate-100 text-xs font-bold text-slate-600"
          aria-label="Mobile header navigation"
        >
          {NAV_ITEMS.map((item) => {
            const active = activePage === item.id;
            return (
              <a
                key={item.id}
                href={item.hash}
                onClick={(e) => handleNav(e, item.id)}
                aria-current={active ? 'page' : undefined}
                className={`px-3 py-1.5 rounded-full transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#0B111E] text-white'
                    : 'bg-slate-100/80 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
