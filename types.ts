export interface Question {
  id: string;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

export interface QuizState {
  correctAnswers: number;
  incorrectAnswers: number;
  answeredQuestions: string[]; // Store IDs of answered questions
  selectedAnswers: Record<string, number>; // Question ID -> Option Index
  timerSeconds: number;
}

export interface SectionData {
  id: string;
  title: string;
  questions: Question[];
}

export type SectionType = 'ae2' | 'ae3' | 'book';

export interface MenuSection {
  id: string;
  label: string;
  icon: string;
  type: 'simple' | 'nested';
  subItems?: { id: string; label: string }[];
}