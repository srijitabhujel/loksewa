import { ArrowRight } from 'lucide-react';
import { SubjectIcon } from '../components/SubjectIcon';
import { ALL_QUESTIONS } from '../data/questions';
import { SUBJECTS } from '../data/subjects';
import { t, UI_TEXT } from '../data/translations';
import type { Language, RoutePage } from '../types';

interface SubjectsListPageProps {
  lang: Language;
  onNavigate: (page: RoutePage) => void;
}

export function SubjectsListPage({ lang, onNavigate }: SubjectsListPageProps) {
  const go = (page: RoutePage) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-8 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-[#102A43]">
            {t(UI_TEXT.sections.exploreSubjects, lang)}
          </h1>
          <p className="mt-2 max-w-2xl text-base text-slate-600">
            {t(UI_TEXT.sections.exploreSubjectsSub, lang)}
          </p>
        </div>
        <button
          onClick={() => go({ view: 'bank' })}
          className="inline-flex h-10 shrink-0 items-center gap-2 rounded-lg bg-[#102A43] px-4 text-sm font-semibold text-white hover:bg-[#1E3A5F] whitespace-nowrap"
        >
          {t(UI_TEXT.nav.questionBank, lang)} ({ALL_QUESTIONS.length})
        </button>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {SUBJECTS.map((subj) => {
          const count = ALL_QUESTIONS.filter((q) => q.subject === subj.id).length;
          return (
            <div
              key={subj.id}
              className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:border-[#2563EB]/40 hover:shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB] transition-colors group-hover:bg-[#2563EB] group-hover:text-white">
                    <SubjectIcon name={subj.iconName} className="h-6 w-6" />
                  </div>
                  <span className="text-xs font-medium tabular-nums text-slate-500">
                    {count} {lang === 'ne' ? 'प्रश्न' : 'questions'} · {subj.notes.length}{' '}
                    {lang === 'ne' ? 'नोट्स' : 'notes'}
                  </span>
                </div>
                <h2 className="mt-5 text-xl font-bold text-[#102A43]">
                  {t(subj.name, lang)}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {t(subj.intro, lang)}
                </p>
              </div>
              <div className="mt-6 flex items-center gap-4 border-t border-slate-100 pt-4">
                <button
                  onClick={() => go({ view: 'subject', subjectId: subj.id, tab: 'notes' })}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
                >
                  {t(UI_TEXT.tabs.notes, lang)}
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  onClick={() => go({ view: 'subject', subjectId: subj.id, tab: 'practice' })}
                  className="text-sm font-medium text-slate-600 hover:text-[#102A43]"
                >
                  {t(UI_TEXT.tabs.practice, lang)}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
