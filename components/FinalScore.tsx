import React from 'react';
import { Question } from '../types';

interface FinalScoreProps {
  score: number;
  total: number;
  incorrectQuestions: { question: Question; userAnswer: number }[];
  onReset: () => void;
}

const FinalScore: React.FC<FinalScoreProps> = ({ score, total, incorrectQuestions, onReset }) => {
  return (
    <div className="bg-card-light dark:bg-card-dark rounded-xl p-8 shadow-lg border border-gray-200 dark:border-gray-600 text-center animate-fadeIn">
      <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">🎉 Seção Finalizada!</h2>
      
      <div className="text-xl mb-6 text-gray-600 dark:text-gray-300">
        Você acertou <span className="text-primary font-bold text-2xl">{score}</span> de <span className="font-bold text-2xl">{total}</span> questões.
      </div>

      {incorrectQuestions.length > 0 && (
        <div className="text-left mt-8 bg-neutral-50 dark:bg-gray-800/50 rounded-lg p-6">
          <h3 className="text-lg font-bold text-incorrect mb-4 border-b border-gray-200 dark:border-gray-600 pb-2">
            Revise as questões que você errou:
          </h3>
          <ul className="space-y-4">
            {incorrectQuestions.map((item, idx) => (
              <li key={idx} className="text-sm text-gray-700 dark:text-gray-300">
                <div className="font-medium mb-1">Questão: {item.question.question.substring(0, 100)}...</div>
                <div className="text-xs text-gray-500">Sua resposta: <span className="text-incorrect">{item.question.options[item.userAnswer]}</span></div>
                <div className="text-xs text-correct mt-1">Correta: {item.question.options[item.question.correct]}</div>
              </li>
            ))}
          </ul>
        </div>
      )}

      <button 
        onClick={onReset}
        className="mt-8 px-8 py-3 bg-primary hover:bg-blue-600 text-white font-bold rounded-lg transition-transform transform hover:-translate-y-1 shadow-md"
      >
        Refazer o Quiz
      </button>
    </div>
  );
};

export default FinalScore;