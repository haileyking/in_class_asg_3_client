import { useEffect, useState } from "react";
import { api } from "../api/api";

type Attempt = {
  id: number;
  userId: number;
  username: string;
  quizId: number;
  quizTitle: string;
  score: number;
  totalQuestions: number;
  createdAt: string;
};

export default function TeacherAttempts() {
  const [attempts, setAttempts] = useState<Attempt[]>([]);

  useEffect(() => {
    api.get<Attempt[]>("/attempts/all").then(setAttempts);
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>All Student Attempts</h2>

      {attempts.length === 0 && <p>No attempts yet</p>}

      {attempts.map((a) => (
        <div
          key={a.id}
          style={{
            border: "1px solid #ddd",
            padding: "10px",
            marginBottom: "10px",
            borderRadius: "8px",
          }}
        >
          <p>
            <strong>Student:</strong> {a.username} (ID: {a.userId})
          </p>

          <p>
            <strong>Quiz:</strong> {a.quizTitle} (ID: {a.quizId})
          </p>

          <p>
            <strong>Score:</strong> {a.score} / {a.totalQuestions}
          </p>

          <p style={{ fontSize: "12px", color: "#666" }}>
            {new Date(a.createdAt).toLocaleString()}
          </p>
        </div>
      ))}
    </div>
  );
}