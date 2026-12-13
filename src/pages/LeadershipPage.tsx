import React, { useState } from 'react';
import {
  ASSETS,
  COALITION_INFO,
  NEC_OFFICES,
  ORGANIZATIONAL_TIERS,
} from '../data/manifestoData';
import type { AppRoute } from '../components/Navbar';

interface LeadershipPageProps {
  onNavigate: (route: AppRoute) => void;
}

export const LeadershipPage: React.FC<LeadershipPageProps> = ({ onNavigate }) => {
  const [selectedTierCode, setSelectedTierCode] = useState<string>('Tier A');

  return (
    <div className="bg-[#FAF9F6] min-h-screen py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Page Header */}
        <div className="max-w-3xl space-y-3 border-b border-stone-200 pb-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#11552B]">
            Sections 6 & 7 · Governance & Leadership
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#141A16]">
            Coalition Chairman & Organizational Structure
          </h1>
          <p className="text-base text-[#525B54] leading-relaxed">
            Meet the Founding National Convener and Chairman leading NCFLA’s interim steering process, and inspect the seven-tier nationwide governance architecture.
          </p>
        </div>

        {/* Chairman Biography & Portraits */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start bg-white border border-stone-200 p-6 sm:p-10">
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            <figure className="col-span-2 bg-stone-100 border border-stone-200 overflow-hidden">
              <div className="aspect-[4/5]">
                <img
                  src={ASSETS.chairmanFormal}
                  alt="Hon. (Amb) Dr. Umar Shuaibu Gwarzo formal portrait"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <figcaption className="px-4 py-2.5 bg-[#FAF9F6] border-t border-stone-200 text-xs text-[#525B54]">
                Hon. (Amb) Dr. Umar Shuaibu Gwarzo · Chairman & Founding National Convener
              </figcaption>
            </figure>
            <figure className="col-span-2 bg-stone-100 border border-stone-200 overflow-hidden">
              <div className="aspect-[16/10]">
                <img
                  src={ASSETS.chairmanWave}
                  alt="Hon. (Amb) Dr. Umar Shuaibu Gwarzo greeting members"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </figure>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-mono uppercase tracking-widest text-[#9E7A1E]">
                {COALITION_INFO.chairman.honors}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#141A16]">
                {COALITION_INFO.chairman.name}
              </h2>
              <p className="text-base font-medium text-[#11552B]">
                {COALITION_INFO.chairman.title}
              </p>
            </div>

            <div className="space-y-4 text-base text-[#292F2B] leading-relaxed">
              <p>
                Hon. Alhaji (Amb) Dr. Umar Shuaibu Gwarzo is a Nigerian public servant, former legislative aspirant for the{' '}
                <strong className="font-semibold">Kabo/Gwarzo Federal Constituency</strong> seat in the House of Representatives under the National Democratic Congress (NDC), and the initiator of the National Coalition of Former Legislative Aspirants (NCFLA).
              </p>
              <p>
                Declaring his readiness to collaborate with the All Progressives Congress (APC) and willing democratic stakeholders across party lines, Chairman Gwarzo framed his transition from seeking a legislative nomination to supporting President Bola Ahmed Tinubu’s 2027 re-election as a principled, voluntary commitment to national stability and constructive citizenship.
              </p>
              <p>
                Pending the inaugural National Convention where permanent national officers are elected or confirmed, he serves as Founding National Convener—providing strategic direction, convening nationwide consultations, facilitating inter-party dialogue, and supervising the interim steering committee responsible for draft governing rules, membership verification, and convention preparation.
              </p>
            </div>

            <div className="bg-[#FAF9F6] border border-stone-200 p-5 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#11552B]">
                Chairman’s Core Call to Former Aspirants
              </p>
              <p className="text-sm text-[#525B54] italic font-display">
                “Place national peace, democratic stability, and responsible citizenship above personal grievances arising from primary elections. The loss of a nomination contest should become an opportunity for cooperation, policy engagement, and continued service.”
              </p>
            </div>
          </div>
        </section>

        {/* Presidential Support Section */}
        <section className="bg-[#0B2314] text-white p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 grid grid-cols-2 gap-3">
            <div className="aspect-[3/4] overflow-hidden border border-white/15">
              <img
                src={ASSETS.tinubuPortrait}
                alt="President Bola Ahmed Tinubu official portrait"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="aspect-[3/4] overflow-hidden border border-white/15">
              <img
                src={ASSETS.tinubuAddress}
                alt="President Bola Ahmed Tinubu addressing citizens"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#E2C265]">
              {COALITION_INFO.president.mandate}
            </p>
            <h2 className="font-display text-3xl font-semibold">
              {COALITION_INFO.president.name}
            </h2>
            <p className="text-sm sm:text-base text-stone-300 leading-relaxed">
              {COALITION_INFO.president.declaration}
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('/register')}
                className="px-6 py-3 bg-[#C49A2D] text-[#0B2314] text-sm font-bold hover:bg-[#D7AF42] transition-colors cursor-pointer"
              >
                Join the 2027 Coalition Network
              </button>
            </div>
          </div>
        </section>

        {/* 7-Tier Organizational Structure */}
        <section className="space-y-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#11552B]">
              Section 6 · Tiered Architecture
            </p>
            <h2 className="font-display text-3xl font-semibold text-[#141A16]">
              Seven-Tier National Structure
            </h2>
            <p className="text-sm text-[#525B54]">
              Designed to guarantee balanced federal representation so no single state, zone, party background, or interest group dominates decision-making.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-2">
              {ORGANIZATIONAL_TIERS.map((tier) => {
                const active = selectedTierCode === tier.code;
                return (
                  <button
                    key={tier.code}
                    type="button"
                    onClick={() => setSelectedTierCode(tier.code)}
                    className={`w-full text-left p-4 border transition-colors cursor-pointer flex items-center justify-between gap-4 ${
                      active
                        ? 'bg-[#11552B] text-white border-[#11552B]'
                        : 'bg-white text-[#141A16] border-stone-200 hover:border-[#11552B]'
                    }`}
                  >
                    <div>
                      <p className={`text-xs font-mono ${active ? 'text-[#E2C265]' : 'text-[#9E7A1E]'}`}>
                        {tier.code}
                      </p>
                      <p className="font-display text-lg font-semibold">{tier.title}</p>
                    </div>
                    <span className={`text-xs ${active ? 'text-stone-200' : 'text-[#525B54]'}`}>
                      {tier.scope}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 bg-white border border-stone-200 p-8 space-y-6">
              {(() => {
                const activeTier =
                  ORGANIZATIONAL_TIERS.find((t) => t.code === selectedTierCode) ||
                  ORGANIZATIONAL_TIERS[0];
                return (
                  <>
                    <div className="space-y-1 border-b border-stone-200 pb-4">
                      <p className="font-mono text-xs uppercase tracking-widest text-[#9E7A1E]">
                        {activeTier.code} · {activeTier.scope}
                      </p>
                      <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#141A16]">
                        {activeTier.title}
                      </h3>
                    </div>
                    <p className="text-base text-[#292F2B] leading-relaxed">
                      {activeTier.description}
                    </p>
                    <div className="bg-[#FAF9F6] border border-stone-200 p-4 text-xs text-[#525B54] leading-relaxed">
                      All offices across the seven tiers carry defined terms, reporting lines, financial accountability responsibilities, and due-process procedures for removal or replacement.
                    </div>
                  </>
                );
              })()}
            </div>
          </div>
        </section>

        {/* National Executive Council Offices */}
        <section className="space-y-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#11552B]">
              National Executive Council (NEC)
            </p>
            <h2 className="font-display text-3xl font-semibold text-[#141A16]">
              Executive Offices & Directorate Mandates
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {NEC_OFFICES.map((item) => (
              <div key={item.office} className="bg-white border border-stone-200 p-5 space-y-2">
                <h3 className="font-display text-lg font-semibold text-[#141A16]">
                  {item.office}
                </h3>
                <p className="text-sm text-[#525B54] leading-relaxed">{item.mandate}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
