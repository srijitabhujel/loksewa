import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ChevronDown, ChevronUp, ExternalLink } from 'lucide-react';
import { QuestionCard } from '../components/QuestionCard';
import { SubjectIcon } from '../components/SubjectIcon';
import { NEPAL_HISTORY_TIMELINE } from '../data/historyTimeline';
import { ALL_QUESTIONS } from '../data/questions';
import { getSubjectById } from '../data/subjects';
import { t, UI_TEXT } from '../data/translations';
import type { Difficulty, Language, RoutePage, SubjectId, UserProgressData } from '../types';

interface SubjectDetailPageProps {
  subjectId: SubjectId;
  initialTab?: 'notes' | 'practice' | 'topics';
  initialTopic?: string;
  lang: Language;
  progress: UserProgressData;
  onNavigate: (page: RoutePage) => void;
  onToggleBookmark: (questionId: string) => void;
  onRecordAttempt: (questionId: string, selected: number, isCorrect: boolean, subject: SubjectId) => void;
}

export function SubjectDetailPage({
  subjectId,
  initialTab = 'notes',
  initialTopic,
  lang,
  progress,
  onNavigate,
  onToggleBookmark,
  onRecordAttempt,
}: SubjectDetailPageProps) {
  const subject = getSubjectById(subjectId);
  const [activeTab, setActiveTab] = useState<'notes' | 'practice' | 'topics'>(initialTab);
  const [difficulty, setDifficulty] = useState<Difficulty | 'all'>('all');
  const [topicFilter, setTopicFilter] = useState<string>(initialTopic ?? 'all');
  const [qIndex, setQIndex] = useState(0);
  const [selectedMap, setSelectedMap] = useState<Record<string, number>>({});
  const [submittedMap, setSubmittedMap] = useState<Record<string, boolean>>({});
  const [openNoteIds, setOpenNoteIds] = useState<string[]>(() =>
    subject?.notes[0] ? [subject.notes[0].id] : []
  );
  const [activeEraId, setActiveEraId] = useState<string>(NEPAL_HISTORY_TIMELINE[2].id);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab, subjectId]);

  useEffect(() => {
    setTopicFilter(initialTopic ?? 'all');
    setQIndex(0);
    setDifficulty('all');
    setOpenNoteIds(subject?.notes[0] ? [subject.notes[0].id] : []);
  }, [subjectId, initialTopic, subject]);

  const subjectQuestions = useMemo(
    () => ALL_QUESTIONS.filter((q) => q.subject === subjectId),
    [subjectId]
  );

  const filteredQuestions = useMemo(() => {
    return subjectQuestions.filter((q) => {
      if (difficulty !== 'all' && q.difficulty !== difficulty) return false;
      if (topicFilter !== 'all' && q.topic !== topicFilter) return false;
      return true;
    });
  }, [subjectQuestions, difficulty, topicFilter]);

  if (!subject) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center">
        <p className="text-lg font-semibold text-[#102A43]">Subject not found.</p>
        <button
          onClick={() => onNavigate({ view: 'subjects' })}
          className="mt-4 rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white"
        >
          Back to Subjects
        </button>
      </div>
    );
  }

  const currentQuestion = filteredQuestions[qIndex] ?? filteredQuestions[0];
  const toggleNote = (id: string) => {
    setOpenNoteIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const activeEra =
    NEPAL_HISTORY_TIMELINE.find((era) => era.id === activeEraId) ?? NEPAL_HISTORY_TIMELINE[0];

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      {/* Breadcrumb back */}
      <button
        onClick={() => onNavigate({ view: 'subjects' })}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-[#102A43]"
      >
        <ArrowLeft className="h-4 w-4" />
        {t(UI_TEXT.nav.subjects, lang)}
      </button>

      {/* Subject Header */}
      <div className="mt-6 rounded-2xl border border-slate-200 bg-white overflow-hidden">
        {subjectId === 'history' && (
          <div className="relative h-44 w-full overflow-hidden border-b border-slate-200 sm:h-56">
            <img
              src="/src/assets/images/nepal_history_heritage_1798453385383.jpg"
              alt="Illustration of historic Kathmandu Valley pagoda temples and Himalayan peaks"
              className="h-full w-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        )}
        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB]">
                <SubjectIcon name={subject.iconName} className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-[#102A43] sm:text-3xl">
                  {t(subject.name, lang)}
                </h1>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                  {t(subject.intro, lang)}
                </p>
              </div>
            </div>
            <div className="text-xs font-medium text-slate-500 tabular-nums">
              {subjectQuestions.length} {lang === 'ne' ? 'अभ्यास प्रश्न' : 'practice questions'} ·{' '}
              {subject.topics.length} {lang === 'ne' ? 'शीर्षक' : 'topics'}
            </div>
          </div>

          {/* Clean Tabs */}
          <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-100 pt-5">
            {(['notes', 'practice', 'topics'] as const).map((tabKey) => (
              <button
                key={tabKey}
                onClick={() => setActiveTab(tabKey)}
                className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap ${
                  activeTab === tabKey
                    ? 'bg-[#102A43] text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80'
                }`}
              >
                {t(UI_TEXT.tabs[tabKey], lang)}
              </button>
            ))}
            {subjectId === 'iq' && (
              <button
                onClick={() => onNavigate({ view: 'iq' })}
                className="rounded-lg border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold text-[#2563EB] hover:bg-blue-100 whitespace-nowrap"
              >
                {lang === 'ne' ? 'पूर्ण आइक्यू अभ्यास खोल्नुहोस्' : 'Open Full IQ Practice Lab'}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* TAB 1: STUDY NOTES (+ Interactive Nepal History Timeline when subject === 'history') */}
      {activeTab === 'notes' && (
        <div className="mt-8 space-y-6">
          {subjectId === 'history' && (
            <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <h2 className="text-xl font-bold text-[#102A43]">
                {lang === 'ne'
                  ? 'अन्तरक्रियात्मक नेपाल इतिहास समयरेखा'
                  : 'Interactive Nepal History Timeline'}
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                {lang === 'ne'
                  ? 'मुख्य मिति, व्यक्तित्व र घटनाहरू हेर्न कुनै कालखण्ड छान्नुहोस्।'
                  : 'Select a historical era below to explore key dates, personalities, events, and facts.'}
              </p>

              {/* Era selector bar */}
              <div className="mt-5 flex flex-wrap gap-2">
                {NEPAL_HISTORY_TIMELINE.map((era) => (
                  <button
                    key={era.id}
                    onClick={() => setActiveEraId(era.id)}
                    className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors ${
                      activeEra.id === era.id
                        ? 'border-[#2563EB] bg-[#2563EB] text-white'
                        : 'border-slate-200 bg-slate-50 text-[#102A43] hover:border-slate-300'
                    }`}
                  >
                    {t(era.title, lang)}
                  </button>
                ))}
              </div>

              {/* Active Era Details */}
              <div className="mt-6 rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 sm:p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-xl font-bold text-[#102A43]">
                    {t(activeEra.title, lang)}
                  </h3>
                  <span className="font-mono text-xs font-semibold text-[#2563EB]">
                    {activeEra.period}
                  </span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
                  {t(activeEra.summary, lang)}
                </p>

                <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div>
                    <h4 className="text-sm font-bold text-[#102A43]">
                      {lang === 'ne' ? 'महत्त्वपूर्ण मितिहरू' : 'Important Dates'}
                    </h4>
                    <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
                      {activeEra.dates.map((d, i) => (
                        <li key={i} className="leading-relaxed">• {t(d, lang)}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#102A43]">
                      {lang === 'ne' ? 'प्रमुख व्यक्तित्वहरू' : 'Key Personalities'}
                    </h4>
                    <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
                      {activeEra.personalities.map((p, i) => (
                        <li key={i} className="leading-relaxed">• {t(p, lang)}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#102A43]">
                      {lang === 'ne' ? 'मुख्य घटनाहरू' : 'Major Events'}
                    </h4>
                    <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
                      {activeEra.majorEvents.map((e, i) => (
                        <li key={i} className="leading-relaxed">• {t(e, lang)}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#102A43]">
                      {lang === 'ne' ? 'महत्त्वपूर्ण तथ्यहरू' : 'Important Facts'}
                    </h4>
                    <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
                      {activeEra.importantFacts.map((f, i) => (
                        <li key={i} className="leading-relaxed">• {t(f, lang)}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {subjectQuestions.some((q) => q.topic === activeEra.relatedTopic) && (
                  <div className="mt-6 border-t border-slate-200 pt-4">
                    <button
                      onClick={() => {
                        setTopicFilter(activeEra.relatedTopic);
                        setQIndex(0);
                        setActiveTab('practice');
                      }}
                      className="rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
                    >
                      {lang === 'ne'
                        ? 'यस कालखण्डका प्रश्न अभ्यास गर्नुहोस्'
                        : `Practice ${activeEra.title.en} Questions`}
                    </button>
                  </div>
                )}
              </div>
            </section>
          )}

          {/* Expandable Study Notes */}
          <div className="space-y-4">
            {subject.notes.map((note) => {
              const isOpen = openNoteIds.includes(note.id);
              return (
                <div
                  key={note.id}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
                >
                  <button
                    onClick={() => toggleNote(note.id)}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left hover:bg-slate-50 sm:p-6"
                    aria-expanded={isOpen}
                  >
                    <div>
                      <h3 className="text-base font-bold text-[#102A43] sm:text-lg">
                        {t(note.title, lang)}
                      </h3>
                      <p className="mt-1 text-sm text-slate-600">{t(note.summary, lang)}</p>
                    </div>
                    {isOpen ? (
                      <ChevronUp className="h-5 w-5 shrink-0 text-slate-500" />
                    ) : (
                      <ChevronDown className="h-5 w-5 shrink-0 text-slate-500" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="border-t border-slate-100 px-5 py-5 sm:px-6">
                      <ul className="space-y-2.5 text-sm leading-relaxed text-slate-700">
                        {note.points.map((pt, i) => (
                          <li key={i} className="flex gap-2.5">
                            <span className="font-bold text-[#2563EB]">•</span>
                            <span>{t(pt, lang)}</span>
                          </li>
                        ))}
                      </ul>
                      {note.facts && note.facts.length > 0 && (
                        <div className="mt-4 rounded-xl bg-slate-50 p-4 text-sm text-slate-700">
                          <span className="font-semibold text-[#102A43]">
                            {lang === 'ne' ? 'उपयोगी तथ्य: ' : 'Key Tip: '}
                          </span>
                          {t(note.facts[0], lang)}
                        </div>
                      )}
                      {(note.publishedDate || note.sourceUrl) && (
                        <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-slate-500">
                          {note.publishedDate && <span>Published: {note.publishedDate}</span>}
                          {note.sourceUrl && (
                            <a
                              href={note.sourceUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-medium text-[#2563EB] hover:underline"
                            >
                              {note.sourceLabel ?? 'Official Source'}
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: PRACTICE QUESTIONS */}
      {activeTab === 'practice' && (
        <div className="mt-8">
          {/* Filters */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex flex-wrap items-center gap-2">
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
                  {diff === 'all' ? t(UI_TEXT.common.all, lang) : t(UI_TEXT.difficultyLabels[diff], lang)}
                </button>
              ))}
            </div>

            <select
              value={topicFilter}
              onChange={(e) => {
                setTopicFilter(e.target.value);
                setQIndex(0);
              }}
              aria-label="Filter by topic"
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-[#102A43]"
            >
              <option value="all">
                {lang === 'ne' ? 'सबै शीर्षकहरू' : 'All Topics'}
              </option>
              {Array.from(new Set(subjectQuestions.map((q) => q.topic))).map((tp) => (
                <option key={tp} value={tp}>
                  {tp}
                </option>
              ))}
            </select>
          </div>

          {currentQuestion ? (
            <QuestionCard
              question={currentQuestion}
              lang={lang}
              currentIndex={qIndex}
              totalCount={filteredQuestions.length}
              selectedOption={selectedMap[currentQuestion.id] ?? null}
              isSubmitted={Boolean(submittedMap[currentQuestion.id])}
              isBookmarked={progress.bookmarks.includes(currentQuestion.id)}
              onSelectOption={(idx) =>
                setSelectedMap((prev) => ({ ...prev, [currentQuestion.id]: idx }))
              }
              onSubmit={() => {
                const chosen = selectedMap[currentQuestion.id];
                if (chosen === undefined) return;
                setSubmittedMap((prev) => ({ ...prev, [currentQuestion.id]: true }));
                onRecordAttempt(
                  currentQuestion.id,
                  chosen,
                  chosen === currentQuestion.correctIndex,
                  currentQuestion.subject
                );
              }}
              onPrevious={
                qIndex > 0 ? () => setQIndex((prev) => Math.max(0, prev - 1)) : undefined
              }
              onNext={
                qIndex < filteredQuestions.length - 1
                  ? () => setQIndex((prev) => Math.min(filteredQuestions.length - 1, prev + 1))
                  : undefined
              }
              onToggleBookmark={() => onToggleBookmark(currentQuestion.id)}
            />
          ) : (
            <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
              <p className="text-base font-semibold text-[#102A43]">
                {t(UI_TEXT.common.noQuestionsFound, lang)}
              </p>
              <button
                onClick={() => {
                  setDifficulty('all');
                  setTopicFilter('all');
                }}
                className="mt-4 rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white"
              >
                {t(UI_TEXT.common.clearFilters, lang)}
              </button>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: TOPICS */}
      {activeTab === 'topics' && (
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {subject.topics.map((tp) => {
            const count = subjectQuestions.filter((q) => q.topic === tp.id).length;
            return (
              <div
                key={tp.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5"
              >
                <div>
                  <h3 className="text-base font-bold text-[#102A43]">
                    {lang === 'ne' ? tp.ne : tp.en}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500 tabular-nums">
                    {count} {lang === 'ne' ? 'अभ्यास प्रश्न' : 'practice questions'}
                  </p>
                </div>
                <button
                  onClick={() => {
                    setTopicFilter(count > 0 ? tp.id : 'all');
                    setQIndex(0);
                    setActiveTab('practice');
                  }}
                  className="mt-4 self-start text-sm font-semibold text-[#2563EB] hover:underline"
                >
                  {lang === 'ne' ? 'अभ्यास सुरु गर्नुहोस्' : 'Practice Topic'}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
