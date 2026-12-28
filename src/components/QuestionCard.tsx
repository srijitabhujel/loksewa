import { Bookmark, CheckCircle2, ChevronLeft, ChevronRight, XCircle } from 'lucide-react';
import { getSubjectById } from '../data/subjects';
import { t, UI_TEXT } from '../data/translations';
import type { Language, Question } from '../types';
import { IQDiagram } from './IQDiagram';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

interface QuestionCardProps {
  question: Question;
  lang: Language;
  currentIndex?: number;
  totalCount?: number;
  selectedOption: number | null;
  isSubmitted: boolean;
  isBookmarked: boolean;
  onSelectOption: (index: number) => void;
  onSubmit: () => void;
  onNext?: () => void;
  onPrevious?: () => void;
  onToggleBookmark: () => void;
  headerLabel?: string;
}

export function QuestionCard({
  question,
  lang,
  currentIndex,
  totalCount,
  selectedOption,
  isSubmitted,
  isBookmarked,
  onSelectOption,
  onSubmit,
  onNext,
  onPrevious,
  onToggleBookmark,
  headerLabel,
}: QuestionCardProps) {
  const subject = getSubjectById(question.subject);
  const progressPercent =
    currentIndex !== undefined && totalCount && totalCount > 0
      ? Math.round(((currentIndex + 1) / totalCount) * 100)
      : null;

  const isCorrect = isSubmitted && selectedOption === question.correctIndex;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-xs">
      {/* Subtle progress bar */}
      {progressPercent !== null && (
        <div className="h-1.5 w-full overflow-hidden rounded-t-2xl bg-slate-100">
          <div
            className="h-full bg-[#2563EB] transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      )}

      <div className="p-5 sm:p-8">
        {/* Top Metadata row (zero-pill discipline) */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
            <span className="font-semibold text-[#102A43]">
              {headerLabel ?? (subject ? t(subject.name, lang) : question.subject)}
            </span>
            <span aria-hidden="true">·</span>
            <span>{lang === 'ne' && question.topicNe ? question.topicNe : question.topic}</span>
            <span aria-hidden="true">·</span>
            <span>{t(UI_TEXT.difficultyLabels[question.difficulty], lang)}</span>
          </div>

          <button
            onClick={onToggleBookmark}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              isBookmarked
                ? 'border-blue-200 bg-blue-50 text-[#2563EB]'
                : 'border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-[#102A43]'
            }`}
            aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark question'}
          >
            <Bookmark
              className="h-3.5 w-3.5"
              fill={isBookmarked ? 'currentColor' : 'none'}
            />
            {isBookmarked ? t(UI_TEXT.common.bookmarked, lang) : t(UI_TEXT.common.bookmark, lang)}
          </button>
        </div>

        {/* Question counter & source note */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          {currentIndex !== undefined && totalCount !== undefined ? (
            <p className="font-semibold tabular-nums text-slate-600">
              {t(UI_TEXT.common.question, lang)} {currentIndex + 1} {t(UI_TEXT.common.of, lang)}{' '}
              {totalCount}
            </p>
          ) : (
            <span />
          )}
          <span className="text-slate-500">
            {question.sourceType === 'verified-previous'
              ? t(UI_TEXT.common.verifiedPrevious, lang)
              : t(UI_TEXT.common.originalPractice, lang)}
          </span>
        </div>

        {/* Question Text */}
        <h3 className="mt-4 text-lg font-semibold leading-relaxed text-[#102A43] sm:text-xl">
          {t(question.question, lang)}
        </h3>

        {/* Visual SVG Diagram if present */}
        {question.diagramId && <IQDiagram id={question.diagramId} />}

        {/* 4 Clickable Answer Cards */}
        <div className="mt-6 grid grid-cols-1 gap-3" role="radiogroup" aria-label="Answer options">
          {question.options.map((opt, idx) => {
            const isSelected = selectedOption === idx;
            const isOptionCorrect = idx === question.correctIndex;

            let cardClasses =
              'border-slate-200 bg-white text-[#102A43] hover:border-[#2563EB]/60 hover:bg-blue-50/40';
            let letterClasses = 'bg-slate-100 text-[#102A43]';

            if (!isSubmitted && isSelected) {
              cardClasses = 'border-[#2563EB] bg-blue-50/70 text-[#102A43] ring-1 ring-[#2563EB]';
              letterClasses = 'bg-[#2563EB] text-white';
            } else if (isSubmitted && isOptionCorrect) {
              cardClasses = 'border-emerald-500 bg-emerald-50/80 text-emerald-950';
              letterClasses = 'bg-emerald-600 text-white';
            } else if (isSubmitted && isSelected && !isOptionCorrect) {
              cardClasses = 'border-red-400 bg-red-50/80 text-red-950';
              letterClasses = 'bg-red-600 text-white';
            } else if (isSubmitted) {
              cardClasses = 'border-slate-200 bg-slate-50/60 text-slate-500';
              letterClasses = 'bg-slate-200/70 text-slate-500';
            }

            return (
              <button
                key={idx}
                type="button"
                role="radio"
                aria-checked={isSelected}
                disabled={isSubmitted}
                onClick={() => onSelectOption(idx)}
                className={`flex w-full items-center gap-4 rounded-xl border p-4 text-left transition-all duration-150 sm:p-4.5 ${cardClasses} ${
                  isSubmitted ? 'cursor-default' : 'cursor-pointer'
                }`}
              >
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-sm font-bold tabular-nums transition-colors ${letterClasses}`}
                >
                  {OPTION_LETTERS[idx]}
                </span>
                <span className="flex-1 text-base font-medium leading-snug">
                  {t(opt, lang)}
                </span>
                {isSubmitted && isOptionCorrect && (
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" aria-label="Correct" />
                )}
                {isSubmitted && isSelected && !isOptionCorrect && (
                  <XCircle className="h-5 w-5 shrink-0 text-red-600" aria-label="Incorrect" />
                )}
              </button>
            );
          })}
        </div>

        {/* Action Buttons — Always balanced Previous / Submit / Next bar */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
          <div className="flex items-center gap-2">
            {totalCount !== undefined && totalCount > 1 && (
              <button
                type="button"
                onClick={onPrevious}
                disabled={!onPrevious}
                className="inline-flex h-11 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 text-sm font-semibold text-[#102A43] transition-colors hover:border-slate-300 hover:bg-slate-50 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-300 whitespace-nowrap"
              >
                <ChevronLeft className="h-4 w-4" />
                {t(UI_TEXT.common.previousQuestion, lang)}
              </button>
            )}
          </div>

          <div className="flex items-center gap-2.5">
            {!isSubmitted ? (
              <button
                type="button"
                onClick={onSubmit}
                disabled={selectedOption === null}
                className="h-11 rounded-lg bg-[#2563EB] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500 whitespace-nowrap"
              >
                {t(UI_TEXT.common.submitAnswer, lang)}
              </button>
            ) : (
              totalCount !== undefined &&
              totalCount > 1 && (
                <button
                  type="button"
                  onClick={onNext}
                  disabled={!onNext}
                  className="inline-flex h-11 items-center gap-1.5 rounded-lg bg-[#102A43] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#1E3A5F] disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400 whitespace-nowrap"
                >
                  {t(UI_TEXT.common.nextQuestion, lang)}
                  <ChevronRight className="h-4 w-4" />
                </button>
              )
            )}
            {!isSubmitted && totalCount !== undefined && totalCount > 1 && (
              <button
                type="button"
                onClick={onNext}
                disabled={!onNext}
                className="inline-flex h-11 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 text-sm font-semibold text-[#102A43] transition-colors hover:border-slate-300 hover:bg-slate-50 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-300 whitespace-nowrap"
              >
                {t(UI_TEXT.common.nextQuestion, lang)}
                <ChevronRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Post-submission Explanation */}
        {isSubmitted && (
          <div
            className={`mt-6 rounded-xl border p-5 ${
              isCorrect
                ? 'border-emerald-200 bg-emerald-50/70'
                : 'border-red-200 bg-red-50/60'
            }`}
          >
            <div className="flex items-center gap-2">
              {isCorrect ? (
                <CheckCircle2 className="h-5 w-5 text-emerald-700" />
              ) : (
                <XCircle className="h-5 w-5 text-red-700" />
              )}
              <p
                className={`text-sm font-bold ${
                  isCorrect ? 'text-emerald-800' : 'text-red-800'
                }`}
              >
                {isCorrect
                  ? t(UI_TEXT.common.correct, lang)
                  : `${t(UI_TEXT.common.incorrect, lang)} — ${OPTION_LETTERS[question.correctIndex]}. ${t(
                      question.options[question.correctIndex],
                      lang
                    )}`}
              </p>
            </div>
            <p className="mt-2.5 text-sm font-semibold text-[#102A43]">
              {t(UI_TEXT.common.explanation, lang)}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-slate-700">
              {t(question.explanation, lang)}
            </p>
            {question.sourceNote && (
              <p className="mt-3 text-xs text-slate-500">
                Reference: {question.sourceNote}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
