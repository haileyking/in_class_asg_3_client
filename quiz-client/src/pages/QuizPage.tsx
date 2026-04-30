import { useParams, useNavigate } from "react-router-dom";
import { useQuiz } from "../context/QuizContext";
import { useState } from "react";

const QuizPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { quizzes, submitAttempt } = useQuiz();

  const quiz = quizzes.find((q) => q.id === Number(id));

  // ✅ Guard: quiz not found
  if (!quiz) return <h2>Quiz not found</h2>;

  // ✅ Initialize answers properly
  const [answers, setAnswers] = useState<number[]>(
    new Array(quiz.questions.length).fill(-1)
  );

  // ✅ Guard: no questions
  if (quiz.questions.length === 0) {
    return (
      <div>
        <h1>{quiz.title}</h1>
        <p>No questions have been added to this quiz yet.</p>
      </div>
    );
  }

  const handleSelect = (qIndex: number, optionIndex: number) => {
    const updated = [...answers];
    updated[qIndex] = optionIndex;
    setAnswers(updated);
  };

  // ✅ Proper completion check
  const allAnswered = answers.every((a) => a !== -1);

  return (
    <div>
      <h1>{quiz.title}</h1>

      {quiz.questions.map((q, i) => (
        <div key={q.id}>
          <p>{q.question}</p>

          {q.options.map((opt, j) => (
            <div key={j}>
              <input
                type="radio"
                name={`q-${i}`}
                checked={answers[i] === j}
                onChange={() => handleSelect(i, j)}
              />
              {opt}
            </div>
          ))}
        </div>
      ))}

      <button
        disabled={!allAnswered}
        onClick={() => {
          const score = submitAttempt(quiz.id, answers);

          navigate(
            `/submitted/${quiz.title}/${score}/${quiz.questions.length}`
          );
        }}
      >
        Submit Quiz
      </button>
    </div>
  );
};

export default QuizPage;