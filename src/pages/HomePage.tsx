import React from 'react';
import { ArrowRight, Phone, Mail, FileText, ChevronRight } from 'lucide-react';
import {
  ASSETS,
  COALITION_INFO,
  GUIDING_PRINCIPLES,
  STRATEGIC_PROGRAMMES,
} from '../data/manifestoData';
import type { AppRoute } from '../components/Navbar';

interface HomePageProps {
  onNavigate: (route: AppRoute) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  return (
    <div>
      {/* Hero Split Section */}
      <section className="border-b border-stone-200 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Column: Mandate & CTA */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
              <div className="space-y-6">
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium tracking-wider uppercase text-[#11552B]">
                  <span>National Coalition of Former Legislative Aspirants</span>
                  <span aria-hidden="true">·</span>
                  <span>{COALITION_INFO.documentDate}</span>
                </div>

                <h1
                  className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold leading-[1.1] tracking-tight text-[#141A16] max-w-2xl"
                  style={{ textWrap: 'balance' }}
                >
                  Uniting Legislative Experience for National Democratic Progress.
                </h1>

                <p className="text-base sm:text-lg text-[#525B54] leading-relaxed max-w-2xl">
                  Founded under the leadership of Chairman and National Convener{' '}
                  <strong className="font-semibold text-[#141A16]">
                    {COALITION_INFO.chairman.name} ({COALITION_INFO.chairman.honors})
                  </strong>
                  , NCFLA is a voluntary, nationwide, non-party support coalition mobilizing former Federal House of Representatives and State Assembly aspirants for lawful, peaceful civic engagement in support of{' '}
                  <strong className="font-semibold text-[#141A16]">
                    President Bola Ahmed Tinubu’s 2027 re-election
                  </strong>
                  .
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate('/register')}
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#11552B] text-white text-sm font-semibold hover:bg-[#0B391C] transition-colors cursor-pointer"
                  >
                    <span>Register as Former Aspirant</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('/manifesto')}
                    className="inline-flex items-center gap-2 px-5 py-3.5 bg-white border border-stone-300 text-[#141A16] text-sm font-semibold hover:border-[#11552B] hover:text-[#11552B] transition-colors cursor-pointer"
                  >
                    <FileText className="w-4 h-4" />
                    <span>Read Founding Manifesto</span>
                  </button>
                </div>

                <div className="pt-4 border-t border-stone-200 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#525B54]">
                  <span>Motto: {COALITION_INFO.motto}</span>
                  <span aria-hidden="true">·</span>
                  <a
                    href={COALITION_INFO.phoneHref}
                    className="inline-flex items-center gap-1.5 hover:text-[#11552B] transition-colors tabular-nums"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#11552B]" />
                    <span>{COALITION_INFO.phone}</span>
                  </a>
                  <span aria-hidden="true">·</span>
                  <a
                    href={COALITION_INFO.emailHref}
                    className="inline-flex items-center gap-1.5 hover:text-[#11552B] transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#11552B]" />
                    <span>{COALITION_INFO.email}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Dual Leadership Visual */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-4 items-stretch">
              <figure className="flex flex-col bg-white border border-stone-200 overflow-hidden">
                <div className="relative flex-1 min-h-[280px] bg-stone-100 overflow-hidden">
                  <img
                    src={ASSETS.chairmanFormal}
                    alt="Hon. (Amb) Dr. Umar Shuaibu Gwarzo, Chairman and Founding National Convener of NCFLA"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <figcaption className="p-3.5 border-t border-stone-200 bg-white">
                  <p className="font-display text-sm font-semibold text-[#141A16]">
                    Hon. (Amb) Dr. Umar Shuaibu Gwarzo
                  </p>
                  <p className="text-xs text-[#525B54] mt-0.5">
                    President & National Convener
                  </p>
                </figcaption>
              </figure>

              <figure className="flex flex-col bg-white border border-stone-200 overflow-hidden">
                <div className="relative flex-1 min-h-[280px] bg-stone-100 overflow-hidden">
                  <img
                    src={ASSETS.tinubuPortrait}
                    alt="President Bola Ahmed Tinubu, GCFR"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <figcaption className="p-3.5 border-t border-stone-200 bg-white">
                  <p className="font-display text-sm font-semibold text-[#141A16]">
                    President Bola Ahmed Tinubu
                  </p>
                  <p className="text-xs text-[#525B54] mt-0.5">
                    2027 Re-Election Support Mandate
                  </p>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width 4-Column Coalition Structure Strip */}
      <section className="bg-[#11552B] text-white border-b border-[#0B391C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            <div className="space-y-1">
              <p className="font-mono text-2xl sm:text-3xl font-semibold tabular-nums text-[#E2C265]">
                36 + FCT
              </p>
              <p className="text-sm font-medium text-white">State Executive Chapters</p>
              <p className="text-xs text-stone-300">Nationwide grassroots architecture</p>
            </div>
            <div className="space-y-1">
              <p className="font-mono text-2xl sm:text-3xl font-semibold tabular-nums text-[#E2C265]">
                06
              </p>
              <p className="text-sm font-medium text-white">Geopolitical Zones</p>
              <p className="text-xs text-stone-300">Zonal Coordinating Committees</p>
            </div>
            <div className="space-y-1">
              <p className="font-mono text-2xl sm:text-3xl font-semibold tabular-nums text-[#E2C265]">
                06
              </p>
              <p className="text-sm font-medium text-white">Strategic Programmes</p>
              <p className="text-xs text-stone-300">Reconciliation, Policy & Civic Info</p>
            </div>
            <div className="space-y-1">
              <p className="font-mono text-2xl sm:text-3xl font-semibold tabular-nums text-[#E2C265]">
                2027
              </p>
              <p className="text-sm font-medium text-white">Presidential Mandate</p>
              <p className="text-xs text-stone-300">Lawful & INEC-compliant support</p>
            </div>
          </div>
        </div>
      </section>

      {/* Chairman Spotlight Section */}
      <section className="py-16 lg:py-24 bg-[#FAF9F6] border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="bg-white border border-stone-200 p-3">
                <div className="aspect-[4/5] bg-stone-100 overflow-hidden">
                  <img
                    src={ASSETS.chairmanWave}
                    alt="Chairman Hon. (Amb) Dr. Umar Shuaibu Gwarzo greeting delegates"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="pt-3 pb-1 px-1 flex items-center justify-between text-xs text-[#525B54]">
                  <span>Hon. (Amb) Dr. Umar Shuaibu Gwarzo</span>
                  <span className="font-mono">Kabo / Gwarzo</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#11552B]">
                Office of the Chairman & Founding National Convener
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl font-semibold text-[#141A16] leading-tight"
                style={{ textWrap: 'balance' }}
              >
                “Losing a party primary does not erase a person’s public service commitment or capacity to build Nigeria.”
              </h2>
              <p className="text-base text-[#525B54] leading-relaxed">
                {COALITION_INFO.chairman.summary}
              </p>
              <p className="text-base text-[#525B54] leading-relaxed">
                Under Chairman Umar Shuaibu Gwarzo’s convening leadership, NCFLA transforms post-primary disappointment into constructive national participation—inviting former Federal House of Representatives and State Assembly aspirants across party lines to place national peace, democratic stability, and responsible citizenship first.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {GUIDING_PRINCIPLES.slice(0, 4).map((principle) => (
                  <div
                    key={principle}
                    className="bg-white border border-stone-200 px-4 py-3 text-sm font-medium text-[#141A16]"
                  >
                    {principle}
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('/leadership')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#11552B] hover:text-[#0B391C] transition-colors cursor-pointer"
                >
                  <span>Explore Chairman Profile & 7-Tier Structure</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Presidential Support Mandate Showcase */}
      <section className="py-16 lg:py-24 bg-[#F2F3EF] border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#9E7A1E]">
                2027 Democratic Commitment
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl font-semibold text-[#141A16] leading-tight"
                style={{ textWrap: 'balance' }}
              >
                Principled Civic Engagement in Support of President Bola Ahmed Tinubu
              </h2>
              <p className="text-base text-[#525B54] leading-relaxed">
                {COALITION_INFO.president.declaration}
              </p>
              <div className="bg-white border border-stone-200 p-5 space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#11552B]">
                  Electoral & Constitutional Safeguard
                </p>
                <p className="text-sm text-[#525B54] leading-relaxed">
                  NCFLA operates strictly within the Constitution of the Federal Republic of Nigeria, the Electoral Act, and INEC guidelines—rejecting vote buying, hate speech, intimidation, and unverified allegations.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/programmes')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#11552B] hover:text-[#0B391C] transition-colors cursor-pointer"
              >
                <span>View 6 Strategic Programmes & 6-Phase Roadmap</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <figure className="bg-white border border-stone-200 overflow-hidden col-span-2">
                <div className="aspect-[16/9] bg-stone-100 overflow-hidden">
                  <img
                    src={ASSETS.tinubuCouncil}
                    alt="President Bola Ahmed Tinubu seated at the council desk"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <figcaption className="px-4 py-2.5 text-xs text-[#525B54] border-t border-stone-200">
                  Policy & Public Accountability Programme · Reviewing national infrastructure, economic opportunity, education, health, and security.
                </figcaption>
              </figure>
              <figure className="bg-white border border-stone-200 overflow-hidden">
                <div className="aspect-[4/3] bg-stone-100 overflow-hidden">
                  <img
                    src={ASSETS.tinubuSeal}
                    alt="President Bola Ahmed Tinubu beside Nigerian Coat of Arms"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </figure>
              <figure className="bg-white border border-stone-200 overflow-hidden">
                <div className="aspect-[4/3] bg-stone-100 overflow-hidden">
                  <img
                    src={ASSETS.tinubuAddress}
                    alt="President Bola Ahmed Tinubu addressing Nigerian citizens"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Coalition Stakeholders & Former Aspirants Network Gallery */}
      <section className="py-16 lg:py-24 bg-[#FAF9F6] border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#11552B]">
                Nationwide Consultative Network
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#141A16]">
                Former Aspirants & Founding Stakeholders
              </h2>
            </div>
            <p className="text-sm text-[#525B54] max-w-md">
              Bringing together former House of Representatives and State Assembly aspirants alongside community, youth, and women leaders across every geopolitical zone.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ASSETS.stakeholders.map((item) => (
              <figure key={item.src} className="bg-white border border-stone-200 flex flex-col">
                <div className="aspect-[4/5] bg-stone-100 overflow-hidden">
                  <img
                    src={item.src}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <figcaption className="p-4 border-t border-stone-200 space-y-1 flex-1">
                  <p className="font-display text-base font-semibold text-[#141A16]">
                    {item.title}
                  </p>
                  <p className="text-xs text-[#525B54]">{item.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Strategic Programmes Highlight + Final CTA */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#11552B]">
              Six Areas of Work
            </p>
            <h2 className="font-display text-3xl font-semibold text-[#141A16]">
              Coalition Programmes in Action
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {STRATEGIC_PROGRAMMES.map((prog) => (
              <div
                key={prog.index}
                className="bg-[#FAF9F6] border border-stone-200 p-6 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <p className="font-mono text-xs font-medium text-[#9E7A1E]">
                    {prog.index}. Programme
                  </p>
                  <h3 className="font-display text-xl font-semibold text-[#141A16]">
                    {prog.title}
                  </h3>
                  <p className="text-sm text-[#525B54] leading-relaxed">
                    {prog.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-[#0B2314] text-white p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs uppercase tracking-widest text-[#E2C265] font-semibold">
                Consent-Based Membership Enrollment
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold">
                Contested a legislative primary? Join the national directory.
              </h2>
              <p className="text-sm text-stone-300 leading-relaxed">
                Eligible former Federal House of Representatives and State House of Assembly aspirants—as well as campaign coordinators and civic associates—can enroll securely online.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('/register')}
                className="px-6 py-3.5 bg-[#C49A2D] text-[#0B2314] text-sm font-bold hover:bg-[#D7AF42] transition-colors cursor-pointer whitespace-nowrap"
              >
                Register Now
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="px-6 py-3.5 border border-white/30 text-white text-sm font-semibold hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap"
              >
                Contact Secretariat
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
