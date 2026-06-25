import { useState, useCallback } from 'react';
import { QuizProgress } from '@/types';

export function useQuiz() {
  const [progress, setProgress] = useState<QuizProgress[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState<any>(null);

  const loadQuestion = useCallback(async (subject: string, topic: string) => {
    try {
      setIsLoading(true);
      const response = await fetch('/api/quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'generate', subject, topic }),
      });

      if (!response.ok) throw new Error('Failed to load question');

      const data = await response.json();
      setCurrentQuestion(data.question);
    } catch (error) {
      console.error('Quiz loading error:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const submitAnswer = useCallback(async (questionId: string, answer: any, maxMarks: number) => {
    try {
      setIsLoading(true);
      const response = await fetch('/api/quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'submit', questionId, answer, maxMarks }),
      });

      if (!response.ok) throw new Error('Failed to submit answer');

      const data = await response.json();
      const quizProgress: QuizProgress = {
        questionId,
        userAnswer: answer,
        marks: data.marks,
        maxMarks,
        feedback: data.feedback,
        improvementPoints: data.improvements || [],
        timestamp: new Date(),
      };

      setProgress((prev) => [...prev, quizProgress]);
      return quizProgress;
    } catch (error) {
      console.error('Answer submission error:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    progress,
    isLoading,
    currentQuestion,
    loadQuestion,
    submitAnswer,
  };
}
