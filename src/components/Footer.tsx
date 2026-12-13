import React from 'react';
import { Phone, Mail, ShieldCheck, FileText } from 'lucide-react';
import { ASSETS, COALITION_INFO } from '../data/manifestoData';
import type { AppRoute } from './Navbar';

interface FooterProps {
  onNavigate: (route: AppRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const go = (e: React.MouseEvent, route: AppRoute) => {
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <footer className="bg-[#0B2314] text-stone-200 border-t border-[#1C3D27]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Coalition Identity */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="bg-white p-1.5 shrink-0">
                <img
                  src={ASSETS.logo}
                  alt="NCFLA Official Logo"
                  referrerPolicy="no-referrer"
                  className="h-10 w-auto object-contain"
                />
              </div>
              <div>
                <p className="font-display text-lg font-semibold text-white">
                  {COALITION_INFO.acronym}
                </p>
                <p className="text-xs text-stone-300">
                  {COALITION_INFO.name}
                </p>
              </div>
            </div>
            <p className="text-sm text-stone-300 leading-relaxed max-w-md">
              A voluntary, nationwide, non-party civic and democratic coalition uniting former Federal House of Representatives and State House of Assembly aspirants in lawful support of President Bola Ahmed Tinubu’s 2027 re-election.
            </p>
            <p className="text-xs tracking-wider uppercase text-[#E2C265] font-medium">
              {COALITION_INFO.motto}
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-stone-400">
              Coalition Directory
            </h2>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/" onClick={(e) => go(e, '/')} className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="/manifesto" onClick={(e) => go(e, '/manifesto')} className="hover:text-white transition-colors">
                  Founding Manifesto
                </a>
              </li>
              <li>
                <a href="/leadership" onClick={(e) => go(e, '/leadership')} className="hover:text-white transition-colors">
                  Chairman & Structure
                </a>
              </li>
              <li>
                <a href="/programmes" onClick={(e) => go(e, '/programmes')} className="hover:text-white transition-colors">
                  Programmes & Action Plan
                </a>
              </li>
              <li>
                <a href="/register" onClick={(e) => go(e, '/register')} className="hover:text-white transition-colors">
                  Aspirant Registration
                </a>
              </li>
              <li>
                <a href="/contact" onClick={(e) => go(e, '/contact')} className="hover:text-white transition-colors">
                  Contact Secretariat
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Governance */}
          <div className="md:col-span-4 space-y-4">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-stone-400">
              National Secretariat Contact
            </h2>
            <div className="space-y-2.5 text-sm">
              <a
                href={COALITION_INFO.phoneHref}
                className="flex items-center gap-2.5 text-stone-200 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-[#E2C265] shrink-0" />
                <span className="tabular-nums font-medium">{COALITION_INFO.phone}</span>
              </a>
              <a
                href={COALITION_INFO.emailHref}
                className="flex items-center gap-2.5 text-stone-200 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-[#E2C265] shrink-0" />
                <span>{COALITION_INFO.email}</span>
              </a>
              <a
                href={ASSETS.manifestoPdf}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-stone-200 hover:text-white transition-colors"
              >
                <FileText className="w-4 h-4 text-[#E2C265] shrink-0" />
                <span>Founding Manifesto (December 2026 PDF)</span>
              </a>
            </div>

            <div className="pt-3 border-t border-white/10">
              <a
                href="/admin"
                onClick={(e) => go(e, '/admin')}
                className="inline-flex items-center gap-2 text-xs font-medium text-stone-300 hover:text-white transition-colors"
              >
                <ShieldCheck className="w-4 h-4 text-[#E2C265]" />
                <span>Secretariat Admin Portal</span>
              </a>
            </div>
          </div>
        </div>

        {/* Legal / Drafting Compliance Notice */}
        <div className="pt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4 text-xs text-stone-400">
          <p className="max-w-3xl leading-relaxed">
            Compliance Notice: NCFLA is a proposed independent voluntary coalition founded under Hon. (Amb) Dr. Umar Shuaibu Gwarzo. It does not present itself as an official organ of the APC, INEC, or the Federal Government unless duly authorized in writing.
          </p>
          <p className="whitespace-nowrap shrink-0 text-stone-400">
            © 2026 NCFLA · {COALITION_INFO.documentDate}
          </p>
        </div>
      </div>
    </footer>
  );
};
