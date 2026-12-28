import { ArrowLeft, ArrowRight, ExternalLink, Info } from 'lucide-react';
import { SubjectIcon } from '../components/SubjectIcon';
import { ALL_QUESTIONS } from '../data/questions';
import { getExamById, getSubjectById } from '../data/subjects';
import { t, UI_TEXT } from '../data/translations';
import type { ExamId, Language, RoutePage } from '../types';

interface ExamDetailPageProps {
  examId: ExamId;
  lang: Language;
  onNavigate: (page: RoutePage) => void;
}

export function ExamDetailPage({ examId, lang, onNavigate }: ExamDetailPageProps) {
  const exam = getExamById(examId);

  if (!exam) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center">
        <p className="text-lg font-semibold text-[#102A43]">Examination track not found.</p>
      </div>
    );
  }

  const examQuestionCount = ALL_QUESTIONS.filter((q) => q.exams.includes(examId)).length;

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <button
        onClick={() => onNavigate({ view: 'home' })}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-[#102A43]"
      >
        <ArrowLeft className="h-4 w-4" />
        {t(UI_TEXT.nav.home, lang)}
      </button>

      {/* Header card */}
      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <p className="text-xs font-semibold text-[#14B8A6]">
          {t(exam.levelLabel, lang)}
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#102A43]">
          {t(exam.name, lang)}
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
          {t(exam.summary, lang)}
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            onClick={() => onNavigate({ view: 'bank', exam: exam.id })}
            className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#2563EB] px-5 text-sm font-semibold text-white hover:bg-[#1D4ED8] whitespace-nowrap"
          >
            {lang === 'ne'
              ? `अभ्यास प्रश्नहरू (${examQuestionCount})`
              : `Practice Questions (${examQuestionCount})`}
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            onClick={() => onNavigate({ view: 'mock' })}
            className="inline-flex h-11 items-center rounded-lg border border-slate-300 bg-white px-5 text-sm font-semibold text-[#102A43] hover:bg-slate-50 whitespace-nowrap"
          >
            {t(UI_TEXT.nav.mock, lang)}
          </button>
          <a
            href={exam.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-1.5 rounded-lg border border-slate-200 px-4 text-sm font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap"
          >
            {t(UI_TEXT.common.officialPsc, lang)}
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Recommended Subjects */}
      <div className="mt-10">
        <h2 className="text-xl font-bold text-[#102A43]">
          {lang === 'ne' ? 'तयारीका प्रमुख विषयहरू' : 'Recommended Subjects'}
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {exam.subjects.map((subId) => {
            const sub = getSubjectById(subId);
            if (!sub) return null;
            return (
              <button
                key={subId}
                onClick={() => onNavigate({ view: 'subject', subjectId: subId })}
                className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-white p-4 text-left transition-colors hover:border-[#2563EB]/40"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#2563EB]">
                  <SubjectIcon name={sub.iconName} className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#102A43]">{t(sub.name, lang)}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {t(sub.shortDesc, lang)}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Study Focus */}
      <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-bold text-[#102A43]">
          {lang === 'ne' ? 'अध्ययन रणनीति' : 'Preparation Focus'}
        </h2>
        <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-700">
          {exam.prepFocus.map((item, i) => (
            <li key={i} className="flex gap-2.5">
              <span className="font-bold text-[#14B8A6]">•</span>
              <span>{t(item, lang)}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Official Notice Disclaimer */}
      <div className="mt-6 flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
        <p>{t(exam.officialNote, lang)}</p>
      </div>
    </div>
  );
}
