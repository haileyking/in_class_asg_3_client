import { useParams, useNavigate } from "react-router-dom";
import { useQuiz } from "../context/QuizContext";
import { useState } from "react";

const QuizPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { quizzes, submitAttempt } = useQuiz();

  const quiz = quizzes.find((q) => q.id === Number(id));
  const [answers, setAnswers] = useState<number[]>([]);

  if (!quiz) return <h2>Quiz not found</h2>;

  const handleSelect = (qIndex: number, optionIndex: number) => {
    const updated = [...answers];
    updated[qIndex] = optionIndex;
    setAnswers(updated);
  };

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