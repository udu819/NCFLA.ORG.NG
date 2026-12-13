import React from 'react';
import { ArrowRight } from 'lucide-react';
import {
  ACTION_PLAN_PHASES,
  ME_INDICATORS,
  STRATEGIC_PROGRAMMES,
} from '../data/manifestoData';
import type { AppRoute } from '../components/Navbar';

interface ProgrammesPageProps {
  onNavigate: (route: AppRoute) => void;
}

export const ProgrammesPage: React.FC<ProgrammesPageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-[#FAF9F6] min-h-screen py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="max-w-3xl space-y-3 border-b border-stone-200 pb-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#11552B]">
            Sections 8, 9 & 14 · Operations & Roadmap
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#141A16]">
            Strategic Programmes & Action Plan
          </h1>
          <p className="text-base text-[#525B54] leading-relaxed">
            NCFLA’s national work is organized around six core programmes, executed through a six-phase compliance-driven timeline and evaluated via measurable quality indicators.
          </p>
        </div>

        {/* Six Strategic Programmes */}
        <section className="space-y-6">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#141A16]">
            Six Strategic Programmes
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {STRATEGIC_PROGRAMMES.map((prog) => (
              <div
                key={prog.index}
                className="bg-white border border-stone-200 p-6 sm:p-8 space-y-3"
              >
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#9E7A1E]">
                  Programme {prog.index}
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#141A16]">
                  {prog.title}
                </h3>
                <p className="text-sm sm:text-base text-[#525B54] leading-relaxed">
                  {prog.summary}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Six-Phase Implementation Timeline */}
        <section className="space-y-6">
          <div className="space-y-2 max-w-3xl">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#141A16]">
              Six-Phase Action Plan & Implementation Timeline
            </h2>
            <p className="text-sm text-[#525B54]">
              All phases operate subject to Nigerian law and INEC’s official 2026–2027 timetable; any phase conflicting with an INEC directive or court order is adjusted or suspended immediately.
            </p>
          </div>

          <div className="space-y-4">
            {ACTION_PLAN_PHASES.map((item, idx) => (
              <div
                key={item.phase}
                className="bg-white border border-stone-200 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
              >
                <div className="lg:col-span-3 space-y-1">
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#11552B]">
                    0{idx + 1} · {item.phase}
                  </p>
                  <h3 className="font-display text-xl font-semibold text-[#141A16]">
                    {item.title}
                  </h3>
                </div>

                <div className="lg:col-span-5">
                  <p className="text-sm text-[#525B54] leading-relaxed">{item.activities}</p>
                </div>

                <div className="lg:col-span-4 bg-[#FAF9F6] border border-stone-200 p-4 space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#9E7A1E]">
                    Key Deliverables
                  </p>
                  <ul className="text-xs text-[#141A16] space-y-1">
                    {item.deliverables.map((d) => (
                      <li key={d}>· {d}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Monitoring & Evaluation + Finance */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 bg-white border border-stone-200 p-6 sm:p-8 space-y-5">
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#11552B]">
                Section 14 · Monitoring & Evaluation
              </p>
              <h2 className="font-display text-2xl font-semibold text-[#141A16]">
                Organizational Quality Indicators
              </h2>
              <p className="text-sm text-[#525B54]">
                NCFLA measures performance by verifiable institutional quality and lawful civic contribution rather than inflated membership claims.
              </p>
            </div>
            <ul className="divide-y divide-stone-100 text-sm text-[#292F2B]">
              {ME_INDICATORS.map((ind, idx) => (
                <li key={idx} className="py-2.5 flex items-start gap-3">
                  <span className="font-mono text-xs text-[#9E7A1E] pt-0.5 tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{ind}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#11552B] text-white p-6 sm:p-8 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#E2C265]">
                Section 11 · Financial Transparency
              </p>
              <h3 className="font-display text-2xl font-semibold">
                Dual-Authorization Accountability
              </h3>
              <p className="text-sm text-stone-200 leading-relaxed">
                Funding derives strictly from voluntary dues, lawful donations, and permitted in-kind support. Every account requires dual authorization, quarterly NEC reporting, and independent annual audit—with zero promises of contracts, appointments, or favours.
              </p>
            </div>

            <div className="bg-white border border-stone-200 p-6 sm:p-8 space-y-4">
              <h3 className="font-display text-xl font-semibold text-[#141A16]">
                Ready to participate in Phase Two?
              </h3>
              <p className="text-sm text-[#525B54] leading-relaxed">
                Phase Two opens voluntary membership registration and zonal chapter mapping across all 36 states and the FCT.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('/register')}
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#11552B] text-white text-sm font-semibold hover:bg-[#0B391C] transition-colors cursor-pointer"
              >
                <span>Open Aspirant Registration</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
