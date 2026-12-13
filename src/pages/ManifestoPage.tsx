import React, { useState } from 'react';
import { FileDown, ArrowRight } from 'lucide-react';
import {
  ASSETS,
  COALITION_INFO,
  MANIFESTO_CHAPTERS,
  SPECIFIC_OBJECTIVES,
} from '../data/manifestoData';
import type { AppRoute } from '../components/Navbar';

interface ManifestoPageProps {
  onNavigate: (route: AppRoute) => void;
}

export const ManifestoPage: React.FC<ManifestoPageProps> = ({ onNavigate }) => {
  const [activeChapterId, setActiveChapterId] = useState<string>('preamble');

  const scrollToChapter = (id: string) => {
    setActiveChapterId(id);
    const el = document.getElementById(`chapter-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bg-[#FAF9F6] min-h-screen py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Document Header */}
        <header className="border-b border-stone-300 pb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-4 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#11552B]">
              <span>Proposed Founding Document</span>
              <span aria-hidden="true">·</span>
              <span>{COALITION_INFO.documentDate}</span>
              <span aria-hidden="true">·</span>
              <span>15 Pages</span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#141A16] leading-tight">
              Founding Manifesto of the National Coalition of Former Legislative Aspirants
            </h1>
            <p className="text-sm text-[#525B54]">
              Founded under <strong className="text-[#141A16]">{COALITION_INFO.chairman.name}</strong> ({COALITION_INFO.chairman.honors}) · Motto: {COALITION_INFO.motto}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={ASSETS.manifestoPdf}
              target="_blank"
              rel="noopener noreferrer"
              download="NCFLA_Founding_Manifesto_V1.pdf"
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#11552B] text-white text-sm font-semibold hover:bg-[#0B391C] transition-colors whitespace-nowrap"
            >
              <FileDown className="w-4 h-4" />
              <span>Download Full PDF</span>
            </a>
            <button
              type="button"
              onClick={() => onNavigate('/register')}
              className="inline-flex items-center gap-2 px-5 py-3 bg-white border border-stone-300 text-[#141A16] text-sm font-semibold hover:border-[#11552B] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Subscribe & Enroll</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* Two-Column Editorial Reading Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Chapter Index Rail */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 bg-white border border-stone-200 p-6 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#525B54]">
              Table of Contents
            </p>
            <nav aria-label="Manifesto Chapters" className="space-y-1">
              {MANIFESTO_CHAPTERS.map((chap) => {
                const active = activeChapterId === chap.id;
                return (
                  <button
                    key={chap.id}
                    type="button"
                    onClick={() => scrollToChapter(chap.id)}
                    className={`w-full text-left px-3 py-2 text-sm flex items-baseline gap-3 transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#11552B]/10 text-[#11552B] font-semibold'
                        : 'text-[#525B54] hover:text-[#141A16] hover:bg-stone-50'
                    }`}
                  >
                    <span className="font-mono text-xs shrink-0 w-10 text-[#9E7A1E]">
                      {chap.number}
                    </span>
                    <span className="truncate">{chap.title}</span>
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => scrollToChapter('objectives')}
                className={`w-full text-left px-3 py-2 text-sm flex items-baseline gap-3 transition-colors cursor-pointer ${
                  activeChapterId === 'objectives'
                    ? 'bg-[#11552B]/10 text-[#11552B] font-semibold'
                    : 'text-[#525B54] hover:text-[#141A16] hover:bg-stone-50'
                }`}
              >
                <span className="font-mono text-xs shrink-0 w-10 text-[#9E7A1E]">04</span>
                <span className="truncate">Aims & 12 Specific Objectives</span>
              </button>
            </nav>
          </aside>

          {/* Main Reading Column (65–75ch comfortable prose measure) */}
          <article className="lg:col-span-8 space-y-12 max-w-prose">
            {MANIFESTO_CHAPTERS.slice(0, 3).map((chap, idx) => (
              <section
                key={chap.id}
                id={`chapter-${chap.id}`}
                className="scroll-mt-24 pb-10 border-b border-stone-200 space-y-5"
              >
                <div className="space-y-1.5">
                  <p className="font-mono text-xs uppercase tracking-widest text-[#9E7A1E]">
                    Section {chap.number}
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#141A16]">
                    {chap.title}
                  </h2>
                </div>
                {chap.paragraphs.map((p, pIdx) => (
                  <p
                    key={pIdx}
                    className={`text-base text-[#292F2B] leading-[1.8] ${
                      idx === 0 && pIdx === 0
                        ? 'first-letter:text-5xl first-letter:font-display first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-[#11552B]'
                        : ''
                    }`}
                  >
                    {p}
                  </p>
                ))}
              </section>
            ))}

            {/* Section 4: Specific Objectives */}
            <section
              id="chapter-objectives"
              className="scroll-mt-24 pb-10 border-b border-stone-200 space-y-5"
            >
              <div className="space-y-1.5">
                <p className="font-mono text-xs uppercase tracking-widest text-[#9E7A1E]">
                  Section 04
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#141A16]">
                  Aims and Twelve Specific Objectives
                </h2>
              </div>
              <p className="text-base text-[#292F2B] leading-[1.8]">
                The principal aim is to establish an effective national platform through which former legislative aspirants who voluntarily support President Tinubu’s 2027 re-election can coordinate their lawful political participation.
              </p>
              <ol className="space-y-3 pt-2">
                {SPECIFIC_OBJECTIVES.map((obj, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3.5 text-sm sm:text-base text-[#292F2B] leading-relaxed bg-white border border-stone-200 p-4"
                  >
                    <span className="font-mono text-xs font-semibold text-[#11552B] pt-1 shrink-0 tabular-nums">
                      {String(index + 1).padStart(2, '0')}.
                    </span>
                    <span>{obj}</span>
                  </li>
                ))}
              </ol>
            </section>

            {/* Remaining Chapters */}
            {MANIFESTO_CHAPTERS.slice(3).map((chap) => (
              <section
                key={chap.id}
                id={`chapter-${chap.id}`}
                className={`scroll-mt-24 pb-10 border-b border-stone-200 space-y-5 ${
                  chap.id === 'drafting-note' ? 'bg-[#F2F3EF] border border-stone-300 p-6 sm:p-8' : ''
                }`}
              >
                <div className="space-y-1.5">
                  <p className="font-mono text-xs uppercase tracking-widest text-[#9E7A1E]">
                    {chap.number === 'Note' ? 'Statutory Disclaimer' : `Section ${chap.number}`}
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#141A16]">
                    {chap.title}
                  </h2>
                </div>
                {chap.paragraphs.map((p, pIdx) => (
                  <p key={pIdx} className="text-base text-[#292F2B] leading-[1.8]">
                    {p}
                  </p>
                ))}
              </section>
            ))}

            {/* Attestation Block */}
            <section className="bg-white border border-stone-200 p-6 sm:p-8 space-y-4">
              <p className="text-xs font-mono uppercase tracking-widest text-[#11552B]">
                Founding Attestation
              </p>
              <h3 className="font-display text-xl font-semibold text-[#141A16]">
                Founding National Convener & Chairman
              </h3>
              <p className="text-sm text-[#525B54] leading-relaxed">
                Proposed Founding Office: <strong className="text-[#141A16]">Hon. (Amb) Dr. Umar Shuaibu Gwarzo ({COALITION_INFO.chairman.honors})</strong> · Proposed Description: Independent national coalition of willing former legislative aspirants and supporting members · Proposed Motto: {COALITION_INFO.motto}.
              </p>
            </section>
          </article>
        </div>
      </div>
    </div>
  );
};
