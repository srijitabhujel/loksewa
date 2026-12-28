import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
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

export default function App() {
  const [route, setRoute] = useState<RoutePage>({ view: 'home' });
  const [lang, setLang] = useState<Language>(() => loadLanguage());
  const [progress, setProgress] = useState<UserProgressData>(() => loadProgress());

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
            onNavigate={setRoute}
            onToggleBookmark={handleToggleBookmark}
            onRecordAttempt={handleRecordAttempt}
          />
        );
      case 'subjects':
        return <SubjectsListPage lang={lang} onNavigate={setRoute} />;
      case 'subject':
        return (
          <SubjectDetailPage
            subjectId={route.subjectId}
            initialTab={route.tab}
            initialTopic={route.topic}
            lang={lang}
            progress={progress}
            onNavigate={setRoute}
            onToggleBookmark={handleToggleBookmark}
            onRecordAttempt={handleRecordAttempt}
          />
        );
      case 'exam':
        return (
          <ExamDetailPage examId={route.examId} lang={lang} onNavigate={setRoute} />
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
        return <PreviousQuestionsPage lang={lang} onNavigate={setRoute} />;
      case 'revision':
        return (
          <RevisionPage
            lang={lang}
            initialTab={route.tab}
            progress={progress}
            onNavigate={setRoute}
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
        onNavigate={setRoute}
        onToggleLang={setLang}
      />
      <main className="flex-1">{renderPage()}</main>
      <Footer lang={lang} onNavigate={setRoute} />
    </div>
  );
}
