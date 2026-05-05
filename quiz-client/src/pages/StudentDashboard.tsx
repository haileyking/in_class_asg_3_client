import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api/api";

type Quiz = {
  id: number;
  title: string;
};

type Attempt = {
  quizTitle: string;
  score: number;
  totalQuestions: number;
  createdAt: string;
};

const StudentDashboard = () => {
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [attempts, setAttempts] = useState<Attempt[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    const load = async () => {
      const quizData = await api.get<Quiz[]>("/quizzes/assigned");
      setQuizzes(quizData);

      const attemptData = await api.get<Attempt[]>("/attempts/me");
      setAttempts(attemptData);
    };

    load();
  }, []);

  return (
    <div>
      <h1>Student Dashboard</h1>

      <h2>Available Quizzes</h2>
      {quizzes.map((q) => (
        <div key={q.id}>
          <h3>{q.title}</h3>
          <button onClick={() => navigate(`/quiz/${q.id}`)}>
            Take Quiz
          </button>
        </div>
      ))}

      <h2>Past Attempts</h2>

      {attempts.map((a, i) => (
        <div key={i}>
          <p>Quiz: {a.quizTitle}</p>
          <p>
            Score: {a.score} / {a.totalQuestions}
          </p>
          <p>
            Date: {new Date(a.createdAt).toLocaleString()}
          </p>
        </div>
      ))}
    </div>
  );
};

export default StudentDashboard;