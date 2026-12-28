import type { Difficulty, ExamId, IQCategoryId, Question, SubjectId } from '../../types';

export function makeQ(
  id: string,
  subject: SubjectId,
  topic: string,
  difficulty: Difficulty,
  exams: ExamId[],
  questionEn: string,
  optionsEn: [string, string, string, string],
  correctIndex: 0 | 1 | 2 | 3,
  explanationEn: string,
  extra?: {
    iqCategory?: IQCategoryId;
    topicNe?: string;
    questionNe?: string;
    explanationNe?: string;
    sourceNote?: string;
    year?: number;
  }
): Question {
  return {
    id,
    subject,
    iqCategory: extra?.iqCategory,
    topic,
    topicNe: extra?.topicNe,
    difficulty,
    exams,
    sourceType: 'original',
    sourceNote: extra?.sourceNote,
    year: extra?.year,
    question: extra?.questionNe ? { en: questionEn, ne: extra.questionNe } : { en: questionEn },
    options: [
      { en: optionsEn[0] },
      { en: optionsEn[1] },
      { en: optionsEn[2] },
      { en: optionsEn[3] },
    ],
    correctIndex,
    explanation: extra?.explanationNe
      ? { en: explanationEn, ne: extra.explanationNe }
      : { en: explanationEn },
  };
}
