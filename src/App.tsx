import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { HistoryNavBar } from './components/HistoryNavBar';
import { Navbar } from './components/Navbar';
import { ExamDetailPage } from './pages/ExamDetailPage';
import { HomePage } from './pages/HomePage';
import { IQPracticePage } from './pages/IQPracticePage';
import { MockTestPage } from './pages/MockTestPage';
import { PreviousQuestionsPage } from './pages/PreviousQuestionsPage';
import { QuestionBankPage } from './pages/QuestionBankPage';
import { RevisionPage } from './pages/RevisionPage';
import { SubjectDetailPage } from './pages/SubjectDetailPage';
import { SubjectsListPage } from './pages/SubjectsListPage';
import type {
  Language,
  MockTestResult,
  RoutePage,
  SubjectId,
  UserProgressData,
} from './types';
import {
  DEFAULT_PROGRESS,
  loadLanguage,
  loadProgress,
  recordAttemptInState,
  recordMockResultInState,
  saveLanguage,
  saveProgress,
  toggleBookmarkInState,
} from './utils/storage';

function routesEqual(a: RoutePage, b: RoutePage): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export default function App() {
  const [history, setHistory] = useState<RoutePage[]>([{ view: 'home' }]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const [lang, setLang] = useState<Language>(() => loadLanguage());
  const [progress, setProgress] = useState<UserProgressData>(() => loadProgress());

  const route = history[historyIndex] ?? { view: 'home' };
  const canGoBack = historyIndex > 0;
  const canGoForward = historyIndex < history.length - 1;

  const navigate = useCallback(
    (next: RoutePage) => {
      setHistory((prevHistory) => {
        const current = prevHistory[historyIndex];
        if (current && routesEqual(current, next)) return prevHistory;
        const sliced = prevHistory.slice(0, historyIndex + 1);
        const updated = [...sliced, next];
        const nextIdx = updated.length - 1;
        setHistoryIndex(nextIdx);
        try {
          window.history.pushState({ loksewaIdx: nextIdx, route: next }, '');
        } catch {
          // Ignore pushState restrictions in sandboxed frames
        }
        return updated;
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [historyIndex]
  );

  const goBack = useCallback(() => {
    setHistoryIndex((idx) => {
      if (idx <= 0) return 0;
      const target = idx - 1;
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return target;
    });
  }, []);

  const goForward = useCallback(() => {
    setHistoryIndex((idx) => {
      if (idx >= history.length - 1) return idx;
      const target = idx + 1;
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return target;
    });
  }, [history.length]);

  // Seed initial history state and sync browser Back / Forward buttons
  useEffect(() => {
    try {
      window.history.replaceState({ loksewaIdx: 0, route: { view: 'home' } }, '');
    } catch {
      // Ignore sandbox errors
    }
    const handlePop = (event: PopStateEvent) => {
      const state = event.state as { loksewaIdx?: number } | null;
      if (state && typeof state.loksewaIdx === 'number') {
        setHistoryIndex((prev) =>
          state.loksewaIdx! >= 0 && state.loksewaIdx! < history.length
            ? state.loksewaIdx!
            : prev
        );
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('popstate', handlePop);
    return () => window.removeEventListener('popstate', handlePop);
  }, [history.length]);

  // Keyboard Alt + Left / Right for app-level Back / Forward
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.altKey && e.key === 'ArrowLeft') {
        e.preventDefault();
        goBack();
      } else if (e.altKey && e.key === 'ArrowRight') {
        e.preventDefault();
        goForward();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [goBack, goForward]);

  useEffect(() => {
    document.documentElement.lang = lang;
    saveLanguage(lang);
  }, [lang]);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const handleToggleBookmark = useCallback((questionId: string) => {
    setProgress((prev) => toggleBookmarkInState(prev, questionId));
  }, []);

  const handleRecordAttempt = useCallback(
    (questionId: string, selectedIndex: number, isCorrect: boolean, subject: SubjectId) => {
      setProgress((prev) =>
        recordAttemptInState(prev, questionId, selectedIndex, isCorrect, subject)
      );
    },
    []
  );

  const handleCompleteMock = useCallback(
    (
      result: MockTestResult,
      outcomes: {
        questionId: string;
        selectedIndex: number;
        isCorrect: boolean;
        subject: SubjectId;
      }[]
    ) => {
      setProgress((prev) => {
        let next = recordMockResultInState(prev, result);
        for (const item of outcomes) {
          next = recordAttemptInState(
            next,
            item.questionId,
            item.selectedIndex,
            item.isCorrect,
            item.subject
          );
        }
        return next;
      });
    },
    []
  );

  const handleClearHistory = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
  }, []);

  const renderPage = () => {
    switch (route.view) {
      case 'home':
        return (
          <HomePage
            lang={lang}
            progress={progress}
            onNavigate={navigate}
            onToggleBookmark={handleToggleBookmark}
            onRecordAttempt={handleRecordAttempt}
          />
        );
      case 'subjects':
        return <SubjectsListPage lang={lang} onNavigate={navigate} />;
      case 'subject':
        return (
          <SubjectDetailPage
            subjectId={route.subjectId}
            initialTab={route.tab}
            initialTopic={route.topic}
            lang={lang}
            progress={progress}
            onNavigate={navigate}
            onToggleBookmark={handleToggleBookmark}
            onRecordAttempt={handleRecordAttempt}
          />
        );
      case 'exam':
        return (
          <ExamDetailPage examId={route.examId} lang={lang} onNavigate={navigate} />
        );
      case 'iq':
        return (
          <IQPracticePage
            lang={lang}
            initialCategory={route.category}
            initialTopic={route.topic}
            progress={progress}
            onToggleBookmark={handleToggleBookmark}
            onRecordAttempt={handleRecordAttempt}
          />
        );
      case 'bank':
        return (
          <QuestionBankPage
            lang={lang}
            initialSubject={route.subject}
            initialExam={route.exam}
            progress={progress}
            onToggleBookmark={handleToggleBookmark}
          />
        );
      case 'mock':
        return <MockTestPage lang={lang} onCompleteMock={handleCompleteMock} />;
      case 'previous':
        return <PreviousQuestionsPage lang={lang} onNavigate={navigate} />;
      case 'revision':
        return (
          <RevisionPage
            lang={lang}
            initialTab={route.tab}
            progress={progress}
            onNavigate={navigate}
            onToggleBookmark={handleToggleBookmark}
            onRecordAttempt={handleRecordAttempt}
            onClearHistory={handleClearHistory}
          />
        );
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#102A43]">
      <Navbar
        route={route}
        lang={lang}
        bookmarkCount={progress.bookmarks.length}
        onNavigate={navigate}
        onToggleLang={setLang}
      />
      <HistoryNavBar
        route={route}
        lang={lang}
        canGoBack={canGoBack}
        canGoForward={canGoForward}
        onBack={goBack}
        onForward={goForward}
        onNavigate={navigate}
      />
      <main className="flex-1">{renderPage()}</main>
      <Footer lang={lang} onNavigate={navigate} />
    </div>
  );
}
