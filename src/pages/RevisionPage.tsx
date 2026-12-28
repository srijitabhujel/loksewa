import { useEffect, useState } from 'react';
import { Bookmark, CheckCircle2, RotateCcw, Trash2, XCircle } from 'lucide-react';
import { QuestionCard } from '../components/QuestionCard';
import { getQuestionById } from '../data/questions';
import { getSubjectById } from '../data/subjects';
import { t, UI_TEXT } from '../data/translations';
import type { Language, Question, RoutePage, SubjectId, UserProgressData } from '../types';
import { computeStats } from '../utils/storage';

interface RevisionPageProps {
  lang: Language;
  initialTab?: 'bookmarks' | 'incorrect' | 'attempted' | 'progress';
  progress: UserProgressData;
  onNavigate: (page: RoutePage) => void;
  onToggleBookmark: (questionId: string) => void;
  onRecordAttempt: (questionId: string, selected: number, isCorrect: boolean, subject: SubjectId) => void;
  onClearHistory: () => void;
}

export function RevisionPage({
  lang,
  initialTab = 'bookmarks',
  progress,
  onNavigate,
  onToggleBookmark,
  onRecordAttempt,
  onClearHistory,
}: RevisionPageProps) {
  const [activeTab, setActiveTab] = useState<'bookmarks' | 'incorrect' | 'attempted' | 'progress'>(
    initialTab
  );

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [retryQueue, setRetryQueue] = useState<Question[] | null>(null);
  const [retryIndex, setRetryIndex] = useState(0);
  const [selectedMap, setSelectedMap] = useState<Record<string, number>>({});
  const [submittedMap, setSubmittedMap] = useState<Record<string, boolean>>({});

  const stats = computeStats(progress);

  const bookmarkedQuestions = progress.bookmarks
    .map((id) => getQuestionById(id))
    .filter((q): q is Question => Boolean(q));

  const incorrectQuestions = progress.incorrectIds
    .map((id) => getQuestionById(id))
    .filter((q): q is Question => Boolean(q));

  const attemptedQuestions = Object.values(progress.attempts)
    .sort((a, b) => b.timestamp - a.timestamp)
    .map((rec) => ({ rec, question: getQuestionById(rec.questionId) }))
    .filter((item): item is { rec: typeof item.rec; question: Question } =>
      Boolean(item.question)
    );

  const startRetry = (questions: Question[]) => {
    setRetryQueue(questions);
    setRetryIndex(0);
    setSelectedMap({});
    setSubmittedMap({});
  };

  if (retryQueue && retryQueue[retryIndex]) {
    const q = retryQueue[retryIndex];
    return (
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <div className="mb-5 flex items-center justify-between gap-4">
          <h1 className="text-xl font-bold text-[#102A43]">
            {lang === 'ne' ? 'पुनरावलोकन अभ्यास' : 'Revision Practice'}
          </h1>
          <button
            onClick={() => setRetryQueue(null)}
            className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Back to My Revision
          </button>
        </div>

        <QuestionCard
          question={q}
          lang={lang}
          currentIndex={retryIndex}
          totalCount={retryQueue.length}
          selectedOption={selectedMap[q.id] ?? null}
          isSubmitted={Boolean(submittedMap[q.id])}
          isBookmarked={progress.bookmarks.includes(q.id)}
          onSelectOption={(idx) => setSelectedMap((prev) => ({ ...prev, [q.id]: idx }))}
          onSubmit={() => {
            const chosen = selectedMap[q.id];
            if (chosen === undefined) return;
            setSubmittedMap((prev) => ({ ...prev, [q.id]: true }));
            onRecordAttempt(q.id, chosen, chosen === q.correctIndex, q.subject);
          }}
          onPrevious={retryIndex > 0 ? () => setRetryIndex((i) => i - 1) : undefined}
          onNext={
            retryIndex < retryQueue.length - 1
              ? () => setRetryIndex((i) => i + 1)
              : undefined
          }
          onToggleBookmark={() => onToggleBookmark(q.id)}
        />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-[#102A43]">
            {t(UI_TEXT.nav.saved, lang)}
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            {t(UI_TEXT.sections.yourProgressSub, lang)}
          </p>
        </div>

        {(stats.uniqueAttempted > 0 || stats.bookmarksCount > 0 || stats.mockCompleted > 0) && (
          <button
            onClick={() => setShowClearConfirm(true)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-white px-3.5 py-2 text-xs font-semibold text-red-700 hover:bg-red-50"
          >
            <Trash2 className="h-3.5 w-3.5" />
            {lang === 'ne' ? 'इतिहास हटाउनुहोस्' : 'Clear History'}
          </button>
        )}
      </div>

      {/* Tabs */}
      <div className="mt-6 flex flex-wrap gap-2">
        {[
          { id: 'bookmarks' as const, label: `${lang === 'ne' ? 'बुकमार्क गरिएका' : 'Bookmarked'} (${bookmarkedQuestions.length})` },
          { id: 'incorrect' as const, label: `${lang === 'ne' ? 'गलत उत्तरहरू' : 'Incorrect'} (${incorrectQuestions.length})` },
          { id: 'attempted' as const, label: `${lang === 'ne' ? 'अभ्यास इतिहास' : 'Attempted'} (${attemptedQuestions.length})` },
          { id: 'progress' as const, label: lang === 'ne' ? 'सिकाइ प्रगति' : 'Progress Summary' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap ${
              activeTab === tab.id
                ? 'bg-[#102A43] text-white'
                : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* BOOKMARKS TAB */}
      {activeTab === 'bookmarks' && (
        <div className="mt-6 space-y-4">
          {bookmarkedQuestions.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
              <Bookmark className="mx-auto h-8 w-8 text-slate-300" />
              <p className="mt-3 text-base font-semibold text-[#102A43]">
                {lang === 'ne' ? 'कुनै प्रश्न सुरक्षित गरिएको छैन' : 'No bookmarked questions yet'}
              </p>
              <button
                onClick={() => onNavigate({ view: 'iq' })}
                className="mt-4 rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white"
              >
                {t(UI_TEXT.nav.startPractice, lang)}
              </button>
            </div>
          ) : (
            <>
              <div className="flex justify-end">
                <button
                  onClick={() => startRetry(bookmarkedQuestions)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
                >
                  <RotateCcw className="h-4 w-4" />
                  Practice Saved Questions
                </button>
              </div>
              {bookmarkedQuestions.map((q) => (
                <div key={q.id} className="rounded-2xl border border-slate-200 bg-white p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-medium text-slate-500">
                        {getSubjectById(q.subject)?.name.en} · {q.topic}
                      </p>
                      <h3 className="mt-1.5 text-base font-semibold text-[#102A43]">
                        {t(q.question, lang)}
                      </h3>
                      <p className="mt-2 text-sm text-emerald-800">
                        <strong>Answer:</strong> {t(q.options[q.correctIndex], lang)}
                      </p>
                      <p className="mt-1 text-sm text-slate-600">{t(q.explanation, lang)}</p>
                    </div>
                    <button
                      onClick={() => onToggleBookmark(q.id)}
                      className="shrink-0 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </>
          )}
        </div>
      )}

      {/* INCORRECT TAB */}
      {activeTab === 'incorrect' && (
        <div className="mt-6 space-y-4">
          {incorrectQuestions.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
              <CheckCircle2 className="mx-auto h-8 w-8 text-emerald-500" />
              <p className="mt-3 text-base font-semibold text-[#102A43]">
                {lang === 'ne'
                  ? 'अहिले गलत उत्तर गरिएका प्रश्न छैनन्'
                  : 'No incorrect questions to revise right now'}
              </p>
            </div>
          ) : (
            <>
              <div className="flex justify-end">
                <button
                  onClick={() => startRetry(incorrectQuestions)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
                >
                  <RotateCcw className="h-4 w-4" />
                  Retry Incorrect ({incorrectQuestions.length})
                </button>
              </div>
              {incorrectQuestions.map((q) => (
                <div key={q.id} className="rounded-2xl border border-red-200/80 bg-white p-5">
                  <p className="text-xs font-medium text-slate-500">
                    {getSubjectById(q.subject)?.name.en} · {q.topic}
                  </p>
                  <h3 className="mt-1.5 text-base font-semibold text-[#102A43]">
                    {t(q.question, lang)}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-emerald-800">
                    Correct Answer: {t(q.options[q.correctIndex], lang)}
                  </p>
                  <p className="mt-1 text-sm text-slate-600">{t(q.explanation, lang)}</p>
                </div>
              ))}
            </>
          )}
        </div>
      )}

      {/* ATTEMPTED HISTORY TAB */}
      {activeTab === 'attempted' && (
        <div className="mt-6 space-y-3">
          {attemptedQuestions.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
              <p className="text-base font-semibold text-[#102A43]">
                No attempted questions recorded yet.
              </p>
            </div>
          ) : (
            attemptedQuestions.map(({ rec, question }) => (
              <div
                key={rec.questionId}
                className="flex items-start justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4"
              >
                <div>
                  <p className="text-xs text-slate-500">
                    {getSubjectById(question.subject)?.name.en} · {question.topic}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#102A43]">
                    {t(question.question, lang)}
                  </p>
                </div>
                <span
                  className={`inline-flex shrink-0 items-center gap-1 text-xs font-semibold ${
                    rec.isCorrect ? 'text-emerald-700' : 'text-red-700'
                  }`}
                >
                  {rec.isCorrect ? (
                    <>
                      <CheckCircle2 className="h-4 w-4" /> Correct
                    </>
                  ) : (
                    <>
                      <XCircle className="h-4 w-4" /> Incorrect
                    </>
                  )}
                </span>
              </div>
            ))
          )}
        </div>
      )}

      {/* PROGRESS SUMMARY TAB */}
      {activeTab === 'progress' && (
        <div className="mt-6 space-y-6">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <p className="text-xs font-medium text-slate-500">Questions Attempted</p>
              <p className="mt-2 text-2xl font-bold tabular-nums text-[#102A43]">
                {stats.uniqueAttempted}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <p className="text-xs font-medium text-slate-500">Correct Answers</p>
              <p className="mt-2 text-2xl font-bold tabular-nums text-emerald-700">
                {stats.correctCount}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <p className="text-xs font-medium text-slate-500">Accuracy</p>
              <p className="mt-2 text-2xl font-bold tabular-nums text-[#2563EB]">
                {stats.accuracy}%
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <p className="text-xs font-medium text-slate-500">Mock Tests Completed</p>
              <p className="mt-2 text-2xl font-bold tabular-nums text-[#102A43]">
                {stats.mockCompleted}
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-base font-bold text-[#102A43]">Subject-wise Progress</h2>
            {Object.keys(stats.subjectStats).length === 0 ? (
              <p className="mt-3 text-sm text-slate-500">
                Practice questions to see your real accuracy by subject.
              </p>
            ) : (
              <div className="mt-4 space-y-4">
                {Object.entries(stats.subjectStats).map(([subId, s]) => {
                  const sub = getSubjectById(subId);
                  return (
                    <div key={subId}>
                      <div className="flex justify-between text-sm">
                        <span className="font-medium text-[#102A43]">
                          {sub ? t(sub.name, lang) : subId}
                        </span>
                        <span className="font-mono text-xs tabular-nums text-slate-600">
                          {s.correct}/{s.attempted} ({s.accuracy}%)
                        </span>
                      </div>
                      <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                        <div
                          className={`h-full rounded-full ${
                            s.accuracy < 70 ? 'bg-amber-500' : 'bg-[#14B8A6]'
                          }`}
                          style={{ width: `${s.accuracy}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Inline Clear Confirmation Modal */}
      {showClearConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <h3 className="text-lg font-bold text-[#102A43]">Clear Revision History?</h3>
            <p className="mt-2 text-sm text-slate-600">
              This will permanently remove your saved bookmarks, attempted question records, and mock test history from this device.
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setShowClearConfirm(false)}
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  onClearHistory();
                  setShowClearConfirm(false);
                }}
                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
              >
                Clear Everything
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
