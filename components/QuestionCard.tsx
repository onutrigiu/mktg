import React from 'react';
import { Question } from '../types';

interface QuestionCardProps {
  question: Question;
  questionIndex: number;
  selectedAnswer?: number;
  onSelectAnswer: (index: number) => void;
  showFeedback: boolean;
}

const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  questionIndex,
  selectedAnswer,
  onSelectAnswer,
  showFeedback,
}) => {
  const isCorrect = selectedAnswer === question.correct;

  return (
    <div className="bg-card-light dark:bg-card-dark rounded-xl p-6 shadow-md border border-gray-200 dark:border-gray-600 mb-6 transition-all duration-300 animate-fadeIn">
      <div className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-4 leading-relaxed">
        <span className="font-bold block mb-2 text-primary">Questão {questionIndex + 1}</span>
        {question.question}
      </div>

      <div className="space-y-3">
        {question.options.map((option, idx) => {
          let optionClass = "flex items-center p-4 border rounded-lg cursor-pointer transition-all duration-200 hover:bg-gray-50 dark:hover:bg-gray-700";
          
          if (showFeedback) {
            if (idx === question.correct) {
              optionClass = "flex items-center p-4 border-2 border-correct bg-correct-bg dark:bg-opacity-20 rounded-lg font-medium text-correct";
            } else if (idx === selectedAnswer) {
              optionClass = "flex items-center p-4 border-2 border-incorrect bg-incorrect-bg dark:bg-opacity-20 rounded-lg font-medium text-incorrect";
            } else {
              optionClass = "flex items-center p-4 border border-gray-200 dark:border-gray-600 opacity-50 rounded-lg";
            }
          } else if (selectedAnswer === idx) {
             optionClass = "flex items-center p-4 border-2 border-primary bg-primary-bg dark:bg-opacity-20 rounded-lg";
          }

          return (
            <label key={idx} className={optionClass}>
              <input
                type="radio"
                name={`question-${question.id}`}
                value={idx}
                checked={selectedAnswer === idx}
                onChange={() => !showFeedback && onSelectAnswer(idx)}
                disabled={showFeedback}
                className="w-5 h-5 text-primary focus:ring-primary border-gray-300 dark:border-gray-500 mr-3 accent-primary"
              />
              <span className="text-gray-800 dark:text-gray-200">{option}</span>
            </label>
          );
        })}
      </div>

      {showFeedback && (
        <div className={`mt-5 p-5 rounded-lg border-l-4 animate-slideDown ${isCorrect ? 'bg-neutral-50 dark:bg-gray-800 border-correct' : 'bg-neutral-50 dark:bg-gray-800 border-incorrect'}`}>
          <div className="font-bold mb-2 text-lg">
            {isCorrect ? (
              <span className="text-correct flex items-center">✅ Correto!</span>
            ) : (
              <span className="text-incorrect flex items-center">❌ Incorreto.</span>
            )}
          </div>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            {question.explanation}
          </p>
        </div>
      )}
    </div>
  );
};

export default QuestionCard;