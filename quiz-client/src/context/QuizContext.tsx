import { createContext, useContext, useState, ReactNode } from "react";

export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export interface Quiz {
  id: number;
  title: string;
  questions: Question[];
}

export interface Attempt {
  quizId: number;
  answers: number[];
  score: number;
  date: string;
  studentId: number;
}

interface QuizContextType {
  quizzes: Quiz[];
  attempts: Attempt[];
  addQuiz: (quiz: Quiz) => void;
  addQuestion: (
    quizId: number,
    question: string,
    options: string[],
    correctAnswer: number
  ) => void;
  submitAttempt: (quizId: number, answers: number[]) => number;
  getQuizTitle: (quizId: number) => string;
}

const QuizContext = createContext<QuizContextType | undefined>(undefined);

export const QuizProvider = ({ children }: { children: ReactNode }) => {
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [attempts, setAttempts] = useState<Attempt[]>([]);

  const addQuiz = (quiz: Quiz) => {
    setQuizzes((prev) => [...prev, quiz]);
  };

  const addQuestion = (
    quizId: number,
    question: string,
    options: string[],
    correctAnswer: number
  ) => {
    setQuizzes((prev) =>
      prev.map((q) =>
        q.id === quizId
          ? {
              ...q,
              questions: [
                ...q.questions,
                {
                  id: Date.now(),
                  question,
                  options,
                  correctAnswer,
                },
              ],
            }
          : q
      )
    );
  };

  const submitAttempt = (quizId: number, answers: number[]) => {
  const quiz = quizzes.find((q) => q.id === quizId);
  if (!quiz) return 0;

  let score = 0;

  quiz.questions.forEach((q, i) => {
    if (answers[i] === q.correctAnswer) {
      score++;
    }
  });

  setAttempts((prev) => [
    ...prev,
    {
      quizId,
      answers,
      score,
      date: new Date().toLocaleString(),
      studentId: 1,
    },
  ]);

  return score;
};

  const getQuizTitle = (quizId: number) => {
    return quizzes.find((q) => q.id === quizId)?.title || "Unknown Quiz";
  };

  return (
    <QuizContext.Provider
      value={{
        quizzes,
        attempts,
        addQuiz,
        addQuestion,
        submitAttempt,
        getQuizTitle,
      }}
    >
      {children}
    </QuizContext.Provider>
  );
};

export const useQuiz = () => {
  const context = useContext(QuizContext);
  if (!context) throw new Error("QuizContext not found");
  return context;
};