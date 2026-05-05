import { useEffect, useState } from "react";
import { useQuiz } from "../context/QuizContext";
import { api } from "../api/api";

type View = "create" | "manage" | "scores";

type TeacherAttempt = {
  id: number;
  userId: number;
  username: string;
  quizId: number;
  quizTitle: string;
  score: number;
  totalQuestions: number;
  createdAt: string;
};

const TeacherDashboard = () => {
  const {
    quizzes,
    setQuizzes,
    addQuestion,
    deleteQuiz,
    updateQuizTitle,
  } = useQuiz();

  const [view, setView] = useState<View>("create");
  const [selectedQuizId, setSelectedQuizId] = useState<number | null>(null);

  const [title, setTitle] = useState("");

  const [questionText, setQuestionText] = useState("");
  const [options, setOptions] = useState(["", "", "", ""]);
  const [correct, setCorrect] = useState(0);

  const [assignUserId, setAssignUserId] = useState("");
  const [assignQuizId, setAssignQuizId] = useState("");

  const [teacherAttempts, setTeacherAttempts] = useState<TeacherAttempt[]>([]);

  // LOAD TEACHER ATTEMPTS
  const loadAttempts = async () => {
    try {
      const res = await api.get("/teacher/attempts");
      const data = res?.data ?? res;
      setTeacherAttempts(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed loading attempts:", err);
      setTeacherAttempts([]);
    }
  };

  // FETCH SCORES WHEN VIEW CHANGES
  useEffect(() => {
    if (view === "scores") {
      loadAttempts();
    }
  }, [view]);

  // CREATE QUIZ
  const createQuiz = async () => {
    if (!title) return;

    await api.post("/quizzes", { title });

    setTitle("");

    const refreshed = await api.get("/quizzes");
    setQuizzes(Array.isArray(refreshed?.data ?? refreshed) ? refreshed.data ?? refreshed : []);
  };

  // ASSIGN QUIZ
  const assignQuiz = async () => {
    const quizIdNum = Number(assignQuizId);
    const userIdNum = Number(assignUserId);

    if (!quizIdNum || !userIdNum || isNaN(quizIdNum) || isNaN(userIdNum)) {
      alert("Select valid quiz and user");
      return;
    }

    try {
      await api.post("/quizzes/assign", {
        quizId: quizIdNum,
        userId: userIdNum,
      });

      alert("Quiz assigned!");
      setAssignQuizId("");
      setAssignUserId("");
    } catch (err) {
      console.error("Assign error:", err);
      alert("Failed to assign quiz");
    }
  };

  return (
    <div>
      <h1>Teacher Dashboard</h1>

      <button onClick={() => setView("create")}>Create</button>
      <button onClick={() => setView("manage")}>Manage</button>
      <button onClick={() => setView("scores")}>Scores</button>

      {/* CREATE */}
      {view === "create" && (
        <div>
          <h2>Create Quiz</h2>

          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Quiz title"
          />

          <button onClick={createQuiz}>Create</button>

          <h3>Assign Quiz</h3>

          <input
            placeholder="User ID"
            value={assignUserId}
            onChange={(e) => setAssignUserId(e.target.value)}
          />

          <input
            placeholder="Quiz ID"
            value={assignQuizId}
            onChange={(e) => setAssignQuizId(e.target.value)}
          />

          <button onClick={assignQuiz}>Assign</button>
        </div>
      )}

      {/* MANAGE */}
      {view === "manage" &&
        quizzes.map((q) => (
          <div
            key={q.id}
            style={{
              border: "1px solid #ddd",
              padding: "12px",
              marginBottom: "10px",
              borderRadius: "8px",
            }}
          >
            <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
              <strong>Quiz ID: {q.id}</strong>

              <input
                value={q.title}
                onChange={(e) => updateQuizTitle(q.id, e.target.value)}
                style={{ flex: 1, padding: "5px" }}
              />
            </div>

            <div style={{ marginTop: "8px", display: "flex", gap: "10px" }}>
              <button onClick={() => setSelectedQuizId(q.id)}>
                Edit Questions
              </button>

              <button onClick={() => deleteQuiz(q.id)}>Delete</button>
            </div>

            {selectedQuizId === q.id && (
              <div style={{ marginTop: "10px" }}>
                <h4>Questions</h4>

                {q.questions.map((ques) => (
                  <div key={ques.id}>- {ques.question}</div>
                ))}

                <hr />

                <h4>Add Question</h4>

                <input
                  placeholder="Question"
                  value={questionText}
                  onChange={(e) => setQuestionText(e.target.value)}
                />

                {options.map((opt, i) => (
                  <input
                    key={i}
                    placeholder={`Option ${i + 1}`}
                    value={opt}
                    onChange={(e) => {
                      const updated = [...options];
                      updated[i] = e.target.value;
                      setOptions(updated);
                    }}
                  />
                ))}

                <select
                  value={correct}
                  onChange={(e) => setCorrect(Number(e.target.value))}
                >
                  {options.map((_, i) => (
                    <option key={i} value={i}>
                      Correct Answer: Option {i + 1}
                    </option>
                  ))}
                </select>

                <button
                  onClick={() => {
                    addQuestion(q.id, questionText, options, correct);
                    setQuestionText("");
                    setOptions(["", "", "", ""]);
                    setCorrect(0);
                  }}
                >
                  Add Question
                </button>
              </div>
            )}
          </div>
        ))}

      {/* SCORES */}
      {view === "scores" &&
        teacherAttempts.map((a) => (
          <div key={a.id}>
            <p>
              <strong>{a.username}</strong>
            </p>
            <p>Quiz: {a.quizTitle}</p>
            <p>
              Score: {a.score} / {a.totalQuestions}
            </p>
            <p>Date: {new Date(a.createdAt).toLocaleString()}</p>
          </div>
        ))}
    </div>
  );
};

export default TeacherDashboard;