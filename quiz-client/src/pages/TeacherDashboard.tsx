import { useState } from "react";
import { useQuiz } from "../context/QuizContext";

type View = "create" | "manage" | "scores";

const TeacherDashboard = () => {
  const {
    quizzes,
    addQuiz,
    addQuestion,
    attempts,
    getQuizTitle,
    deleteQuiz,
    updateQuizTitle,
    updateQuestion,
    deleteQuestion,
  } = useQuiz();

  const [view, setView] = useState<View>("create");
  const [title, setTitle] = useState("");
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
  };

  const handleOptionChange = (index: number, value: string) => {
    const updated = [...options];
    updated[index] = value;
    setOptions(updated);
  };

  return (
    <div>
      <h1>Teacher Dashboard</h1>

      {/* NAV */}
      <div>
        <button onClick={() => setView("create")}>Create Quiz</button>
        <button onClick={() => setView("manage")}>Existing Quizzes</button>
        <button onClick={() => setView("scores")}>Student Scores</button>
      </div>

      {/* CREATE */}
      {view === "create" && (
        <div>
          <h2>Create Quiz</h2>
          <input
            placeholder="Quiz Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <button onClick={createQuiz}>Save Quiz</button>
        </div>
      )}

      {/* MANAGE */}
      {view === "manage" && (
        <div>
          <h2>Existing Quizzes</h2>

          {quizzes.map((q) => (
            <div key={q.id} style={{ border: "1px solid #ccc", marginBottom: "15px", padding: "10px" }}>
              <input
                value={q.title}
                onChange={(e) => updateQuizTitle(q.id, e.target.value)}
              />

              <div>
                <button onClick={() => setSelectedQuizId(q.id)}>
                  Edit
                </button>

                <button onClick={() => deleteQuiz(q.id)}>
                  Delete
                </button>
              </div>

              {selectedQuizId === q.id && (
                <div>
                  <h4>Questions</h4>

                  {q.questions.map((ques) => (
                    <div key={ques.id}>
                      <input
                        value={ques.question}
                        onChange={(e) =>
                          updateQuestion(q.id, ques.id, {
                            ...ques,
                            question: e.target.value,
                          })
                        }
                      />

                      {ques.options.map((opt, i) => (
                        <div key={i}>
                          <input
                            value={opt}
                            onChange={(e) => {
                              const newOptions = [...ques.options];
                              newOptions[i] = e.target.value;

                              updateQuestion(q.id, ques.id, {
                                ...ques,
                                options: newOptions,
                              });
                            }}
                          />

                          <input
                            type="radio"
                            checked={ques.correctAnswer === i}
                            onChange={() =>
                              updateQuestion(q.id, ques.id, {
                                ...ques,
                                correctAnswer: i,
                              })
                            }
                          />
                          Correct
                        </div>
                      ))}

                      <button onClick={() => deleteQuestion(q.id, ques.id)}>
                        Delete Question
                      </button>
                    </div>
                  ))}

                  <h4>Add Question</h4>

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
                        onChange={(e) =>
                          handleOptionChange(i, e.target.value)
                        }
                      />

                      <input
                        type="radio"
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
                    Add Question
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* SCORES */}
      {view === "scores" && (
        <div>
          <h2>Student Scores</h2>

          {attempts.map((a, i) => {
            const quiz = quizzes.find((q) => q.id === a.quizId);
            const total = quiz?.questions.length ?? 0;

            return (
              <div key={i}>
                <p>Student ID: {a.studentId}</p>
                <p>Quiz: {getQuizTitle(a.quizId)}</p>
                <p>
                  Score: {a.score} / {total}
                </p>
                <p>Date: {a.date}</p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default TeacherDashboard;