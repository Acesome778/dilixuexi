import { useState, useCallback, useMemo } from 'react';
import { quizzes, type QuizQuestion } from '@/data/quizzes';

function shuffleArray<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function pickQuestions(level: QuizQuestion['level']): QuizQuestion[] {
  const filtered = quizzes.filter((q) => q.level === level);
  return shuffleArray(filtered).slice(0, 10);
}

export function useQuiz(level: QuizQuestion['level']) {
  const [questions, setQuestions] = useState<QuizQuestion[]>(() => pickQuestions(level));
  const [currentIndex, setCurrentIndex] = useState(0);
  const [explanations, setExplanations] = useState<Map<number, boolean>>(new Map());

  const currentQuestion = questions[currentIndex];

  const toggleExplanation = useCallback((index: number) => {
    setExplanations((prev) => {
      const next = new Map(prev);
      next.set(index, !prev.get(index));
      return next;
    });
  }, []);

  const nextQuestion = useCallback(() => {
    setCurrentIndex((prev) => Math.min(prev + 1, questions.length - 1));
  }, [questions.length]);

  const prevQuestion = useCallback(() => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
  }, []);

  const reset = useCallback(() => {
    setQuestions(pickQuestions(level));
    setCurrentIndex(0);
    setExplanations(new Map());
  }, [level]);

  const progress = useMemo(
    () => ((currentIndex + 1) / questions.length) * 100,
    [currentIndex, questions.length],
  );

  const isLastQuestion = currentIndex === questions.length - 1;
  const isFirstQuestion = currentIndex === 0;

  return {
    questions,
    currentQuestion,
    currentIndex,
    explanations,
    toggleExplanation,
    nextQuestion,
    prevQuestion,
    reset,
    progress,
    isLastQuestion,
    isFirstQuestion,
  };
}
