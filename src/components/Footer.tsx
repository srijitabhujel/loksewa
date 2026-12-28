import { ExternalLink } from 'lucide-react';
import { SUBJECTS } from '../data/subjects';
import { t, UI_TEXT } from '../data/translations';
import type { Language, RoutePage } from '../types';

interface FooterProps {
  lang: Language;
  onNavigate: (page: RoutePage) => void;
}

export function Footer({ lang, onNavigate }: FooterProps) {
  const go = (page: RoutePage) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="mt-20 border-t border-slate-200 bg-[#102A43] text-slate-200">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand & About */}
          <div>
            <div className="flex items-center gap-2.5">
              <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <rect width="32" height="32" rx="8" fill="#1E3A5F" />
                <path d="M7 22L13.5 11L18.5 18.5L21 14.5L25 22H7Z" fill="#3B82F6" />
                <path d="M13.5 11L16.5 15.5L14 17L11.5 14.5L13.5 11Z" fill="#FFFFFF" />
                <circle cx="23.5" cy="9.5" r="2.5" fill="#14B8A6" />
              </svg>
              <span className="text-lg font-bold text-white">LokSewa Prep</span>
            </div>
            <p className="mt-2 text-xs font-medium tracking-wide text-teal-300">
              {t(UI_TEXT.tagline, lang)}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              {lang === 'ne'
                ? 'नेपालको लोक सेवा परीक्षाको स्वअध्ययनका लागि तयार पारिएको निःशुल्क र सरल शैक्षिक प्लेटफर्म।'
                : 'A free, independent self-study website built to help students across Nepal prepare calmly and accurately for civil service examinations.'}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-white">
              {lang === 'ne' ? 'द्रुत लिङ्कहरू' : 'Quick Links'}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              <li>
                <button onClick={() => go({ view: 'home' })} className="hover:text-white">
                  {t(UI_TEXT.nav.home, lang)}
                </button>
              </li>
              <li>
                <button onClick={() => go({ view: 'iq' })} className="hover:text-white">
                  {t(UI_TEXT.nav.iq, lang)}
                </button>
              </li>
              <li>
                <button onClick={() => go({ view: 'mock' })} className="hover:text-white">
                  {t(UI_TEXT.nav.mock, lang)}
                </button>
              </li>
              <li>
                <button onClick={() => go({ view: 'bank' })} className="hover:text-white">
                  {t(UI_TEXT.nav.questionBank, lang)}
                </button>
              </li>
              <li>
                <button onClick={() => go({ view: 'previous' })} className="hover:text-white">
                  {t(UI_TEXT.nav.previous, lang)}
                </button>
              </li>
              <li>
                <button onClick={() => go({ view: 'revision', tab: 'bookmarks' })} className="hover:text-white">
                  {t(UI_TEXT.nav.saved, lang)}
                </button>
              </li>
            </ul>
          </div>

          {/* Subjects */}
          <div>
            <h3 className="text-sm font-semibold text-white">
              {t(UI_TEXT.nav.subjects, lang)}
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-2.5 text-sm text-slate-300">
              {SUBJECTS.slice(0, 6).map((subj) => (
                <li key={subj.id}>
                  <button
                    onClick={() => go({ view: 'subject', subjectId: subj.id })}
                    className="hover:text-white"
                  >
                    {t(subj.name, lang)}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Official PSC Resources */}
          <div>
            <h3 className="text-sm font-semibold text-white">
              {lang === 'ne' ? 'आधिकारिक स्रोतहरू' : 'Official Resources'}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li>
                <a
                  href="https://psc.gov.np/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-teal-300 hover:text-teal-200"
                >
                  <span>Public Service Commission (psc.gov.np)</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                </a>
              </li>
              <li>
                <a
                  href="https://lawcommission.gov.np/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white"
                >
                  <span>Nepal Law Commission</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                </a>
              </li>
              <li>
                <a
                  href="https://censusnepal.cbs.gov.np/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white"
                >
                  <span>National Statistics Office</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                </a>
              </li>
            </ul>
            <p className="mt-4 text-xs leading-relaxed text-slate-400">
              {lang === 'ne'
                ? 'विज्ञापन, पाठ्यक्रम र आधिकारिक परीक्षा तालिकाका लागि सधैं लोक सेवा आयोगको वेबसाइट हेर्नुहोस्।'
                : 'Always confirm official recruitment notices, syllabuses, and exam schedules directly on psc.gov.np.'}
            </p>
          </div>
        </div>

        {/* Bottom disclaimer */}
        <div className="mt-12 border-t border-white/10 pt-6 text-xs leading-relaxed text-slate-300 sm:flex sm:items-center sm:justify-between sm:gap-6">
          <p className="font-medium">{t(UI_TEXT.common.disclaimer, lang)}</p>
          <p className="mt-2 shrink-0 text-slate-400 sm:mt-0">
            © {new Date().getFullYear()} LokSewa Prep
          </p>
        </div>
      </div>
    </footer>
  );
}
