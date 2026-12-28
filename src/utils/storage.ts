import type { MockTestResult, SubjectId, UserProgressData } from '../types';

const STORAGE_KEY = 'loksewa_prep_progress_v1';
const LANG_KEY = 'loksewa_prep_lang_v1';

export const DEFAULT_PROGRESS: UserProgressData = {
  bookmarks: [],
  attempts: {},
  totalAttemptsCount: 0,
  incorrectIds: [],
  mockHistory: [],
};

export function loadProgress(): UserProgressData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<UserProgressData>;
    return {
      bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
      attempts: parsed.attempts && typeof parsed.attempts === 'object' ? parsed.attempts : {},
      totalAttemptsCount:
        typeof parsed.totalAttemptsCount === 'number' ? parsed.totalAttemptsCount : 0,
      incorrectIds: Array.isArray(parsed.incorrectIds) ? parsed.incorrectIds : [],
      mockHistory: Array.isArray(parsed.mockHistory) ? parsed.mockHistory : [],
      lastDailyQuestionDate: parsed.lastDailyQuestionDate,
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(data: UserProgressData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function loadLanguage(): 'en' | 'ne' {
  try {
    const val = localStorage.getItem(LANG_KEY);
    return val === 'ne' ? 'ne' : 'en';
  } catch {
    return 'en';
  }
}

export function saveLanguage(lang: 'en' | 'ne'): void {
  try {
    localStorage.setItem(LANG_KEY, lang);
  } catch {
    // Ignore storage errors
  }
}

export function toggleBookmarkInState(
  prev: UserProgressData,
  questionId: string
): UserProgressData {
  const exists = prev.bookmarks.includes(questionId);
  const bookmarks = exists
    ? prev.bookmarks.filter((id) => id !== questionId)
    : [questionId, ...prev.bookmarks];
  return { ...prev, bookmarks };
}

export function recordAttemptInState(
  prev: UserProgressData,
  questionId: string,
  selectedIndex: number,
  isCorrect: boolean,
  subject: SubjectId
): UserProgressData {
  const nextIncorrect = isCorrect
    ? prev.incorrectIds.filter((id) => id !== questionId)
    : Array.from(new Set([questionId, ...prev.incorrectIds]));

  return {
    ...prev,
    attempts: {
      ...prev.attempts,
      [questionId]: {
        questionId,
        selectedIndex,
        isCorrect,
        timestamp: Date.now(),
        subject,
      },
    },
    totalAttemptsCount: prev.totalAttemptsCount + 1,
    incorrectIds: nextIncorrect,
  };
}

export function recordMockResultInState(
  prev: UserProgressData,
  result: MockTestResult
): UserProgressData {
  return {
    ...prev,
    mockHistory: [result, ...prev.mockHistory].slice(0, 30),
  };
}

export function computeStats(progress: UserProgressData) {
  const attemptList = Object.values(progress.attempts);
  const uniqueAttempted = attemptList.length;
  const correctCount = attemptList.filter((a) => a.isCorrect).length;
  const accuracy =
    uniqueAttempted > 0 ? Math.round((correctCount / uniqueAttempted) * 100) : 0;

  const subjectStats: Record<string, { attempted: number; correct: number; accuracy: number }> = {};
  for (const a of attemptList) {
    if (!subjectStats[a.subject]) {
      subjectStats[a.subject] = { attempted: 0, correct: 0, accuracy: 0 };
    }
    subjectStats[a.subject].attempted += 1;
    if (a.isCorrect) subjectStats[a.subject].correct += 1;
  }

  for (const key of Object.keys(subjectStats)) {
    const s = subjectStats[key];
    s.accuracy = Math.round((s.correct / s.attempted) * 100);
  }

  const weakSubjects = Object.entries(subjectStats)
    .filter(([, s]) => s.attempted >= 1 && s.accuracy < 70)
    .sort((a, b) => a[1].accuracy - b[1].accuracy)
    .map(([subjectId, s]) => ({
      subjectId: subjectId as SubjectId,
      ...s,
    }));

  return {
    uniqueAttempted,
    correctCount,
    incorrectCount: uniqueAttempted - correctCount,
    accuracy,
    mockCompleted: progress.mockHistory.length,
    bookmarksCount: progress.bookmarks.length,
    subjectStats,
    weakSubjects,
  };
}
