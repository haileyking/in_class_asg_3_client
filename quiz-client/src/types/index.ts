export type Role = "student" | "teacher";

export interface User {
  id: number;
  name: string;
  role: Role;
}

export interface MultipleChoiceQuestion {
  id: number;
  type: "mc";
  question: string;
  options: string[];
  correctAnswer: number;
}

export interface ShortAnswerQuestion {
  id: number;
  type: "short";
  question: string;
}

export type Question = MultipleChoiceQuestion | ShortAnswerQuestion;

export interface Quiz {
  id: number;
  title: string;
  questions: Question[];
}