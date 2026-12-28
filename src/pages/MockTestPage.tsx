import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { IQDiagram } from '../components/IQDiagram';
import { ALL_QUESTIONS, getQuestionById } from '../data/questions';
import { EXAMS, getSubjectById, SUBJECTS } from '../data/subjects';
import { t, UI_TEXT } from '../data/translations';
import type {
  Difficulty,
  ExamId,
  Language,
  MockTestResult,
  Question,
  SubjectId,
} from '../types';

const LETTERS = ['A', 'B', 'C', 'D'] as const;

type MockPhase = 'setup' | 'instructions' | 'running' | 'results' | 'review';

interface MockTestPageProps {
  lang: Language;
  onCompleteMock: (
    result: MockTestResult,
    outcomes: { questionId: string; selectedIndex: number; isCorrect: boolean; subject: SubjectId }[]
  ) => void;
}

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function MockTestPage({ lang, onCompleteMock }: MockTestPageProps) {
  const [phase, setPhase] = useState<MockPhase>('setup');
  const [examId, setExamId] = useState<ExamId | 'mixed'>('mixed');
  const [subjectId, setSubjectId] = useState<SubjectId | 'all'>('all');
  const [difficulty, setDifficulty] = useState<Difficulty | 'all'>('all');
  const [questionCount, setQuestionCount] = useState<number>(15);
  const [durationMinutes, setDurationMinutes] = useState<number>(15);
  const [negativeMarkRate, setNegativeMarkRate] = useState<number>(0);

  const [testQuestions, setTestQuestions] = useState<Question[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number | undefined>>({});
  const [markedForReview, setMarkedForReview] = useState<string[]>([]);
  const [timeLeft, setTimeLeft] = useState(0);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [result, setResult] = useState<MockTestResult | null>(null);
  const startTimeRef = useRef<number>(0);
  const submittedRef = useRef(false);

  const matchingPool = useMemo(() => {
    return ALL_QUESTIONS.filter((q) => {
      if (examId !== 'mixed' && !q.exams.includes(examId)) return false;
      if (subjectId !== 'all' && q.subject !== subjectId) return false;
      if (difficulty !== 'all' && q.difficulty !== difficulty) return false;
      return true;
    });
  }, [examId, subjectId, difficulty]);

  const finishExam = useCallback(
    (forcedAnswers?: Record<string, number | undefined>) => {
      if (submittedRef.current) return;
      submittedRef.current = true;
      setShowSubmitModal(false);

      const finalAnswers = forcedAnswers ?? answers;
      const elapsedSec = Math.max(
        1,
        Math.min(
          durationMinutes * 60,
          Math.round((Date.now() - startTimeRef.current) / 1000)
        )
      );

      let correct = 0;
      let incorrect = 0;
      let unanswered = 0;
      const breakdown: MockTestResult['subjectBreakdown'] = {};
      const outcomes: {
        questionId: string;
        selectedIndex: number;
        isCorrect: boolean;
        subject: SubjectId;
      }[] = [];

      for (const q of testQuestions) {
        if (!breakdown[q.subject]) {
          breakdown[q.subject] = { correct: 0, incorrect: 0, unanswered: 0, total: 0 };
        }
        breakdown[q.subject].total += 1;

        const chosen = finalAnswers[q.id];
        if (chosen === undefined) {
          unanswered += 1;
          breakdown[q.subject].unanswered += 1;
        } else if (chosen === q.correctIndex) {
          correct += 1;
          breakdown[q.subject].correct += 1;
          outcomes.push({
            questionId: q.id,
            selectedIndex: chosen,
            isCorrect: true,
            subject: q.subject,
          });
        } else {
          incorrect += 1;
          breakdown[q.subject].incorrect += 1;
          outcomes.push({
            questionId: q.id,
            selectedIndex: chosen,
            isCorrect: false,
            subject: q.subject,
          });
        }
      }

      const rawScore = correct - incorrect * negativeMarkRate;
      const roundedScore = Math.max(0, Math.round(rawScore * 100) / 100);
      const answeredCount = correct + incorrect;
      const accuracy =
        answeredCount > 0 ? Math.round((correct / answeredCount) * 100) : 0;

      const mockResult: MockTestResult = {
        id: `mock-${Date.now()}`,
        date: Date.now(),
        examId,
        subjectId,
        difficulty,
        durationSeconds: durationMinutes * 60,
        timeTakenSeconds: elapsedSec,
        negativeMarkRate,
        totalQuestions: testQuestions.length,
        correct,
        incorrect,
        unanswered,
        score: roundedScore,
        maxScore: testQuestions.length,
        accuracy,
        answers: { ...finalAnswers },
        questionIds: testQuestions.map((q) => q.id),
        subjectBreakdown: breakdown,
      };

      setResult(mockResult);
      setPhase('results');
      onCompleteMock(mockResult, outcomes);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [answers, durationMinutes, testQuestions, negativeMarkRate, examId, subjectId, difficulty, onCompleteMock]
  );

  // Countdown timer
  useEffect(() => {
    if (phase !== 'running') return;
    if (timeLeft <= 0) {
      finishExam();
      return;
    }
    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase, timeLeft, finishExam]);

  const prepareInstructions = () => {
    const shuffled = [...matchingPool].sort(() => Math.random() - 0.5);
    const chosen = shuffled.slice(0, Math.min(questionCount, shuffled.length));
    setTestQuestions(chosen);
    setPhase('instructions');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const startExam = (customList?: Question[]) => {
    const list = customList ?? testQuestions;
    if (list.length === 0) return;
    submittedRef.current = false;
    setTestQuestions(list);
    setAnswers({});
    setMarkedForReview([]);
    setCurrentIdx(0);
    setResult(null);
    setTimeLeft(durationMinutes * 60);
    startTimeRef.current = Date.now();
    setPhase('running');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const retryIncorrect = () => {
    if (!result) return;
    const wrongList = result.questionIds
      .map((id) => getQuestionById(id))
      .filter((q): q is Question => {
        if (!q) return false;
        const chosen = result.answers[q.id];
        return chosen !== undefined && chosen !== q.correctIndex;
      });
    if (wrongList.length === 0) return;
    startExam(wrongList);
  };

  // SETUP SCREEN
  if (phase === 'setup') {
    const maxAvail = matchingPool.length;
    return (
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 className="text-3xl font-bold tracking-tight text-[#102A43]">
              {t(UI_TEXT.nav.mock, lang)}
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
              {lang === 'ne'
                ? 'समयबद्ध अभ्यास परीक्षा दिनुहोस्। परीक्षा सकिएपछि मात्र सही उत्तर र विस्तृत व्याख्या देखाइन्छ।'
                : 'Take a timed practice examination under distraction-free conditions. Answers and explanations stay hidden until you submit.'}
            </p>
            <p className="mt-3 text-xs text-slate-500">
              {lang === 'ne'
                ? 'नोट: यी अभ्यास परीक्षाहरू मौलिक प्रश्न संग्रहमा आधारित छन् र आधिकारिक आयोगको परीक्षा ढाँचा दाबी गर्दैनन्।'
                : 'Note: Mock tests are configurable practice simulations built from our original question bank and do not claim to replicate an official PSC exam pattern.'}
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-slate-200">
              <img
                src="/src/assets/images/mock_exam_focus_1798453382799.jpg"
                alt="Illustration of an organized study desk with answer sheet, hourglass timer, pen, and logic blocks"
                className="aspect-[4/3] w-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <h2 className="text-lg font-bold text-[#102A43]">
            {lang === 'ne' ? 'परीक्षा सेटअप गर्नुहोस्' : 'Configure Your Mock Test'}
          </h2>

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600">
                {lang === 'ne' ? 'परीक्षा' : 'Examination Track'}
              </label>
              <select
                value={examId}
                onChange={(e) => setExamId(e.target.value as ExamId | 'mixed')}
                className="mt-1.5 h-11 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-[#102A43]"
              >
                <option value="mixed">{lang === 'ne' ? 'मिश्रित परीक्षा' : 'Mixed Practice'}</option>
                {EXAMS.map((ex) => (
                  <option key={ex.id} value={ex.id}>
                    {t(ex.name, lang)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600">
                {lang === 'ne' ? 'विषय' : 'Subject'}
              </label>
              <select
                value={subjectId}
                onChange={(e) => setSubjectId(e.target.value as SubjectId | 'all')}
                className="mt-1.5 h-11 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-[#102A43]"
              >
                <option value="all">{lang === 'ne' ? 'सबै विषय (मिश्रित)' : 'All Subjects (Mixed)'}</option>
                {SUBJECTS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {t(s.name, lang)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600">
                {lang === 'ne' ? 'कठिनाइ स्तर' : 'Difficulty'}
              </label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as Difficulty | 'all')}
                className="mt-1.5 h-11 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-[#102A43]"
              >
                <option value="all">{lang === 'ne' ? 'सबै स्तर' : 'All Levels'}</option>
                <option value="easy">{t(UI_TEXT.difficultyLabels.easy, lang)}</option>
                <option value="medium">{t(UI_TEXT.difficultyLabels.medium, lang)}</option>
                <option value="hard">{t(UI_TEXT.difficultyLabels.hard, lang)}</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600">
                {lang === 'ne' ? 'प्रश्न संख्या' : 'Number of Questions'}
              </label>
              <select
                value={questionCount}
                onChange={(e) => setQuestionCount(Number(e.target.value))}
                className="mt-1.5 h-11 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-[#102A43]"
              >
                {[5, 10, 15, 20, 30].map((num) => (
                  <option key={num} value={num}>
                    {num} {lang === 'ne' ? 'प्रश्न' : 'Questions'}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600">
                {lang === 'ne' ? 'समयावधि (मिनेट)' : 'Duration (Minutes)'}
              </label>
              <select
                value={durationMinutes}
                onChange={(e) => setDurationMinutes(Number(e.target.value))}
                className="mt-1.5 h-11 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-[#102A43]"
              >
                {[5, 10, 15, 20, 30, 45].map((min) => (
                  <option key={min} value={min}>
                    {min} {lang === 'ne' ? 'मिनेट' : 'Minutes'}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600">
                {lang === 'ne' ? 'नकारात्मक अंक योजना' : 'Marking Scheme'}
              </label>
              <select
                value={negativeMarkRate}
                onChange={(e) => setNegativeMarkRate(Number(e.target.value))}
                className="mt-1.5 h-11 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-[#102A43]"
              >
                <option value={0}>No negative marking (+1 / 0)</option>
                <option value={0.2}>20% deduction per wrong (+1 / −0.2)</option>
                <option value={0.25}>25% deduction per wrong (+1 / −0.25)</option>
              </select>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-6">
            <p className="text-sm text-slate-600 tabular-nums">
              {maxAvail > 0
                ? lang === 'ne'
                  ? `उपलब्ध मिल्ने प्रश्न: ${maxAvail}`
                  : `${maxAvail} matching original questions available.`
                : lang === 'ne'
                ? 'यस फिल्टरमा कुनै प्रश्न फेला परेन।'
                : 'No questions match these filters. Try broadening your selection.'}
            </p>
            <button
              onClick={prepareInstructions}
              disabled={maxAvail === 0}
              className="h-12 rounded-xl bg-[#2563EB] px-7 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500"
            >
              {lang === 'ne' ? 'निर्देशन हेर्नुहोस्' : 'Continue to Instructions'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // INSTRUCTIONS SCREEN
  if (phase === 'instructions') {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <h1 className="text-2xl font-bold text-[#102A43]">
            {lang === 'ne' ? 'परीक्षा पूर्व निर्देशनहरू' : 'Mock Test Instructions'}
          </h1>

          <div className="mt-6 grid grid-cols-3 gap-4 rounded-xl bg-slate-50 p-4 text-center">
            <div>
              <p className="text-xs text-slate-500">{lang === 'ne' ? 'प्रश्न' : 'Questions'}</p>
              <p className="mt-1 text-xl font-bold tabular-nums text-[#102A43]">
                {testQuestions.length}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">{lang === 'ne' ? 'समय' : 'Time'}</p>
              <p className="mt-1 text-xl font-bold tabular-nums text-[#102A43]">
                {durationMinutes} min
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">{lang === 'ne' ? 'गलत उत्तर' : 'Wrong Penalty'}</p>
              <p className="mt-1 text-xl font-bold tabular-nums text-[#102A43]">
                {negativeMarkRate === 0 ? 'None' : `−${negativeMarkRate}`}
              </p>
            </div>
          </div>

          <ul className="mt-6 space-y-2.5 text-sm leading-relaxed text-slate-700">
            <li>• Correct answers and explanations are hidden until the exam is submitted.</li>
            <li>• Use the numbered navigation panel to jump freely between questions.</li>
            <li>• Mark uncertain items for review so you can revisit them before submitting.</li>
            <li>• The exam automatically submits when the countdown timer reaches 00:00.</li>
            <li>• All questions in this simulation are clearly labeled Original Practice Questions.</li>
          </ul>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
            <button
              onClick={() => setPhase('setup')}
              className="rounded-lg border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              {lang === 'ne' ? 'फर्केर जानुहोस्' : 'Back to Setup'}
            </button>
            <button
              onClick={() => startExam()}
              className="rounded-lg bg-[#2563EB] px-7 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
            >
              {lang === 'ne' ? 'परीक्षा सुरु गर्नुहोस्' : 'Start Examination'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // RUNNING EXAM SCREEN
  if (phase === 'running' && testQuestions[currentIdx]) {
    const q = testQuestions[currentIdx];
    const selected = answers[q.id];
    const isMarked = markedForReview.includes(q.id);
    const answeredCount = testQuestions.filter((item) => answers[item.id] !== undefined).length;
    const lowTime = timeLeft <= 60;

    return (
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        {/* Top Exam Status Bar */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white px-5 py-3.5">
          <div className="text-sm font-semibold text-[#102A43] tabular-nums">
            Question {currentIdx + 1} of {testQuestions.length} · Answered {answeredCount}/
            {testQuestions.length}
          </div>

          <div className="flex items-center gap-4">
            <div
              className={`inline-flex items-center gap-1.5 font-mono text-base font-bold tabular-nums ${
                lowTime ? 'text-red-600' : 'text-[#102A43]'
              }`}
              aria-live="polite"
            >
              <Clock className="h-4 w-4" />
              {formatTime(timeLeft)}
            </div>
            <button
              onClick={() => setShowSubmitModal(true)}
              className="rounded-lg bg-[#102A43] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E3A5F] whitespace-nowrap"
            >
              Submit Test
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Question Area */}
          <div className="lg:col-span-8">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8">
              <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                <span>
                  {getSubjectById(q.subject)?.name.en} · {q.topic}
                </span>
                <button
                  onClick={() =>
                    setMarkedForReview((prev) =>
                      prev.includes(q.id)
                        ? prev.filter((id) => id !== q.id)
                        : [...prev, q.id]
                    )
                  }
                  className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold ${
                    isMarked
                      ? 'border-amber-300 bg-amber-50 text-amber-800'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <Flag className="h-3.5 w-3.5" />
                  {isMarked ? 'Marked' : 'Mark for Review'}
                </button>
              </div>

              <h2 className="mt-4 text-lg font-semibold leading-relaxed text-[#102A43] sm:text-xl">
                {t(q.question, lang)}
              </h2>

              {q.diagramId && <IQDiagram id={q.diagramId} />}

              <div className="mt-6 grid grid-cols-1 gap-3">
                {q.options.map((opt, idx) => {
                  const isChosen = selected === idx;
                  return (
                    <button
                      key={idx}
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                      className={`flex w-full items-center gap-4 rounded-xl border p-4 text-left transition-colors ${
                        isChosen
                          ? 'border-[#2563EB] bg-blue-50/80 ring-1 ring-[#2563EB]'
                          : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-sm font-bold ${
                          isChosen
                            ? 'bg-[#2563EB] text-white'
                            : 'bg-slate-100 text-[#102A43]'
                        }`}
                      >
                        {LETTERS[idx]}
                      </span>
                      <span className="text-base font-medium text-[#102A43]">
                        {t(opt, lang)}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
                <button
                  onClick={() => setCurrentIdx((prev) => Math.max(0, prev - 1))}
                  disabled={currentIdx === 0}
                  className="inline-flex h-10 items-center gap-1 rounded-lg border border-slate-200 px-4 text-sm font-semibold text-slate-700 disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Previous
                </button>
                <div className="flex items-center gap-3">
                  {selected !== undefined && (
                    <button
                      onClick={() =>
                        setAnswers((prev) => ({ ...prev, [q.id]: undefined }))
                      }
                      className="text-xs font-medium text-slate-500 hover:text-slate-800"
                    >
                      Clear choice
                    </button>
                  )}
                  {currentIdx < testQuestions.length - 1 ? (
                    <button
                      onClick={() =>
                        setCurrentIdx((prev) =>
                          Math.min(testQuestions.length - 1, prev + 1)
                        )
                      }
                      className="inline-flex h-10 items-center gap-1 rounded-lg bg-[#2563EB] px-5 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
                    >
                      Next
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  ) : (
                    <button
                      onClick={() => setShowSubmitModal(true)}
                      className="inline-flex h-10 items-center rounded-lg bg-[#102A43] px-5 text-sm font-semibold text-white hover:bg-[#1E3A5F]"
                    >
                      Submit Examination
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Question Palette Sidebar */}
          <aside className="lg:col-span-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <h3 className="text-sm font-bold text-[#102A43]">Question Navigation</h3>
              <div className="mt-4 grid grid-cols-5 gap-2">
                {testQuestions.map((item, idx) => {
                  const ans = answers[item.id] !== undefined;
                  const rev = markedForReview.includes(item.id);
                  const active = idx === currentIdx;
                  let cls = 'border-slate-200 bg-slate-50 text-slate-700';
                  if (rev) cls = 'border-amber-400 bg-amber-100 text-amber-900';
                  else if (ans) cls = 'border-[#2563EB] bg-blue-50 text-[#2563EB]';
                  if (active) cls += ' ring-2 ring-[#102A43]';
                  return (
                    <button
                      key={item.id}
                      onClick={() => setCurrentIdx(idx)}
                      className={`flex h-10 items-center justify-center rounded-lg border text-sm font-semibold tabular-nums transition-colors ${cls}`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
              <div className="mt-5 space-y-1.5 border-t border-slate-100 pt-4 text-xs text-slate-600">
                <p>Answered: {answeredCount}</p>
                <p>Unanswered: {testQuestions.length - answeredCount}</p>
                <p>Marked for Review: {markedForReview.length}</p>
              </div>
            </div>
          </aside>
        </div>

        {/* Submit Confirmation Modal */}
        {showSubmitModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
            <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
              <h3 className="text-lg font-bold text-[#102A43]">Submit Mock Examination?</h3>
              <p className="mt-2 text-sm text-slate-600">
                You have answered {answeredCount} of {testQuestions.length} questions.{' '}
                {testQuestions.length - answeredCount > 0 &&
                  `${testQuestions.length - answeredCount} remain unanswered.`}
              </p>
              <div className="mt-6 flex justify-end gap-3">
                <button
                  onClick={() => setShowSubmitModal(false)}
                  className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  onClick={() => finishExam()}
                  className="rounded-lg bg-[#2563EB] px-5 py-2 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
                >
                  Confirm Submit
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // RESULTS SCREEN
  if (phase === 'results' && result) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <p className="text-xs font-semibold text-[#14B8A6]">Examination Summary</p>
          <h1 className="mt-1 text-3xl font-bold text-[#102A43]">
            Score: <span className="tabular-nums text-[#2563EB]">{result.score}</span> /{' '}
            <span className="tabular-nums">{result.maxScore}</span>
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Time taken: <span className="font-mono">{formatTime(result.timeTakenSeconds)}</span> ·
            Negative marking: {result.negativeMarkRate === 0 ? 'None' : `−${result.negativeMarkRate} per wrong answer`}
          </p>

          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="rounded-xl bg-emerald-50 p-4">
              <p className="text-xs font-medium text-emerald-800">Correct</p>
              <p className="mt-1 text-2xl font-bold tabular-nums text-emerald-700">
                {result.correct}
              </p>
            </div>
            <div className="rounded-xl bg-red-50 p-4">
              <p className="text-xs font-medium text-red-800">Incorrect</p>
              <p className="mt-1 text-2xl font-bold tabular-nums text-red-700">
                {result.incorrect}
              </p>
            </div>
            <div className="rounded-xl bg-slate-100 p-4">
              <p className="text-xs font-medium text-slate-600">Unanswered</p>
              <p className="mt-1 text-2xl font-bold tabular-nums text-[#102A43]">
                {result.unanswered}
              </p>
            </div>
            <div className="rounded-xl bg-blue-50 p-4">
              <p className="text-xs font-medium text-blue-800">Accuracy</p>
              <p className="mt-1 text-2xl font-bold tabular-nums text-[#2563EB]">
                {result.accuracy}%
              </p>
            </div>
          </div>

          {/* Subject-wise Performance */}
          <div className="mt-8 border-t border-slate-100 pt-6">
            <h2 className="text-base font-bold text-[#102A43]">Subject-wise Performance</h2>
            <div className="mt-4 space-y-3">
              {Object.entries(result.subjectBreakdown).map(([subId, s]) => {
                const sub = getSubjectById(subId);
                const pct = s.total > 0 ? Math.round((s.correct / s.total) * 100) : 0;
                return (
                  <div key={subId}>
                    <div className="flex justify-between text-sm">
                      <span className="font-medium text-[#102A43]">
                        {sub ? t(sub.name, lang) : subId}
                      </span>
                      <span className="font-mono text-xs tabular-nums text-slate-600">
                        {s.correct}/{s.total} correct ({pct}%)
                      </span>
                    </div>
                    <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-[#2563EB]"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              onClick={() => setPhase('review')}
              className="rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
            >
              Review Answers
            </button>
            {result.incorrect > 0 && (
              <button
                onClick={retryIncorrect}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#102A43] hover:bg-slate-50"
              >
                <RotateCcw className="h-4 w-4" />
                Retry Incorrect Questions ({result.incorrect})
              </button>
            )}
            <button
              onClick={() => setPhase('setup')}
              className="rounded-lg bg-[#102A43] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1E3A5F]"
            >
              Take Another Test
            </button>
          </div>
        </div>
      </div>
    );
  }

  // REVIEW ANSWERS SCREEN
  if (phase === 'review' && result) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-2xl font-bold text-[#102A43]">Answer Review</h1>
          <button
            onClick={() => setPhase('results')}
            className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-[#102A43] hover:bg-slate-50"
          >
            Back to Summary
          </button>
        </div>

        <div className="space-y-5">
          {testQuestions.map((q, idx) => {
            const chosen = result.answers[q.id];
            const isCorrect = chosen === q.correctIndex;
            const isSkipped = chosen === undefined;
            return (
              <div key={q.id} className="rounded-2xl border border-slate-200 bg-white p-6">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-slate-600">
                    Q{idx + 1} · {q.topic}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 font-semibold ${
                      isSkipped
                        ? 'text-slate-500'
                        : isCorrect
                        ? 'text-emerald-700'
                        : 'text-red-700'
                    }`}
                  >
                    {isSkipped ? (
                      'Unanswered'
                    ) : isCorrect ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" /> Correct
                      </>
                    ) : (
                      <>
                        <XCircle className="h-3.5 w-3.5" /> Incorrect
                      </>
                    )}
                  </span>
                </div>

                <h3 className="mt-3 text-base font-semibold text-[#102A43]">
                  {t(q.question, lang)}
                </h3>
                {q.diagramId && <IQDiagram id={q.diagramId} />}

                <div className="mt-4 space-y-2 text-sm">
                  {q.options.map((opt, oi) => {
                    const isRight = oi === q.correctIndex;
                    const isPicked = oi === chosen;
                    return (
                      <div
                        key={oi}
                        className={`rounded-lg border px-3.5 py-2 ${
                          isRight
                            ? 'border-emerald-400 bg-emerald-50 font-semibold text-emerald-900'
                            : isPicked
                            ? 'border-red-300 bg-red-50 text-red-900'
                            : 'border-slate-200 text-slate-600'
                        }`}
                      >
                        <span className="mr-2 font-mono font-bold">{LETTERS[oi]}.</span>
                        {t(opt, lang)}
                      </div>
                    );
                  })}
                </div>

                <div className="mt-4 rounded-xl bg-slate-50 p-4 text-sm text-slate-700">
                  <span className="font-bold text-[#102A43]">Explanation: </span>
                  {t(q.explanation, lang)}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return null;
}
