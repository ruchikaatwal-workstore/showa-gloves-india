import { Briefcase, Compass, Grid3X3, MapPin, PackageCheck } from 'lucide-react';

interface NavbarProps {
  trunkCount: number;
  onOpenTrunk: () => void;
  activeSection: string;
}

export function Navbar({ trunkCount, onOpenTrunk, activeSection }: NavbarProps) {
  return (
    <>
      {/* Desktop & Top Floating Pill Navigation Bar (Theme 04 Kinetic Bento Signature) */}
      <header className="sticky top-3 z-40 px-3 sm:px-6 pt-3">
        <div className="max-w-7xl mx-auto bg-white/85 backdrop-blur-xl border border-slate-200/80 shadow-bento rounded-full px-3 sm:px-5 py-2 flex items-center justify-between gap-3">
          {/* Official SHOWA Logo + Glide Brands Partner Pill */}
          <a href="#top" className="flex items-center gap-2.5 min-w-0 group">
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

          {/* Center Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 text-[13px] font-semibold text-slate-600" aria-label="Primary">
            {[
              { href: '#showroom', label: 'Overview' },
              { href: '#walkthrough', label: 'Applications' },
              { href: '#catalog', label: 'Products' },
              { href: '#trial', label: '4-Week Trial' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`px-3.5 py-1.5 rounded-full transition-colors ${
                  activeSection === item.href.slice(1)
                    ? 'bg-slate-900 text-white'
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

      {/* 99% Mobile Thumb-First Floating Bottom Action Dock (matches 04-kinetic-bento-mobile.jpg) */}
      <nav
        aria-label="Mobile quick dock"
        className="lg:hidden fixed bottom-3 inset-x-3 z-40 max-w-md mx-auto bg-[#0B111E]/95 backdrop-blur-xl text-white border border-white/10 rounded-full px-2 py-1.5 shadow-2xl grid grid-cols-4 gap-1"
      >
        <a
          href="#showroom"
          className="flex flex-col items-center justify-center py-1 rounded-full text-[11px] font-semibold text-slate-300 hover:text-white transition-colors"
        >
          <Compass className="w-4 h-4 mb-0.5" />
          Explore
        </a>
        <a
          href="#walkthrough"
          className="flex flex-col items-center justify-center py-1 rounded-full text-[11px] font-semibold text-slate-300 hover:text-white transition-colors"
        >
          <MapPin className="w-4 h-4 mb-0.5" />
          Walkthrough
        </a>
        <a
          href="#catalog"
          className="flex flex-col items-center justify-center py-1 rounded-full text-[11px] font-semibold text-slate-300 hover:text-white transition-colors"
        >
          <Grid3X3 className="w-4 h-4 mb-0.5" />
          Products
        </a>
        <button
          type="button"
          onClick={onOpenTrunk}
          className="flex flex-col items-center justify-center py-1 rounded-full text-[11px] font-bold bg-[#0066FF] text-white cursor-pointer relative"
        >
          <Briefcase className="w-4 h-4 mb-0.5" />
          Partner ({trunkCount})
        </button>
      </nav>
    </>
  );
}
