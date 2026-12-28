import { useMemo, useState } from 'react';
import { Brain, Calculator, Shapes } from 'lucide-react';
import { QuestionCard } from '../components/QuestionCard';
import { ALL_QUESTIONS } from '../data/questions';
import { IQ_CATEGORIES } from '../data/subjects';
import { t, UI_TEXT } from '../data/translations';
import type { Difficulty, IQCategoryId, Language, SubjectId, UserProgressData } from '../types';

interface IQPracticePageProps {
  lang: Language;
  initialCategory?: IQCategoryId | 'all';
  initialTopic?: string;
  progress: UserProgressData;
  onToggleBookmark: (questionId: string) => void;
  onRecordAttempt: (questionId: string, selected: number, isCorrect: boolean, subject: SubjectId) => void;
}

export function IQPracticePage({
  lang,
  initialCategory = 'all',
  initialTopic = 'all',
  progress,
  onToggleBookmark,
  onRecordAttempt,
}: IQPracticePageProps) {
  const [category, setCategory] = useState<IQCategoryId | 'all'>(initialCategory);
  const [topic, setTopic] = useState<string>(initialTopic);
  const [difficulty, setDifficulty] = useState<Difficulty | 'all'>('all');
  const [qIndex, setQIndex] = useState(0);
  const [selectedMap, setSelectedMap] = useState<Record<string, number>>({});
  const [submittedMap, setSubmittedMap] = useState<Record<string, boolean>>({});

  const iqQuestions = useMemo(
    () => ALL_QUESTIONS.filter((q) => q.subject === 'iq'),
    []
  );

  const availableTopics = useMemo(() => {
    const base =
      category === 'all'
        ? iqQuestions
        : iqQuestions.filter((q) => q.iqCategory === category);
    return Array.from(new Set(base.map((q) => q.topic)));
  }, [iqQuestions, category]);

  const filtered = useMemo(() => {
    return iqQuestions.filter((q) => {
      if (category !== 'all' && q.iqCategory !== category) return false;
      if (topic !== 'all' && q.topic !== topic) return false;
      if (difficulty !== 'all' && q.difficulty !== difficulty) return false;
      return true;
    });
  }, [iqQuestions, category, topic, difficulty]);

  const currentQ = filtered[qIndex] ?? filtered[0];

  const handleCategoryChange = (nextCat: IQCategoryId | 'all') => {
    setCategory(nextCat);
    setTopic('all');
    setQIndex(0);
  };

  const categoryIcon = (id: IQCategoryId) => {
    if (id === 'verbal') return <Brain className="h-5 w-5" />;
    if (id === 'numerical') return <Calculator className="h-5 w-5" />;
    return <Shapes className="h-5 w-5" />;
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-[#102A43]">
          {t(UI_TEXT.nav.iq, lang)}
        </h1>
        <p className="mt-2 max-w-2xl text-base text-slate-600">
          {lang === 'ne'
            ? 'शाब्दिक, संख्यात्मक र SVG दृश्य चित्रसहितका अशाब्दिक तर्क प्रश्नहरूको अभ्यास गर्नुहोस्।'
            : 'Practice verbal, numerical, and visual non-verbal reasoning with accurate SVG diagrams and step-by-step explanations.'}
        </p>
      </div>

      {/* 3 Category Cards */}
      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
        {IQ_CATEGORIES.map((cat) => {
          const isActive = category === cat.id;
          const catCount = iqQuestions.filter((q) => q.iqCategory === cat.id).length;
          return (
            <button
              key={cat.id}
              onClick={() => handleCategoryChange(isActive ? 'all' : cat.id)}
              className={`rounded-2xl border p-5 text-left transition-all ${
                isActive
                  ? 'border-[#2563EB] bg-blue-50/70 ring-1 ring-[#2563EB]'
                  : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                    isActive
                      ? 'bg-[#2563EB] text-white'
                      : 'bg-blue-50 text-[#2563EB]'
                  }`}
                >
                  {categoryIcon(cat.id)}
                </div>
                <span className="text-xs font-semibold tabular-nums text-slate-500">
                  {catCount} {lang === 'ne' ? 'प्रश्न' : 'questions'}
                </span>
              </div>
              <h2 className="mt-4 text-base font-bold text-[#102A43]">
                {t(cat.name, lang)}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                {t(cat.desc, lang)}
              </p>
            </button>
          );
        })}
      </div>

      {/* Filter Bar */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => handleCategoryChange('all')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
              category === 'all'
                ? 'bg-[#102A43] text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {t(UI_TEXT.common.all, lang)} ({iqQuestions.length})
          </button>
          <span className="mx-1 h-4 w-px bg-slate-200" aria-hidden="true" />
          {(['all', 'easy', 'medium', 'hard'] as const).map((diff) => (
            <button
              key={diff}
              onClick={() => {
                setDifficulty(diff);
                setQIndex(0);
              }}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                difficulty === diff
                  ? 'bg-[#2563EB] text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {diff === 'all'
                ? lang === 'ne'
                  ? 'सबै स्तर'
                  : 'All Levels'
                : t(UI_TEXT.difficultyLabels[diff], lang)}
            </button>
          ))}
        </div>

        <select
          value={topic}
          onChange={(e) => {
            setTopic(e.target.value);
            setQIndex(0);
          }}
          aria-label="Filter IQ topic"
          className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-[#102A43]"
        >
          <option value="all">{lang === 'ne' ? 'सबै शीर्षकहरू' : 'All Topics'}</option>
          {availableTopics.map((tp) => (
            <option key={tp} value={tp}>
              {tp}
            </option>
          ))}
        </select>
      </div>

      {/* Distraction-free One-at-a-Time Runner */}
      <div className="mt-6">
        {currentQ ? (
          <QuestionCard
            question={currentQ}
            lang={lang}
            currentIndex={qIndex}
            totalCount={filtered.length}
            selectedOption={selectedMap[currentQ.id] ?? null}
            isSubmitted={Boolean(submittedMap[currentQ.id])}
            isBookmarked={progress.bookmarks.includes(currentQ.id)}
            headerLabel={t(UI_TEXT.nav.iq, lang)}
            onSelectOption={(idx) =>
              setSelectedMap((prev) => ({ ...prev, [currentQ.id]: idx }))
            }
            onSubmit={() => {
              const chosen = selectedMap[currentQ.id];
              if (chosen === undefined) return;
              setSubmittedMap((prev) => ({ ...prev, [currentQ.id]: true }));
              onRecordAttempt(
                currentQ.id,
                chosen,
                chosen === currentQ.correctIndex,
                currentQ.subject
              );
            }}
            onPrevious={
              qIndex > 0 ? () => setQIndex((prev) => Math.max(0, prev - 1)) : undefined
            }
            onNext={
              qIndex < filtered.length - 1
                ? () => setQIndex((prev) => Math.min(filtered.length - 1, prev + 1))
                : undefined
            }
            onToggleBookmark={() => onToggleBookmark(currentQ.id)}
          />
        ) : (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
            <p className="text-base font-semibold text-[#102A43]">
              {t(UI_TEXT.common.noQuestionsFound, lang)}
            </p>
            <button
              onClick={() => {
                setCategory('all');
                setTopic('all');
                setDifficulty('all');
              }}
              className="mt-4 rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white"
            >
              {t(UI_TEXT.common.clearFilters, lang)}
            </button>
          </div>
        )}
      </div>

      {/* Topic Directory Overview */}
      <section className="mt-14 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <h2 className="text-lg font-bold text-[#102A43]">
          {lang === 'ne' ? 'आइक्यू पाठ्यक्रम विषय सूची' : 'Complete IQ Topic Syllabus'}
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {IQ_CATEGORIES.map((cat) => (
            <div key={cat.id}>
              <h3 className="text-sm font-bold text-[#102A43]">{t(cat.name, lang)}</h3>
              <ul className="mt-3 space-y-1.5 text-sm text-slate-600">
                {cat.topics.map((tp) => {
                  const hasQ = iqQuestions.some((q) => q.topic === tp);
                  return (
                    <li key={tp}>
                      {hasQ ? (
                        <button
                          onClick={() => {
                            setCategory(cat.id);
                            setTopic(tp);
                            setDifficulty('all');
                            setQIndex(0);
                            window.scrollTo({ top: 180, behavior: 'smooth' });
                          }}
                          className="text-left font-medium text-[#2563EB] hover:underline"
                        >
                          {tp}
                        </button>
                      ) : (
                        <span className="text-slate-500">{tp}</span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
