import type { Question } from '../../types';
import { BULK_COMPUTER_QUESTIONS } from './bulkComputer';
import { BULK_CONSTITUTION_QUESTIONS } from './bulkConstitution';
import { BULK_CURRENT_AFFAIRS_QUESTIONS } from './bulkCurrentAffairs';
import { BULK_ENGLISH_QUESTIONS } from './bulkEnglish';
import { BULK_GEOGRAPHY_QUESTIONS } from './bulkGeography';
import { BULK_GK_QUESTIONS } from './bulkGk';
import { BULK_HISTORY_QUESTIONS } from './bulkHistory';
import { BULK_IQ_QUESTIONS } from './bulkIq';
import { BULK_MATH_QUESTIONS } from './bulkMath';
import { BULK_SCIENCE_QUESTIONS } from './bulkScience';
import { COMPUTER_OPERATOR_EXTENDED_QUESTIONS } from './computerOperatorExtended';
import { CONSTITUTION_QUESTIONS } from './constitution';
import { CURRENT_AFFAIRS_QUESTIONS } from './currentAffairs';
import { CURRENT_AFFAIRS_EXTENDED_QUESTIONS } from './currentAffairsExtended';
import { ENGLISH_MATH_QUESTIONS } from './englishMath';
import { GENERAL_KNOWLEDGE_QUESTIONS } from './generalKnowledge';
import { GK_WORLD_EXTENDED_QUESTIONS } from './gkWorldExtended';
import { IQ_EXTENDED_QUESTIONS } from './iqExtended';
import { IQ_NON_VERBAL_QUESTIONS } from './iqNonVerbal';
import { IQ_NUMERICAL_QUESTIONS } from './iqNumerical';
import { IQ_VERBAL_QUESTIONS } from './iqVerbal';
import { CONSTITUTION_EXTENDED_QUESTIONS } from './nepalConstitutionExtended';
import { NEPAL_GEOGRAPHY_QUESTIONS } from './nepalGeography';
import { NEPAL_GEOGRAPHY_EXTENDED_QUESTIONS } from './nepalGeographyExtended';
import { NEPAL_HISTORY_QUESTIONS } from './nepalHistory';
import { NEPAL_HISTORY_EXTENDED_QUESTIONS } from './nepalHistoryExtended';
import { SCIENCE_COMPUTER_QUESTIONS } from './scienceComputer';
import { SCIENCE_MATH_ENGLISH_EXTENDED_QUESTIONS } from './scienceMathEnglishExtended';

export const ALL_QUESTIONS: Question[] = [
  ...IQ_VERBAL_QUESTIONS,
  ...IQ_NUMERICAL_QUESTIONS,
  ...IQ_NON_VERBAL_QUESTIONS,
  ...IQ_EXTENDED_QUESTIONS,
  ...BULK_IQ_QUESTIONS,
  ...NEPAL_HISTORY_QUESTIONS,
  ...NEPAL_HISTORY_EXTENDED_QUESTIONS,
  ...BULK_HISTORY_QUESTIONS,
  ...NEPAL_GEOGRAPHY_QUESTIONS,
  ...NEPAL_GEOGRAPHY_EXTENDED_QUESTIONS,
  ...BULK_GEOGRAPHY_QUESTIONS,
  ...CONSTITUTION_QUESTIONS,
  ...CONSTITUTION_EXTENDED_QUESTIONS,
  ...BULK_CONSTITUTION_QUESTIONS,
  ...GENERAL_KNOWLEDGE_QUESTIONS,
  ...GK_WORLD_EXTENDED_QUESTIONS,
  ...BULK_GK_QUESTIONS,
  ...SCIENCE_COMPUTER_QUESTIONS,
  ...BULK_SCIENCE_QUESTIONS,
  ...COMPUTER_OPERATOR_EXTENDED_QUESTIONS,
  ...BULK_COMPUTER_QUESTIONS,
  ...ENGLISH_MATH_QUESTIONS,
  ...SCIENCE_MATH_ENGLISH_EXTENDED_QUESTIONS,
  ...BULK_MATH_QUESTIONS,
  ...BULK_ENGLISH_QUESTIONS,
  ...CURRENT_AFFAIRS_QUESTIONS,
  ...CURRENT_AFFAIRS_EXTENDED_QUESTIONS,
  ...BULK_CURRENT_AFFAIRS_QUESTIONS,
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
