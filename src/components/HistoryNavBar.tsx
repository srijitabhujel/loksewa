import { ArrowLeft, ArrowRight, ChevronRight } from 'lucide-react';
import { getExamById, getSubjectById } from '../data/subjects';
import { t, UI_TEXT } from '../data/translations';
import type { Language, RoutePage } from '../types';

interface HistoryNavBarProps {
  route: RoutePage;
  lang: Language;
  canGoBack: boolean;
  canGoForward: boolean;
  onBack: () => void;
  onForward: () => void;
  onNavigate: (page: RoutePage) => void;
}

function getBreadcrumbs(
  route: RoutePage,
  lang: Language
): { label: string; target?: RoutePage }[] {
  const home = { label: t(UI_TEXT.nav.home, lang), target: { view: 'home' } as RoutePage };

  switch (route.view) {
    case 'home':
      return [{ label: t(UI_TEXT.nav.home, lang) }];
    case 'subjects':
      return [home, { label: t(UI_TEXT.nav.subjects, lang) }];
    case 'subject': {
      const subj = getSubjectById(route.subjectId);
      return [
        home,
        { label: t(UI_TEXT.nav.subjects, lang), target: { view: 'subjects' } },
        { label: subj ? t(subj.name, lang) : route.subjectId },
      ];
    }
    case 'exam': {
      const ex = getExamById(route.examId);
      return [home, { label: ex ? t(ex.name, lang) : route.examId }];
    }
    case 'iq':
      return [home, { label: t(UI_TEXT.nav.iq, lang) }];
    case 'bank':
      return [home, { label: t(UI_TEXT.nav.questionBank, lang) }];
    case 'mock':
      return [home, { label: t(UI_TEXT.nav.mock, lang) }];
    case 'previous':
      return [home, { label: t(UI_TEXT.nav.previous, lang) }];
    case 'revision':
      return [home, { label: t(UI_TEXT.nav.saved, lang) }];
  }
}

export function HistoryNavBar({
  route,
  lang,
  canGoBack,
  canGoForward,
  onBack,
  onForward,
  onNavigate,
}: HistoryNavBarProps) {
  if (route.view === 'home' && !canGoBack && !canGoForward) {
    return null;
  }

  const crumbs = getBreadcrumbs(route, lang);

  return (
    <div className="border-b border-slate-200/80 bg-[#F8FAFC]">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6">
        {/* Back & Forward Controls */}
        <div
          className="flex shrink-0 items-center gap-1.5"
          role="group"
          aria-label="Page history navigation"
        >
          <button
            type="button"
            onClick={onBack}
            disabled={!canGoBack}
            title={lang === 'ne' ? 'पछाडि (Alt + ←)' : 'Go Back (Alt + ←)'}
            aria-label={lang === 'ne' ? 'पछाडि जानुहोस्' : 'Go back'}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold text-[#102A43] transition-colors hover:border-slate-300 hover:bg-slate-50 disabled:cursor-not-allowed disabled:border-slate-200/70 disabled:bg-slate-100/70 disabled:text-slate-400 whitespace-nowrap"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{lang === 'ne' ? 'पछाडि' : 'Back'}</span>
          </button>
          <button
            type="button"
            onClick={onForward}
            disabled={!canGoForward}
            title={lang === 'ne' ? 'अगाडि (Alt + →)' : 'Go Forward (Alt + →)'}
            aria-label={lang === 'ne' ? 'अगाडि जानुहोस्' : 'Go forward'}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold text-[#102A43] transition-colors hover:border-slate-300 hover:bg-slate-50 disabled:cursor-not-allowed disabled:border-slate-200/70 disabled:bg-slate-100/70 disabled:text-slate-400 whitespace-nowrap"
          >
            <span className="hidden sm:inline">{lang === 'ne' ? 'अगाडि' : 'Forward'}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Clean Breadcrumb Trail */}
        <nav
          aria-label="Breadcrumb"
          className="flex min-w-0 flex-1 items-center justify-end gap-1.5 overflow-x-auto text-xs text-slate-500 sm:justify-start"
        >
          {crumbs.map((crumb, idx) => {
            const isLast = idx === crumbs.length - 1;
            return (
              <div key={`${crumb.label}-${idx}`} className="flex shrink-0 items-center gap-1.5">
                {idx > 0 && (
                  <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden="true" />
                )}
                {crumb.target && !isLast ? (
                  <button
                    onClick={() => onNavigate(crumb.target!)}
                    className="whitespace-nowrap font-medium text-slate-600 transition-colors hover:text-[#2563EB]"
                  >
                    {crumb.label}
                  </button>
                ) : (
                  <span className="truncate font-semibold text-[#102A43] whitespace-nowrap">
                    {crumb.label}
                  </span>
                )}
              </div>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
