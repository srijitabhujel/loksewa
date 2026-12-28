export type Language = 'en' | 'ne';

export interface BilingualText {
  en: string;
  ne?: string;
}

export type Difficulty = 'easy' | 'medium' | 'hard';

export type SubjectId =
  | 'iq'
  | 'history'
  | 'geography'
  | 'constitution'
  | 'gk'
  | 'math'
  | 'science'
  | 'english'
  | 'computer'
  | 'current-affairs';

export type IQCategoryId = 'verbal' | 'numerical' | 'non-verbal';

export type ExamId = 'kharidar' | 'nayab-subba' | 'section-officer' | 'computer-operator';

export type QuestionSourceType = 'original' | 'verified-previous';

export type DiagramId =
  | 'figure-series-rotation'
  | 'figure-series-dots'
  | 'mirror-arrow-l'
  | 'water-image-flag'
  | 'paper-fold-punch'
  | 'hidden-figure-z'
  | 'figure-completion-grid'
  | 'figure-matrix-shapes'
  | 'cube-opposite-faces'
  | 'counting-triangles-base'
  | 'counting-squares-grid'
  | 'shape-rotation-90'
  | 'venn-doctors-women'
  | 'clock-330';

export interface Question {
  id: string;
  subject: SubjectId;
  iqCategory?: IQCategoryId;
  topic: string;
  topicNe?: string;
  difficulty: Difficulty;
  exams: ExamId[];
  sourceType: QuestionSourceType;
  sourceNote?: string;
  year?: number;
  question: BilingualText;
  options: [BilingualText, BilingualText, BilingualText, BilingualText];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: BilingualText;
  diagramId?: DiagramId;
}

export interface StudyNote {
  id: string;
  title: BilingualText;
  summary: BilingualText;
  points: BilingualText[];
  facts?: BilingualText[];
  sourceLabel?: string;
  sourceUrl?: string;
  publishedDate?: string;
}

export interface SubjectInfo {
  id: SubjectId;
  name: BilingualText;
  shortDesc: BilingualText;
  intro: BilingualText;
  iconName: string;
  topics: { id: string; en: string; ne: string }[];
  notes: StudyNote[];
}

export interface ExamInfo {
  id: ExamId;
  name: BilingualText;
  levelLabel: BilingualText;
  summary: BilingualText;
  subjects: SubjectId[];
  prepFocus: BilingualText[];
  officialNote: BilingualText;
  officialUrl: string;
}

export interface HistoryEra {
  id: string;
  period: string;
  title: BilingualText;
  summary: BilingualText;
  dates: BilingualText[];
  personalities: BilingualText[];
  majorEvents: BilingualText[];
  importantFacts: BilingualText[];
  relatedTopic: string;
}

export interface AttemptRecord {
  questionId: string;
  selectedIndex: number;
  isCorrect: boolean;
  timestamp: number;
  subject: SubjectId;
}

export interface MockTestResult {
  id: string;
  date: number;
  examId: ExamId | 'mixed';
  subjectId: SubjectId | 'all';
  difficulty: Difficulty | 'all';
  durationSeconds: number;
  timeTakenSeconds: number;
  negativeMarkRate: number;
  totalQuestions: number;
  correct: number;
  incorrect: number;
  unanswered: number;
  score: number;
  maxScore: number;
  accuracy: number;
  answers: Record<string, number | undefined>;
  questionIds: string[];
  subjectBreakdown: Record<
    string,
    { correct: number; incorrect: number; unanswered: number; total: number }
  >;
}

export interface UserProgressData {
  bookmarks: string[];
  attempts: Record<string, AttemptRecord>;
  totalAttemptsCount: number;
  incorrectIds: string[];
  mockHistory: MockTestResult[];
  lastDailyQuestionDate?: string;
}

export type RoutePage =
  | { view: 'home' }
  | { view: 'subjects' }
  | { view: 'subject'; subjectId: SubjectId; tab?: 'notes' | 'practice' | 'topics'; topic?: string }
  | { view: 'exam'; examId: ExamId }
  | { view: 'iq'; category?: IQCategoryId | 'all'; topic?: string }
  | { view: 'bank'; subject?: SubjectId | 'all'; exam?: ExamId | 'all'; topic?: string }
  | { view: 'mock' }
  | { view: 'previous' }
  | { view: 'revision'; tab?: 'bookmarks' | 'incorrect' | 'attempted' | 'progress' };
