import { useMemo, useState } from 'react';
import { Bookmark, ChevronDown, ChevronUp, Search } from 'lucide-react';
import { IQDiagram } from '../components/IQDiagram';
import { ALL_QUESTIONS } from '../data/questions';
import { EXAMS, getSubjectById, SUBJECTS } from '../data/subjects';
import { t, UI_TEXT } from '../data/translations';
import type {
  Difficulty,
  ExamId,
  Language,
  Question,
  SubjectId,
  UserProgressData,
} from '../types';

const LETTERS = ['A', 'B', 'C', 'D'] as const;

interface QuestionBankPageProps {
  lang: Language;
  initialSubject?: SubjectId | 'all';
  initialExam?: ExamId | 'all';
  progress: UserProgressData;
  onToggleBookmark: (questionId: string) => void;
}

export function QuestionBankPage({
  lang,
  initialSubject = 'all',
  initialExam = 'all',
  progress,
  onToggleBookmark,
}: QuestionBankPageProps) {
  const [search, setSearch] = useState('');
  const [subject, setSubject] = useState<SubjectId | 'all'>(initialSubject);
  const [exam, setExam] = useState<ExamId | 'all'>(initialExam);
  const [difficulty, setDifficulty] = useState<Difficulty | 'all'>('all');
  const [sourceFilter, setSourceFilter] = useState<'all' | 'original' | 'verified-previous'>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [visibleCount, setVisibleCount] = useState(20);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ALL_QUESTIONS.filter((item) => {
      if (subject !== 'all' && item.subject !== subject) return false;
      if (exam !== 'all' && !item.exams.includes(exam)) return false;
      if (difficulty !== 'all' && item.difficulty !== difficulty) return false;
      if (sourceFilter !== 'all' && item.sourceType !== sourceFilter) return false;
      if (q) {
        const hay = [
          item.question.en,
          item.question.ne ?? '',
          item.topic,
          item.explanation.en,
          item.id,
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [search, subject, exam, difficulty, sourceFilter]);

  const clearAll = () => {
    setSearch('');
    setSubject('all');
    setExam('all');
    setDifficulty('all');
    setSourceFilter('all');
    setVisibleCount(20);
  };

  const renderCard = (item: Question) => {
    const sub = getSubjectById(item.subject);
    const isExpanded = expandedId === item.id;
    const isSaved = progress.bookmarks.includes(item.id);
    return (
      <div
        key={item.id}
        className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span className="font-semibold text-[#102A43]">
              {sub ? t(sub.name, lang) : item.subject}
            </span>
            <span aria-hidden="true">·</span>
            <span>{lang === 'ne' && item.topicNe ? item.topicNe : item.topic}</span>
            <span aria-hidden="true">·</span>
            <span>{t(UI_TEXT.difficultyLabels[item.difficulty], lang)}</span>
            <span aria-hidden="true">·</span>
            <span>
              {item.sourceType === 'verified-previous'
                ? t(UI_TEXT.common.verifiedPrevious, lang)
                : t(UI_TEXT.common.originalPractice, lang)}
            </span>
          </div>

          <button
            onClick={() => onToggleBookmark(item.id)}
            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold ${
              isSaved
                ? 'border-blue-200 bg-blue-50 text-[#2563EB]'
                : 'border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Bookmark className="h-3.5 w-3.5" fill={isSaved ? 'currentColor' : 'none'} />
            {isSaved ? t(UI_TEXT.common.bookmarked, lang) : t(UI_TEXT.common.bookmark, lang)}
          </button>
        </div>

        <h3 className="mt-3 text-base font-semibold leading-relaxed text-[#102A43] sm:text-lg">
          {t(item.question, lang)}
        </h3>

        {item.diagramId && <IQDiagram id={item.diagramId} />}

        <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {item.options.map((opt, idx) => (
            <div
              key={idx}
              className={`rounded-lg border px-3.5 py-2.5 text-sm ${
                isExpanded && idx === item.correctIndex
                  ? 'border-emerald-400 bg-emerald-50 font-semibold text-emerald-950'
                  : 'border-slate-200 bg-slate-50/60 text-slate-700'
              }`}
            >
              <span className="mr-2 font-mono font-semibold">{LETTERS[idx]}.</span>
              {t(opt, lang)}
            </div>
          ))}
        </div>

        <button
          onClick={() => setExpandedId(isExpanded ? null : item.id)}
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
        >
          {isExpanded
            ? lang === 'ne'
              ? 'उत्तर लुकाउनुहोस्'
              : 'Hide Answer & Explanation'
            : lang === 'ne'
            ? 'उत्तर र व्याख्या हेर्नुहोस्'
            : 'View Answer & Explanation'}
          {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>

        {isExpanded && (
          <div className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 text-sm">
            <p className="font-bold text-emerald-900">
              {t(UI_TEXT.common.correct, lang)}: {LETTERS[item.correctIndex]}.{' '}
              {t(item.options[item.correctIndex], lang)}
            </p>
            <p className="mt-1.5 leading-relaxed text-slate-700">
              {t(item.explanation, lang)}
            </p>
            {item.sourceNote && (
              <p className="mt-2 text-xs text-slate-500">Reference: {item.sourceNote}</p>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-[#102A43]">
            {t(UI_TEXT.nav.questionBank, lang)}
          </h1>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            {lang === 'ne'
              ? `${ALL_QUESTIONS.length} प्रमाणित मौलिक अभ्यास प्रश्नहरू खोज्नुहोस् र फिल्टर गर्नुहोस्।`
              : `Browse, search, and filter all ${ALL_QUESTIONS.length} original practice questions.`}
          </p>
        </div>
        <span className="text-xs font-medium text-slate-500 tabular-nums">
          {filtered.length} {lang === 'ne' ? 'परिणाम' : 'results'}
        </span>
      </div>

      {/* Filters Panel */}
      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t(UI_TEXT.common.searchPlaceholder, lang)}
            className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 pr-4 pl-10 text-sm text-[#102A43] placeholder:text-slate-400 focus:border-[#2563EB] focus:bg-white"
          />
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <select
            value={exam}
            onChange={(e) => setExam(e.target.value as ExamId | 'all')}
            aria-label="Filter by examination"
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
            value={subject}
            onChange={(e) => setSubject(e.target.value as SubjectId | 'all')}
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

          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value as Difficulty | 'all')}
            aria-label="Filter by difficulty"
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-[#102A43]"
          >
            <option value="all">{lang === 'ne' ? 'सबै कठिनाइ स्तर' : 'All Difficulties'}</option>
            <option value="easy">{t(UI_TEXT.difficultyLabels.easy, lang)}</option>
            <option value="medium">{t(UI_TEXT.difficultyLabels.medium, lang)}</option>
            <option value="hard">{t(UI_TEXT.difficultyLabels.hard, lang)}</option>
          </select>

          <select
            value={sourceFilter}
            onChange={(e) =>
              setSourceFilter(e.target.value as 'all' | 'original' | 'verified-previous')
            }
            aria-label="Filter by source type"
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-[#102A43]"
          >
            <option value="all">{lang === 'ne' ? 'सबै स्रोत' : 'All Sources'}</option>
            <option value="original">{t(UI_TEXT.common.originalPractice, lang)}</option>
            <option value="verified-previous">{t(UI_TEXT.common.verifiedPrevious, lang)}</option>
          </select>
        </div>

        {(search || subject !== 'all' || exam !== 'all' || difficulty !== 'all' || sourceFilter !== 'all') && (
          <div className="mt-3 flex justify-end">
            <button
              onClick={clearAll}
              className="text-xs font-semibold text-[#2563EB] hover:underline"
            >
              {t(UI_TEXT.common.clearFilters, lang)}
            </button>
          </div>
        )}
      </div>

      {/* Results List */}
      <div className="mt-6 space-y-4">
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center">
            <p className="text-base font-semibold text-[#102A43]">
              {t(UI_TEXT.common.noQuestionsFound, lang)}
            </p>
            <button
              onClick={clearAll}
              className="mt-4 rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white"
            >
              {t(UI_TEXT.common.clearFilters, lang)}
            </button>
          </div>
        ) : (
          <>
            {filtered.slice(0, visibleCount).map(renderCard)}
            {filtered.length > visibleCount && (
              <div className="pt-4 text-center">
                <button
                  onClick={() => setVisibleCount((prev) => prev + 20)}
                  className="rounded-lg border border-slate-300 bg-white px-6 py-2.5 text-sm font-semibold text-[#102A43] hover:bg-slate-50"
                >
                  {lang === 'ne'
                    ? `थप प्रश्न देखाउनुहोस् (${filtered.length - visibleCount} बाँकी)`
                    : `Load More Questions (${filtered.length - visibleCount} remaining)`}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
