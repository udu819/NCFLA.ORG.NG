import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ASSETS } from '../data/manifestoData';

export type AppRoute =
  | '/'
  | '/manifesto'
  | '/leadership'
  | '/programmes'
  | '/register'
  | '/contact'
  | '/admin';

interface NavbarProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
}

const NAV_LINKS: { label: string; route: AppRoute }[] = [
  { label: 'Home', route: '/' },
  { label: 'Manifesto', route: '/manifesto' },
  { label: 'Leadership', route: '/leadership' },
  { label: 'Programmes', route: '/programmes' },
  { label: 'Contact', route: '/contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ currentRoute, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (route: AppRoute) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF9F6]/95 backdrop-blur-sm border-b border-stone-200/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('/');
          }}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#11552B] focus-visible:outline-offset-4"
        >
          <img
            src={ASSETS.logo}
            alt="NCFLA Emblem"
            referrerPolicy="no-referrer"
            className="h-9 w-auto object-contain shrink-0"
          />
          <span className="font-display text-lg font-bold tracking-tight text-[#11552B] whitespace-nowrap shrink-0">
            NCFLA
          </span>
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#525B54]"
        >
          {NAV_LINKS.map((item) => {
            const active = currentRoute === item.route;
            return (
              <a
                key={item.route}
                href={item.route}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.route);
                }}
                className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#11552B] ${
                  active
                    ? 'text-[#11552B] border-[#11552B] font-semibold'
                    : 'border-transparent hover:text-[#141A16] hover:border-stone-300'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary CTA button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('/register')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#11552B] hover:bg-[#0B391C] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#11552B] focus-visible:outline-offset-2"
          >
            Register
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2.5 text-[#141A16] hover:bg-stone-200/60 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-[#FAF9F6] border-b border-stone-200 px-4 py-4 space-y-1">
          {NAV_LINKS.map((item) => {
            const active = currentRoute === item.route;
            return (
              <a
                key={item.route}
                href={item.route}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.route);
                }}
                className={`block px-3 py-2.5 text-sm font-medium transition-colors ${
                  active
                    ? 'bg-[#11552B]/10 text-[#11552B] font-semibold'
                    : 'text-[#141A16] hover:bg-stone-100'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <a
            href="/register"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/register');
            }}
            className="block px-3 py-2.5 text-sm font-semibold text-white bg-[#11552B] text-center mt-2"
          >
            Aspirant Registration
          </a>
          <a
            href="/admin"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/admin');
            }}
            className="block px-3 py-2.5 text-sm font-medium text-[#525B54] hover:text-[#141A16] border-t border-stone-200 mt-2 pt-3"
          >
            Secretariat Admin Portal
          </a>
        </div>
      )}
    </header>
  );
};
