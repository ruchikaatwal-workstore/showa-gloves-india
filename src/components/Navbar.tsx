import { BookOpen, Building2, Compass, Factory, Grid3X3, PackageCheck } from 'lucide-react';
import type { PageId } from '../pages/HomePage';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  trunkCount: number;
  onOpenTrunk: () => void;
}

const NAV_ITEMS: { id: PageId; label: string; mobileLabel: string; hash: string }[] = [
  { id: 'home', label: 'Home', mobileLabel: 'Home', hash: '#/' },
  { id: 'about', label: 'About Us', mobileLabel: 'About', hash: '#/about' },
  { id: 'applications', label: 'Applications', mobileLabel: 'Apps', hash: '#/applications' },
  { id: 'products', label: 'Products', mobileLabel: 'Products', hash: '#/products' },
  { id: 'blogs', label: 'Blogs', mobileLabel: 'Blogs', hash: '#/blogs' },
];

export function Navbar({ activePage, onNavigate, trunkCount, onOpenTrunk }: NavbarProps) {
  const handleNav = (e: React.MouseEvent, id: PageId) => {
    e.preventDefault();
    onNavigate(id);
  };

  return (
    <>
      {/* Desktop & Top Floating Pill Navigation Bar */}
      <header className="sticky top-3 z-40 px-3 sm:px-6 pt-3">
        <div className="max-w-7xl mx-auto bg-white/90 backdrop-blur-xl border border-slate-200/80 shadow-bento rounded-full px-3 sm:px-5 py-2 flex items-center justify-between gap-3">
          {/* Official SHOWA Logo + Glide Brands Partner Pill */}
          <a
            href="#/"
            onClick={(e) => handleNav(e, 'home')}
            className="flex items-center gap-2.5 min-w-0 group"
          >
            <img
              src="./images/showa-logo.png"
              alt="SHOWA Group — Protect Your Hands with Innovation"
              className="h-7 sm:h-9 w-auto object-contain shrink-0"
              width={136}
              height={36}
            />
            <span className="hidden sm:inline-flex items-center gap-1.5 pl-2.5 border-l border-slate-200 text-xs font-semibold text-slate-600 truncate">
              <span className="w-2 h-2 rounded-full bg-[#84BD00] shrink-0" />
              India · Glide Brands
            </span>
          </a>

          {/* Center Navigation Links (All 5 Separate Pages) */}
          <nav className="hidden lg:flex items-center gap-1 text-[13px] font-semibold text-slate-600" aria-label="Primary">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.hash}
                onClick={(e) => handleNav(e, item.id)}
                aria-current={activePage === item.id ? 'page' : undefined}
                className={`px-3.5 py-1.5 rounded-full transition-colors ${
                  activePage === item.id
                    ? 'bg-[#0B111E] text-white'
                    : 'hover:bg-slate-100 hover:text-slate-950'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenTrunk}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-full border border-slate-200 bg-slate-50 hover:border-[#0066FF] text-xs font-bold text-slate-800 transition-colors cursor-pointer"
              aria-label={`Open Sample Kit with ${trunkCount} selected gloves`}
            >
              <PackageCheck className="w-3.5 h-3.5 text-[#0066FF]" />
              <span className="hidden xs:inline">Sample Kit</span>
              <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-[#0066FF] text-white text-[11px] font-mono">
                {trunkCount}
              </span>
            </button>
            <button
              type="button"
              onClick={onOpenTrunk}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full bg-[#0066FF] hover:bg-[#0052D4] text-white text-xs font-bold shadow-sm transition-colors cursor-pointer"
            >
              <span className="hidden sm:inline">Become a Distributor</span>
              <span className="sm:hidden">Partner</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Thumb-First Floating Bottom Navigation Dock (All 5 Pages) */}
      <nav
        aria-label="Mobile navigation"
        className="lg:hidden fixed bottom-3 inset-x-3 z-40 max-w-md mx-auto bg-[#0B111E]/95 backdrop-blur-xl text-white border border-white/10 rounded-full px-1.5 py-1.5 shadow-2xl grid grid-cols-5 gap-1"
      >
        {[
          { id: 'home' as PageId, label: 'Home', hash: '#/', Icon: Compass },
          { id: 'about' as PageId, label: 'About', hash: '#/about', Icon: Building2 },
          { id: 'applications' as PageId, label: 'Apps', hash: '#/applications', Icon: Factory },
          { id: 'products' as PageId, label: 'Products', hash: '#/products', Icon: Grid3X3 },
          { id: 'blogs' as PageId, label: 'Blogs', hash: '#/blogs', Icon: BookOpen },
        ].map(({ id, label, hash, Icon }) => {
          const active = activePage === id;
          return (
            <a
              key={id}
              href={hash}
              onClick={(e) => handleNav(e, id)}
              aria-current={active ? 'page' : undefined}
              className={`flex flex-col items-center justify-center py-1 rounded-full text-[10px] font-bold transition-colors ${
                active ? 'bg-[#0066FF] text-white' : 'text-slate-300 hover:text-white'
              }`}
            >
              <Icon className="w-3.5 h-3.5 mb-0.5" />
              {label}
            </a>
          );
        })}
      </nav>
    </>
  );
}
