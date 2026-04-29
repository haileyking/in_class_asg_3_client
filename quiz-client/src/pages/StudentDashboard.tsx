import { useNavigate } from "react-router-dom";
import { useQuiz } from "../context/QuizContext";

const StudentDashboard = () => {
  const { quizzes, attempts, getQuizTitle } = useQuiz();
  const navigate = useNavigate();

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

      <hr />

      <h2>Past Attempts</h2>

      {attempts.length === 0 && <p>No attempts yet</p>}

      {attempts.map((a, i) => {
        const quiz = quizzes.find((q) => q.id === a.quizId);
        const total = quiz?.questions.length ?? 0;

        return (
          <div key={i}>
            <p>Quiz: {getQuizTitle(a.quizId)}</p>

            <p>
              Score: {a.score} / {total}
            </p>

            <p>Date: {a.date}</p>
          </div>
        );
      })}
    </div>
  );
};

export default StudentDashboard;