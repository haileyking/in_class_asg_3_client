import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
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

const QuizPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);

  useEffect(() => {
    api.get<Quiz[]>("/quizzes/assigned").then((data) => {
      const found = data.find((q) => q.id === Number(id));
      if (!found) return;

      setQuiz(found);
      setAnswers(new Array(found.questions.length).fill(-1));
    });
  }, [id]);

  if (!quiz) {
    return (
      <div style={{ padding: "20px" }}>
        <h2>Loading quiz...</h2>
      </div>
    );
  }

  const allAnswered = answers.every((a) => a !== -1);

  const calculateScore = () => {
    let score = 0;

    quiz.questions.forEach((q, i) => {
      if (answers[i] === q.correctAnswer) score++;
    });

    return score;
  };

  const submit = async () => {
    const score = calculateScore();

    await api.post("/attempts", {
      quizId: quiz.id,
      score,
      totalQuestions: quiz.questions.length,
    });

    navigate(`/submitted/${quiz.title}/${score}/${quiz.questions.length}`);
  };

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", padding: "20px" }}>
      {/* HEADER */}
      <div style={{ marginBottom: "20px" }}>
        <h1 style={{ marginBottom: "5px" }}>{quiz.title}</h1>
        <p style={{ color: "#666" }}>
          Answer all questions before submitting
        </p>
      </div>

      {/* QUESTIONS */}
      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        {quiz.questions.map((q, i) => (
          <div
            key={q.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "16px",
              backgroundColor: "#fff",
            }}
          >
            {/* QUESTION TITLE */}
            <h3 style={{ marginBottom: "12px" }}>
              {i + 1}. {q.question}
            </h3>

            {/* OPTIONS */}
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {q.options.map((opt, j) => (
                <label
                  key={j}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    padding: "10px",
                    border: "1px solid #eee",
                    borderRadius: "8px",
                    cursor: "pointer",
                    backgroundColor:
                      answers[i] === j ? "#e8f0ff" : "transparent",
                  }}
                >
                  <input
                    type="radio"
                    name={`question-${i}`}
                    checked={answers[i] === j}
                    onChange={() => {
                      const updated = [...answers];
                      updated[i] = j;
                      setAnswers(updated);
                    }}
                  />
                  {opt}
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* SUBMIT BUTTON */}
      <div style={{ marginTop: "25px", textAlign: "center" }}>
        <button
          onClick={submit}
          disabled={!allAnswered}
          style={{
            padding: "12px 24px",
            fontSize: "16px",
            borderRadius: "8px",
            border: "none",
            cursor: allAnswered ? "pointer" : "not-allowed",
            backgroundColor: allAnswered ? "#2563eb" : "#aaa",
            color: "white",
          }}
        >
          Submit Quiz
        </button>
      </div>
    </div>
  );
};

export default QuizPage;