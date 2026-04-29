import { useState } from "react";
import { useQuiz } from "../context/QuizContext";

const TeacherDashboard = () => {
  const { quizzes, addQuiz, addQuestion, attempts, getQuizTitle } = useQuiz();

  const [title, setTitle] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [selectedQuizId, setSelectedQuizId] = useState<number | null>(null);

  const [questionText, setQuestionText] = useState("");
  const [options, setOptions] = useState(["", "", "", ""]);
  const [correct, setCorrect] = useState(0);

  const createQuiz = () => {
    if (!title) return;

    addQuiz({
      id: Date.now(),
      title,
      questions: [],
    });

    setTitle("");
    setShowForm(false);
  };

  const handleOptionChange = (index: number, value: string) => {
    const updated = [...options];
    updated[index] = value;
    setOptions(updated);
  };

  return (
    <div>
      <h1>Teacher Dashboard</h1>

      {/* CREATE QUIZ */}
      <button onClick={() => setShowForm(true)}>Create Quiz</button>

      {showForm && (
        <div>
          <input
            placeholder="Quiz Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <button onClick={createQuiz}>Save Quiz</button>
        </div>
      )}

      <hr />

      {/* QUIZZES */}
      <h2>Quizzes</h2>

      {quizzes.map((q) => {
        const total = q.questions.length;

        return (
          <div key={q.id} style={{ marginBottom: "20px" }}>
            <h3>
              {q.title} ({total} questions)
            </h3>

            <button onClick={() => setSelectedQuizId(q.id)}>
              Add Question
            </button>

            {selectedQuizId === q.id && (
              <div style={{ marginTop: "10px" }}>
                <input
                  placeholder="Question"
                  value={questionText}
                  onChange={(e) => setQuestionText(e.target.value)}
                />

                {options.map((opt, i) => (
                  <div key={i}>
                    <input
                      placeholder={`Option ${i + 1}`}
                      value={opt}
                      onChange={(e) => handleOptionChange(i, e.target.value)}
                    />

                    <input
                      type="radio"
                      name="correct"
                      checked={correct === i}
                      onChange={() => setCorrect(i)}
                    />
                    Correct
                  </div>
                ))}

                <button
                  onClick={() => {
                    if (!questionText || options.some((o) => o === "")) {
                      alert("Fill all fields");
                      return;
                    }

                    addQuestion(q.id, questionText, options, correct);

                    setQuestionText("");
                    setOptions(["", "", "", ""]);
                    setCorrect(0);
                  }}
                >
                  Save Question
                </button>
              </div>
            )}
          </div>
        );
      })}

      <hr />

      {/* STUDENT RESULTS */}
      <h2>Student Results</h2>

      {attempts.length === 0 && <p>No submissions yet</p>}

      {attempts.map((a, i) => {
        const quiz = quizzes.find((q) => q.id === a.quizId);
        const total = quiz?.questions.length ?? 0;

        return (
          <div
            key={i}
            style={{ borderBottom: "1px solid #ccc", padding: "10px 0" }}
          >
            <p>
              <strong>Student ID:</strong> {a.studentId}
            </p>

            <p>
              <strong>Quiz:</strong> {getQuizTitle(a.quizId)}
            </p>

            <p>
              <strong>Score:</strong> {a.score} / {total}
            </p>

            <p>
              <strong>Date:</strong> {a.date}
            </p>
          </div>
        );
      })}
    </div>
  );
};

export default TeacherDashboard;