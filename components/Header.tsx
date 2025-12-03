import React from 'react';
import { QuizState } from '../types';

interface HeaderProps {
  quizState: QuizState;
  totalQuestions: number;
  toggleTheme: () => void;
  isDarkMode: boolean;
  onFontChange: (delta: number) => void;
  toggleSidebar: () => void;
}

const Header: React.FC<HeaderProps> = ({
  quizState,
  totalQuestions,
  toggleTheme,
  isDarkMode,
  onFontChange,
  toggleSidebar
}) => {
  const remaining = totalQuestions - quizState.answeredQuestions.length;
  const progress = totalQuestions > 0 ? (quizState.answeredQuestions.length / totalQuestions) * 100 : 0;

  return (
    <div className="fixed top-0 left-0 lg:left-[300px] right-0 z-40 bg-white/90 dark:bg-[#2d2e30]/90 backdrop-blur-md border-b border-gray-200 dark:border-gray-600 transition-all duration-300">
      <div className="flex justify-between items-center h-16 px-4 md:px-6">
        
        {/* Mobile Menu Button */}
        <button onClick={toggleSidebar} className="lg:hidden p-2 text-gray-600 dark:text-gray-200">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
        </button>

        {/* Theme & Font Controls */}
        <div className="flex items-center gap-4">
          <div className="relative inline-block w-12 mr-2 align-middle select-none transition duration-200 ease-in">
            <input 
              type="checkbox" 
              name="toggle" 
              id="toggle" 
              checked={isDarkMode}
              onChange={toggleTheme}
              className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer checked:right-0 checked:border-primary"
              style={{ right: isDarkMode ? '0' : 'auto', left: isDarkMode ? 'auto' : '0' }}
            />
            <label htmlFor="toggle" className={`toggle-label block overflow-hidden h-6 rounded-full cursor-pointer ${isDarkMode ? 'bg-primary' : 'bg-gray-300'}`}></label>
            <span className="absolute -left-1 top-0.5 text-xs pointer-events-none">{isDarkMode ? '🌙' : '☀️'}</span>
          </div>

          <div className="hidden md:flex gap-2">
            <button onClick={() => onFontChange(-1)} className="w-8 h-8 rounded-full border border-gray-300 dark:border-gray-500 text-gray-600 dark:text-gray-300 hover:bg-primary-bg hover:text-primary font-bold transition-colors">A-</button>
            <button onClick={() => onFontChange(1)} className="w-8 h-8 rounded-full border border-gray-300 dark:border-gray-500 text-gray-600 dark:text-gray-300 hover:bg-primary-bg hover:text-primary font-bold transition-colors">A+</button>
          </div>
        </div>

        {/* Counters */}
        <div className="flex gap-2 text-sm md:text-base font-medium">
          <div className="px-3 py-1 rounded-full bg-correct-bg text-correct flex items-center gap-1 shadow-sm">
            <span>✅</span> <span className="hidden sm:inline">Acertos:</span> {quizState.correctAnswers}
          </div>
          <div className="px-3 py-1 rounded-full bg-incorrect-bg text-incorrect flex items-center gap-1 shadow-sm">
            <span>❌</span> <span className="hidden sm:inline">Erros:</span> {quizState.incorrectAnswers}
          </div>
          <div className="px-3 py-1 rounded-full bg-primary-bg text-primary flex items-center gap-1 shadow-sm">
            <span>⏳</span> <span className="hidden sm:inline">Faltam:</span> {remaining}
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gray-200 dark:bg-gray-700">
        <div 
          className="h-full bg-primary transition-all duration-500 ease-out" 
          style={{ width: `${progress}%` }}
        ></div>
      </div>
    </div>
  );
};

export default Header;