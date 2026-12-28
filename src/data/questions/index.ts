import type { Question } from '../../types';
import { CONSTITUTION_QUESTIONS } from './constitution';
import { CURRENT_AFFAIRS_QUESTIONS } from './currentAffairs';
import { ENGLISH_MATH_QUESTIONS } from './englishMath';
import { GENERAL_KNOWLEDGE_QUESTIONS } from './generalKnowledge';
import { IQ_NON_VERBAL_QUESTIONS } from './iqNonVerbal';
import { IQ_NUMERICAL_QUESTIONS } from './iqNumerical';
import { IQ_VERBAL_QUESTIONS } from './iqVerbal';
import { NEPAL_GEOGRAPHY_QUESTIONS } from './nepalGeography';
import { NEPAL_HISTORY_QUESTIONS } from './nepalHistory';
import { SCIENCE_COMPUTER_QUESTIONS } from './scienceComputer';

export const ALL_QUESTIONS: Question[] = [
  ...IQ_VERBAL_QUESTIONS,
  ...IQ_NUMERICAL_QUESTIONS,
  ...IQ_NON_VERBAL_QUESTIONS,
  ...NEPAL_HISTORY_QUESTIONS,
  ...NEPAL_GEOGRAPHY_QUESTIONS,
  ...CONSTITUTION_QUESTIONS,
  ...GENERAL_KNOWLEDGE_QUESTIONS,
  ...SCIENCE_COMPUTER_QUESTIONS,
  ...ENGLISH_MATH_QUESTIONS,
  ...CURRENT_AFFAIRS_QUESTIONS,
];

// Previous year questions bank is intentionally empty until verified official PSC
// papers with confirmed source references are curated by the site owner.
export const VERIFIED_PREVIOUS_QUESTIONS: Question[] = [];

export function getQuestionById(id: string): Question | undefined {
  return ALL_QUESTIONS.find((q) => q.id === id);
}

export function getDailyQuestion(): Question {
  const today = new Date();
  const seed =
    today.getUTCFullYear() * 1000 +
    (today.getUTCMonth() + 1) * 31 +
    today.getUTCDate();
  return ALL_QUESTIONS[seed % ALL_QUESTIONS.length];
}
