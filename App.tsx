import React, { useState, useEffect, useMemo } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import QuestionCard from './components/QuestionCard';
import FinalScore from './components/FinalScore';
import ResumeModal from './components/ResumeModal';
import { ae2Data, ae3Data, bookData } from './data';
import { QuizState, Question } from './types';

const App: React.FC = () => {
  // State
  const [activeSectionId, setActiveSectionId] = useState<string>('ae2');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [fontSize, setFontSize] = useState(16);
  const [showResumeModal, setShowResumeModal] = useState(false);
  
  const [quizState, setQuizState] = useState<QuizState>({
    correctAnswers: 0,
    incorrectAnswers: 0,
    answeredQuestions: [],
    selectedAnswers: {}, // Map QuestionId -> OptionIndex
    timerSeconds: 0
  });

  // Derived Data
  const currentSection = useMemo(() => {
    if (activeSectionId === 'ae2') return ae2Data;
    if (activeSectionId === 'ae3') return ae3Data;
    return bookData.find(s => s.id === activeSectionId) || ae2Data;
  }, [activeSectionId]);

  const totalQuestions = useMemo(() => {
    return Object.values(ae2Data.questions).length + 
           Object.values(ae3Data.questions).length + 
           bookData.reduce((acc, sec) => acc + sec.questions.length, 0);
  }, []);

  const sectionTotal = currentSection.questions.length;
  const sectionAnsweredCount = currentSection.questions.filter(q => quizState.answeredQuestions.includes(q.id)).length;
  const isSectionComplete = sectionAnsweredCount === sectionTotal && sectionTotal > 0;

  // Effects
  useEffect(() => {
    // Check local storage on mount
    const saved = localStorage.getItem('marketingQuizState');
    if (saved) {
      setShowResumeModal(true);
    }
    
    // Theme init
    const savedTheme = localStorage.getItem('quizTheme');
    if (savedTheme === 'dark') {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  useEffect(() => {
    // Auto save
    if (quizState.answeredQuestions.length > 0) {
      localStorage.setItem('marketingQuizState', JSON.stringify(quizState));
    }
  }, [quizState]);

  useEffect(() => {
    document.documentElement.style.fontSize = `${fontSize}px`;
  }, [fontSize]);

  // Handlers
  const handleThemeToggle = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    if (newMode) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
    localStorage.setItem('quizTheme', newMode ? 'dark' : 'light');
  };

  const handleResume = () => {
    const saved = localStorage.getItem('marketingQuizState');
    if (saved) {
      setQuizState(JSON.parse(saved));
    }
    setShowResumeModal(false);
  };

  const handleReset = () => {
    localStorage.removeItem('marketingQuizState');
    setQuizState({
      correctAnswers: 0,
      incorrectAnswers: 0,
      answeredQuestions: [],
      selectedAnswers: {},
      timerSeconds: 0
    });
    setShowResumeModal(false);
  };

  const handleAnswerSelect = (qId: string, answerIndex: number, correctIndex: number) => {
    if (quizState.answeredQuestions.includes(qId)) return;

    const isCorrect = answerIndex === correctIndex;

    setQuizState(prev => ({
      ...prev,
      correctAnswers: prev.correctAnswers + (isCorrect ? 1 : 0),
      incorrectAnswers: prev.incorrectAnswers + (isCorrect ? 0 : 1),
      answeredQuestions: [...prev.answeredQuestions, qId],
      selectedAnswers: { ...prev.selectedAnswers, [qId]: answerIndex }
    }));
  };

  const handleSectionSelect = (id: string) => {
    setActiveSectionId(id);
    setIsSidebarOpen(false); // Close sidebar on mobile
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetQuiz = () => {
    // Hard reset of everything
    if(confirm("Tem certeza que deseja reiniciar todo o progresso?")) {
      handleReset();
    }
  };

  const getIncorrectQuestionsForSection = () => {
    return currentSection.questions.filter(q => {
      const isAnswered = quizState.answeredQuestions.includes(q.id);
      const answer = quizState.selectedAnswers[q.id];
      return isAnswered && answer !== q.correct;
    }).map(q => ({
      question: q,
      userAnswer: quizState.selectedAnswers[q.id]
    }));
  };

  return (
    <div className="min-h-screen font-sans bg-[#f1f3f4] dark:bg-[#202124] transition-colors duration-300">
      <ResumeModal 
        isVisible={showResumeModal} 
        onResume={handleResume} 
        onReset={handleReset} 
      />

      <Header 
        quizState={quizState}
        totalQuestions={totalQuestions}
        toggleTheme={handleThemeToggle}
        isDarkMode={isDarkMode}
        onFontChange={(d) => setFontSize(prev => Math.max(12, Math.min(24, prev + d)))}
        toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
      />

      <Sidebar 
        isOpen={isSidebarOpen}
        activeSectionId={activeSectionId}
        onSelectSection={handleSectionSelect}
        bookSections={bookData}
      />

      <main className={`
        pt-24 px-4 pb-12 transition-all duration-300
        lg:ml-[300px] lg:w-[calc(100%-300px)]
      `}>
        <div className="max-w-4xl mx-auto">
          <div className="mb-8 text-center animate-fadeIn">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-gray-100 mb-2">
              Quiz Marketing da Nutrição
            </h1>
            <p className="text-gray-500 dark:text-gray-400">
              {currentSection.title}
            </p>
          </div>

          {!isSectionComplete ? (
            <div className="space-y-6">
              {currentSection.questions.map((q, idx) => {
                const isAnswered = quizState.answeredQuestions.includes(q.id);
                // Only render question if it hasn't been answered, OR if it's the immediate next one, OR if we want to show all (List style).
                // The original HTML showed all questions in a section. Let's stick to that.
                
                return (
                  <QuestionCard 
                    key={q.id}
                    question={q}
                    questionIndex={idx}
                    selectedAnswer={quizState.selectedAnswers[q.id]}
                    onSelectAnswer={(optIdx) => handleAnswerSelect(q.id, optIdx, q.correct)}
                    showFeedback={isAnswered}
                  />
                );
              })}
            </div>
          ) : (
            <FinalScore 
              score={currentSection.questions.filter(q => quizState.selectedAnswers[q.id] === q.correct).length}
              total={sectionTotal}
              incorrectQuestions={getIncorrectQuestionsForSection()}
              onReset={handleResetQuiz}
            />
          )}
        </div>
      </main>
    </div>
  );
};

export default App;