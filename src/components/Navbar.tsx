import type { PageId } from '../pages/HomePage';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

const NAV_ITEMS: { id: PageId; label: string; hash: string }[] = [
  { id: 'home', label: 'Home', hash: '#/' },
  { id: 'about', label: 'About Us', hash: '#/about' },
  { id: 'applications', label: 'Applications', hash: '#/applications' },
  { id: 'products', label: 'Products', hash: '#/products' },
  { id: 'blogs', label: 'Blogs', hash: '#/blogs' },
];

export function Navbar({ activePage, onNavigate }: NavbarProps) {
  const handleNav = (e: React.MouseEvent, id: PageId) => {
    e.preventDefault();
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-xl border-b border-slate-200/80 shadow-sm">
      <div className="max-w-7xl mx-auto px-3 sm:px-6">
        {/* Main Top Header Row */}
        <div className="h-16 flex items-center justify-between gap-4">
          {/* Official SHOWA Logo */}
          <a
            href="#/"
            onClick={(e) => handleNav(e, 'home')}
            className="flex items-center shrink-0"
          >
            <img
              src="./images/showa-logo.png"
              alt="SHOWA Group — Protect Your Hands with Innovation"
              className="h-8 sm:h-9 w-auto object-contain shrink-0"
              width={136}
              height={36}
            />
          </a>

          {/* Primary Menu Directly in Top Header (Desktop & Tablet >= 768px) */}
          <nav
            className="hidden md:flex items-center gap-1.5 text-[13px] font-bold text-slate-600"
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
                  className={`px-4 py-2 rounded-full transition-colors whitespace-nowrap ${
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
