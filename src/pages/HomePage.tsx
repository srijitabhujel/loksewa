import { useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, ClipboardCheck, Layers } from 'lucide-react';
import { QuestionCard } from '../components/QuestionCard';
import { SubjectIcon } from '../components/SubjectIcon';
import { ALL_QUESTIONS, getDailyQuestion } from '../data/questions';
import { EXAMS, getSubjectById, SUBJECTS } from '../data/subjects';
import { t, UI_TEXT } from '../data/translations';
import type { Language, RoutePage, SubjectId, UserProgressData } from '../types';
import { computeStats } from '../utils/storage';

interface HomePageProps {
  lang: Language;
  progress: UserProgressData;
  onNavigate: (page: RoutePage) => void;
  onToggleBookmark: (questionId: string) => void;
  onRecordAttempt: (questionId: string, selected: number, isCorrect: boolean, subject: SubjectId) => void;
}

export function HomePage({
  lang,
  progress,
  onNavigate,
  onToggleBookmark,
  onRecordAttempt,
}: HomePageProps) {
  const [dailyQuestion] = useState(() => getDailyQuestion());
  const [dailySelected, setDailySelected] = useState<number | null>(null);
  const [dailySubmitted, setDailySubmitted] = useState(false);

  const stats = computeStats(progress);

  const go = (page: RoutePage) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDailySubmit = () => {
    if (dailySelected === null) return;
    setDailySubmitted(true);
    onRecordAttempt(
      dailyQuestion.id,
      dailySelected,
      dailySelected === dailyQuestion.correctIndex,
      dailyQuestion.subject
    );
  };

  return (
    <div>
      {/* HERO SECTION */}
      <section className="border-b border-slate-200/80 bg-white">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <p className="text-sm font-semibold text-[#14B8A6]">
              {t(UI_TEXT.tagline, lang)}
            </p>
            <h1 className="balance-text mt-3 text-[clamp(2.25rem,4.4vw,3.5rem)] font-bold leading-[1.12] tracking-tight text-[#102A43]">
              {t(UI_TEXT.hero.titleBefore, lang)}
              <span className="text-[#2563EB]">{t(UI_TEXT.hero.titleHighlight, lang)}</span>
              {t(UI_TEXT.hero.titleAfter, lang)}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {t(UI_TEXT.hero.subtitle, lang)}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                onClick={() => go({ view: 'iq' })}
                className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#2563EB] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] whitespace-nowrap"
              >
                {t(UI_TEXT.hero.primaryBtn, lang)}
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                onClick={() => go({ view: 'subjects' })}
                className="inline-flex h-12 items-center rounded-xl border border-slate-300 bg-white px-6 text-sm font-semibold text-[#102A43] transition-colors hover:border-slate-400 hover:bg-slate-50 whitespace-nowrap"
              >
                {t(UI_TEXT.hero.secondaryBtn, lang)}
              </button>
            </div>
            <p className="mt-6 text-xs text-slate-500">
              {lang === 'ne'
                ? `निःशुल्क स्वअध्ययन · दर्ता आवश्यक छैन · ${ALL_QUESTIONS.length} मौलिक अभ्यास प्रश्नहरू`
                : `Free self-study · No registration required · ${ALL_QUESTIONS.length} original practice questions`}
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-[#F8FAFC]">
              <img
                src="/src/assets/images/hero_loksewa_study_1798453385454.jpg"
                alt="Illustration of stacked study books, notebook with diagrams, pencil, graduation cap, and Himalayan pagoda outline"
                className="aspect-[4/3] w-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* A. EXPLORE SUBJECTS */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-[#102A43] sm:text-3xl">
              {t(UI_TEXT.sections.exploreSubjects, lang)}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
              {t(UI_TEXT.sections.exploreSubjectsSub, lang)}
            </p>
          </div>
          <button
            onClick={() => go({ view: 'bank' })}
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] whitespace-nowrap"
          >
            {t(UI_TEXT.common.viewAllQuestions, lang)}
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {SUBJECTS.map((subj) => (
            <div
              key={subj.id}
              className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-150 hover:border-[#2563EB]/40 hover:shadow-sm"
            >
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB] transition-colors group-hover:bg-[#2563EB] group-hover:text-white">
                  <SubjectIcon name={subj.iconName} className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-bold text-[#102A43]">
                  {t(subj.name, lang)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {t(subj.shortDesc, lang)}
                </p>
              </div>
              <button
                onClick={() => go({ view: 'subject', subjectId: subj.id })}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
              >
                {t(UI_TEXT.common.explore, lang)}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* B. PREPARE BY EXAMINATION */}
      <section className="border-y border-slate-200/80 bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-2xl font-bold tracking-tight text-[#102A43] sm:text-3xl">
            {t(UI_TEXT.sections.prepareByExam, lang)}
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
            {t(UI_TEXT.sections.prepareByExamSub, lang)}
          </p>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {EXAMS.map((exam) => (
              <button
                key={exam.id}
                onClick={() => go({ view: 'exam', examId: exam.id })}
                className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 text-left transition-all duration-150 hover:border-[#2563EB]/50 hover:bg-white hover:shadow-sm"
              >
                <div>
                  <p className="text-xs font-semibold text-slate-500">
                    {t(exam.levelLabel, lang)}
                  </p>
                  <h3 className="mt-2 text-lg font-bold text-[#102A43]">
                    {t(exam.name, lang)}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {t(exam.summary, lang)}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB]">
                  {lang === 'ne' ? 'तयारी मार्ग हेर्नुहोस्' : 'View Track'}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* C. HOW IT WORKS */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-[#102A43] sm:text-3xl">
            {t(UI_TEXT.sections.howItWorks, lang)}
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            {t(UI_TEXT.sections.howItWorksSub, lang)}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            {
              num: '01',
              icon: <Layers className="h-5 w-5 text-[#2563EB]" />,
              title: { en: 'Choose your subject', ne: 'आफ्नो विषय छान्नुहोस्' },
              desc: {
                en: 'Start with IQ reasoning, Nepal History, Geography, Constitution, or pick your examination track.',
                ne: 'आइक्यू, इतिहास, भूगोल, संविधान वा आफ्नो परीक्षा अनुसारको तयारी सुरु गर्नुहोस्।',
              },
            },
            {
              num: '02',
              icon: <BookOpen className="h-5 w-5 text-[#2563EB]" />,
              title: { en: 'Practise questions', ne: 'प्रश्नहरूको अभ्यास गर्नुहोस्' },
              desc: {
                en: 'Solve one distraction-free question at a time with instant visual feedback and clear explanations.',
                ne: 'व्याख्यासहित एक-एक गरी शान्त वातावरणमा अभ्यास प्रश्न र नमुना परीक्षा हल गर्नुहोस्।',
              },
            },
            {
              num: '03',
              icon: <ClipboardCheck className="h-5 w-5 text-[#2563EB]" />,
              title: { en: 'Review and improve', ne: 'पुनरावलोकन र सुधार गर्नुहोस्' },
              desc: {
                en: 'Bookmark key items and automatically revisit incorrectly answered questions saved on your device.',
                ne: 'महत्त्वपूर्ण प्रश्न सुरक्षित राख्नुहोस् र गलत उत्तरहरू पुनरावलोकन गरी सुधार गर्नुहोस्।',
              },
            },
          ].map((step) => (
            <div
              key={step.num}
              className="rounded-2xl border border-slate-200 bg-white p-6"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50">
                  {step.icon}
                </div>
                <span className="font-mono text-sm font-semibold tabular-nums text-slate-400">
                  {step.num}
                </span>
              </div>
              <h3 className="mt-5 text-lg font-bold text-[#102A43]">
                {t(step.title, lang)}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {t(step.desc, lang)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* D. DAILY PRACTICE QUESTION */}
      <section className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
        <div className="mb-6">
          <h2 className="text-2xl font-bold tracking-tight text-[#102A43] sm:text-3xl">
            {t(UI_TEXT.sections.dailyQuestion, lang)}
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 sm:text-base">
            {t(UI_TEXT.sections.dailyQuestionSub, lang)}
          </p>
        </div>

        <QuestionCard
          question={dailyQuestion}
          lang={lang}
          selectedOption={dailySelected}
          isSubmitted={dailySubmitted}
          isBookmarked={progress.bookmarks.includes(dailyQuestion.id)}
          onSelectOption={setDailySelected}
          onSubmit={handleDailySubmit}
          onToggleBookmark={() => onToggleBookmark(dailyQuestion.id)}
          headerLabel={lang === 'ne' ? 'दैनिक प्रश्न' : 'Daily Practice'}
        />
      </section>

      {/* E. REAL LEARNING PROGRESS SNAPSHOT */}
      <section className="mx-auto max-w-6xl px-4 pt-14 pb-4 sm:px-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-bold text-[#102A43] sm:text-2xl">
                {t(UI_TEXT.sections.yourProgress, lang)}
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                {t(UI_TEXT.sections.yourProgressSub, lang)}
              </p>
            </div>
            <button
              onClick={() => go({ view: 'revision', tab: 'progress' })}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-[#102A43] hover:bg-slate-50 whitespace-nowrap"
            >
              {lang === 'ne' ? 'मेरो पुनरावलोकन खोल्नुहोस्' : 'Open My Revision'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {stats.uniqueAttempted === 0 && stats.mockCompleted === 0 ? (
            <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#14B8A6]" />
                <div>
                  <p className="text-sm font-semibold text-[#102A43]">
                    {lang === 'ne'
                      ? 'अझै कुनै अभ्यास रेकर्ड छैन'
                      : 'No practice activity recorded yet'}
                  </p>
                  <p className="mt-1 text-sm text-slate-600">
                    {lang === 'ne'
                      ? 'माथिको दैनिक प्रश्न वा आइक्यू अभ्यासबाट सुरु गर्नुहोस् — तपाईंको वास्तविक प्रगति यहाँ स्वतः देखिनेछ।'
                      : 'Answer the daily question above or begin an IQ practice set to track your real accuracy here.'}
                  </p>
                </div>
              </div>
              <button
                onClick={() => go({ view: 'iq' })}
                className="shrink-0 rounded-lg bg-[#102A43] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1E3A5F] whitespace-nowrap"
              >
                {t(UI_TEXT.nav.startPractice, lang)}
              </button>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="text-xs font-medium text-slate-500">
                  {lang === 'ne' ? 'हल गरिएका प्रश्न' : 'Questions Attempted'}
                </p>
                <p className="mt-1.5 text-2xl font-bold tabular-nums text-[#102A43]">
                  {stats.uniqueAttempted}
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="text-xs font-medium text-slate-500">
                  {lang === 'ne' ? 'सही उत्तर' : 'Correct Answers'}
                </p>
                <p className="mt-1.5 text-2xl font-bold tabular-nums text-emerald-700">
                  {stats.correctCount}
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="text-xs font-medium text-slate-500">
                  {lang === 'ne' ? 'शुद्धता प्रतिशत' : 'Accuracy'}
                </p>
                <p className="mt-1.5 text-2xl font-bold tabular-nums text-[#2563EB]">
                  {stats.accuracy}%
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="text-xs font-medium text-slate-500">
                  {lang === 'ne' ? 'नमुना परीक्षा' : 'Mock Tests Completed'}
                </p>
                <p className="mt-1.5 text-2xl font-bold tabular-nums text-[#102A43]">
                  {stats.mockCompleted}
                </p>
              </div>
            </div>
          )}

          {stats.weakSubjects.length > 0 && (
            <div className="mt-5 border-t border-slate-100 pt-4 text-sm text-slate-600">
              <span className="font-semibold text-[#102A43]">
                {lang === 'ne' ? 'अधिक अभ्यास आवश्यक विषय: ' : 'Focus areas (<70% accuracy): '}
              </span>
              {stats.weakSubjects.slice(0, 3).map((w, idx) => {
                const sub = getSubjectById(w.subjectId);
                return (
                  <button
                    key={w.subjectId}
                    onClick={() => go({ view: 'subject', subjectId: w.subjectId, tab: 'practice' })}
                    className="mr-3 inline font-medium text-[#2563EB] hover:underline"
                  >
                    {sub ? t(sub.name, lang) : w.subjectId} ({w.accuracy}%)
                    {idx < Math.min(2, stats.weakSubjects.length - 1) ? ',' : ''}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
