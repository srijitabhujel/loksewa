import { useState } from 'react';
import { ExternalLink, FileCheck2, Search } from 'lucide-react';
import { VERIFIED_PREVIOUS_QUESTIONS } from '../data/questions';
import { EXAMS, SUBJECTS } from '../data/subjects';
import { t, UI_TEXT } from '../data/translations';
import type { Language, RoutePage } from '../types';

interface PreviousQuestionsPageProps {
  lang: Language;
  onNavigate: (page: RoutePage) => void;
}

export function PreviousQuestionsPage({ lang, onNavigate }: PreviousQuestionsPageProps) {
  const [search, setSearch] = useState('');
  const [exam, setExam] = useState('all');
  const [year, setYear] = useState('all');
  const [subject, setSubject] = useState('all');

  const count = VERIFIED_PREVIOUS_QUESTIONS.length;

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-[#102A43]">
          {t(UI_TEXT.nav.previous, lang)}
        </h1>
        <p className="mt-2 max-w-2xl text-base text-slate-600">
          {lang === 'ne'
            ? 'यहाँ आधिकारिक स्रोतबाट प्रमाणित लोक सेवा आयोगका पुराना प्रश्नपत्रहरू मात्र राखिन्छन्।'
            : 'Dedicated archive for verified previous Public Service Commission examination questions organized by examination, year, subject, and paper.'}
        </p>
      </div>

      {/* Filters (real interactive controls) */}
      <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={
              lang === 'ne'
                ? 'वर्ष, परीक्षा वा विषय खोज्नुहोस्...'
                : 'Search verified papers by keyword or year...'
            }
            className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 pr-4 pl-10 text-sm text-[#102A43]"
          />
        </div>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <select
            value={exam}
            onChange={(e) => setExam(e.target.value)}
            aria-label="Filter by exam"
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-[#102A43]"
          >
            <option value="all">{lang === 'ne' ? 'सबै परीक्षा' : 'All Examinations'}</option>
            {EXAMS.map((ex) => (
              <option key={ex.id} value={ex.id}>
                {t(ex.name, lang)}
              </option>
            ))}
          </select>
          <select
            value={year}
            onChange={(e) => setYear(e.target.value)}
            aria-label="Filter by year"
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-[#102A43]"
          >
            <option value="all">{lang === 'ne' ? 'सबै वर्ष' : 'All Years'}</option>
            <option value="2081">2081 BS</option>
            <option value="2080">2080 BS</option>
            <option value="2079">2079 BS</option>
          </select>
          <select
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            aria-label="Filter by subject"
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-[#102A43]"
          >
            <option value="all">{lang === 'ne' ? 'सबै विषय' : 'All Subjects'}</option>
            {SUBJECTS.map((s) => (
              <option key={s.id} value={s.id}>
                {t(s.name, lang)}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Honest Empty State — Never fabricate past papers */}
      {count === 0 && (
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-8 text-center sm:p-12">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-[#2563EB]">
            <FileCheck2 className="h-7 w-7" />
          </div>
          <h2 className="mt-5 text-xl font-bold text-[#102A43]">
            {lang === 'ne'
              ? 'प्रमाणित पुराना प्रश्नपत्रहरू अझै अपलोड गरिएका छैनन्'
              : 'No Verified Previous Examination Papers Uploaded Yet'}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
            {lang === 'ne'
              ? 'इमान्दारी र शुद्धताका लागि हामी मौलिक अभ्यास प्रश्नहरूलाई कहिल्यै पुराना परीक्षाका प्रश्नका रूपमा प्रस्तुत गर्दैनौं। आधिकारिक सूचना, पाठ्यक्रम र नमुना जानकारीका लागि तलको लिंकबाट लोक सेवा आयोगको वेबसाइट हेर्नुहोस्।'
              : 'To protect accuracy and student trust, LokSewa Prep never labels original practice questions as official past examination papers. Verified official papers with source citations will appear here once reviewed.'}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="https://psc.gov.np/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#102A43] px-5 text-sm font-semibold text-white hover:bg-[#1E3A5F]"
            >
              Visit Official PSC Nepal (psc.gov.np)
              <ExternalLink className="h-4 w-4" />
            </a>
            <button
              onClick={() => onNavigate({ view: 'bank' })}
              className="inline-flex h-11 items-center rounded-lg bg-[#2563EB] px-5 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
            >
              Practice Original Question Bank
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
