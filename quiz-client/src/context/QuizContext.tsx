/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useState,
  useEffect,
  useContext,
  useCallback,
} from "react";
import type { ReactNode } from "react";
import { useAuth } from "./AuthContext";
import { api } from "../api/api";

interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

interface Quiz {
  id: number;
  title: string;
  questions: Question[];
}

interface Attempt {
  quizId: number;
  quizTitle: string;
  score: number;
  totalQuestions: number;
  createdAt: string;
  userId?: number;
}

interface QuizContextType {
  quizzes: Quiz[];
  attempts: Attempt[];
  setQuizzes: React.Dispatch<React.SetStateAction<Quiz[]>>;

  refresh: () => Promise<void>;

  addQuestion: (
    quizId: number,
    question: string,
    options: string[],
    correctAnswer: number
  ) => Promise<void>;

  deleteQuiz: (quizId: number) => Promise<void>;
  updateQuizTitle: (quizId: number, title: string) => Promise<void>;
}

const QuizContext = createContext<QuizContextType | undefined>(undefined);

export const QuizProvider = ({ children }: { children: ReactNode }) => {
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [attempts, setAttempts] = useState<Attempt[]>([]);
  const { user } = useAuth();

  // ✅ FIXED: stable refresh (prevents React warnings)
  const refresh = useCallback(async () => {
    if (!user) return;

    try {
      const quizData =
        user.role === "teacher"
          ? await api.get("/quizzes")
          : await api.get("/quizzes/assigned");

      const attemptData = await api.get("/attempts/me");

      setQuizzes(Array.isArray(quizData) ? quizData : []);
      setAttempts(Array.isArray(attemptData) ? attemptData : []);
    } catch (err) {
      console.error("Refresh error:", err);
    }
  }, [user]);

  // ✅ FIXED: safe effect (no warning anymore)
  useEffect(() => {
    refresh();
  }, [refresh]);

  const addQuestion = async (
    quizId: number,
    question: string,
    options: string[],
    correctAnswer: number
  ) => {
    await api.post(`/quizzes/${quizId}/questions`, {
      question,
      options,
      correctAnswer,
    });

    await refresh();
  };

  const deleteQuiz = async (quizId: number) => {
    await api.delete(`/quizzes/${quizId}`);
    await refresh();
  };

  const updateQuizTitle = async (quizId: number, title: string) => {
    await api.put(`/quizzes/${quizId}`, { title });
    await refresh();
  };

  return (
    <QuizContext.Provider
      value={{
        quizzes,
        attempts,
        setQuizzes, // ✅ FIX: now TeacherDashboard works
        refresh,
        addQuestion,
        deleteQuiz,
        updateQuizTitle,
      }}
    >
      {children}
    </QuizContext.Provider>
  );
};

export const useQuiz = () => {
  const context = useContext(QuizContext);
  if (!context) throw new Error("useQuiz must be used within QuizProvider");
  return context;
};